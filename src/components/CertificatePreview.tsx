"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useModalDialog } from "@/lib/useModalDialog";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const CERT_WIDTH = 1120;
const CERT_HEIGHT = 792;

const preview = "/images/kit/certificate.webp";
const title = "TCE Cyclothon Certificate of Participation";

function FullCertificate({ opener, close }: { opener: HTMLElement; close: () => void }) {
  const { dialog, trapTab } = useModalDialog(opener);
  const viewport = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(false);

  useLayoutEffect(() => {
    const area = viewport.current;
    if (!area) return;
    area.scrollTop = 0;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
  }, [fit]);

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={trapTab}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-deep-green p-0 text-white open:flex open:flex-col"
    >
      <div className="flex shrink-0 flex-row-reverse justify-between px-3 pt-[calc(0.5rem+env(safe-area-inset-top))] pb-2">
        <button type="button" aria-label="Close certificate" onClick={close} className="grid size-11 place-items-center rounded-full focus-visible:outline-white">
          <X aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setFit(!fit)}
          className="min-h-11 rounded-full border border-white/50 px-4 text-sm font-semibold"
        >
          {fit ? "Actual size" : "Fit to screen"}
        </button>
      </div>
      <div
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label="Scrollable certificate"
        className="min-h-0 flex-1 overflow-auto overscroll-contain pb-[env(safe-area-inset-bottom)] [touch-action:pan-x_pan-y_pinch-zoom]"
      >
        <Image
          src={preview}
          alt={title}
          width={CERT_WIDTH}
          height={CERT_HEIGHT}
          unoptimized
          className={fit ? "size-full object-contain" : "mx-auto w-[1120px] max-w-none"}
        />
      </div>
    </dialog>
  );
}

export function CertificatePreview() {
  const [desktop, setDesktop] = useState<boolean | null>(null);
  const [opener, setOpener] = useState<HTMLButtonElement | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setDesktop(media.matches);
      if (media.matches) setOpener(null);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (desktop === null) return null;
  if (desktop) return <CertificateFrame />;

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <Image
        src={preview}
        alt={title}
        width={CERT_WIDTH}
        height={CERT_HEIGHT}
        sizes="(max-width: 360px) 90vw, 316px"
        className="h-auto max-h-56 w-auto max-w-full object-contain"
      />
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => setOpener(event.currentTarget)}
        className="ui-button ui-button--primary inline-flex shrink-0 px-3"
      >
        Tap to view full certificate
      </button>
      {opener && <FullCertificate opener={opener} close={() => setOpener(null)} />}
    </div>
  );
}

function CertificateFrame() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const { clientWidth, clientHeight } = el;
      if (!clientWidth || !clientHeight) return;
      const nextScale = Math.min(
        clientWidth / CERT_WIDTH,
        clientHeight / CERT_HEIGHT
      );
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative overflow-hidden flex items-center justify-center"
    >
      <div
        style={{
          width: CERT_WIDTH,
          height: CERT_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
        className="shrink-0"
      >
        <iframe
          src="/certificate.html"
          title={title}
          scrolling="no"
          className="w-full h-full border-0 pointer-events-none"
        />
      </div>
    </div>
  );
}
