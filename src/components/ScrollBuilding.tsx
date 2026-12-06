import Image from "next/image";

export function ScrollBuilding() {
  return (
    <section
      aria-label="TCE Campus Architecture"
      className="relative z-10 w-full pointer-events-none select-none shrink-0 -mt-10 sm:-mt-16 md:-mt-22 lg:-mt-28"
    >
      <Image
        src="/bg.svg"
        alt="Thiagarajar College of Engineering campus building"
        width={1480}
        height={560}
        sizes="100vw"
        loading="lazy"
        decoding="async"
        unoptimized
        className="w-full h-auto block"
      />
    </section>
  );
}
