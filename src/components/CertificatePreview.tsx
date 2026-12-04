"use client";

export function CertificatePreview() {
  return (
    <div className="w-full h-full relative bg-[#faf9f5]">
      <iframe
        src="/certificate.html"
        title="TCE Cyclothon Certificate of Participation"
        className="w-full h-full border-0"
      />
    </div>
  );
}
