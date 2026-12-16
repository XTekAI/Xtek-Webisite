import Image from 'next/image';

/** Shared portrait: preserve the crowd around Lisandro and keep his face above centre. */
export default function FounderPortrait({ className = '', sizes = '(max-width: 768px) 100vw, 420px' }: { className?: string; sizes?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#171717] ${className}`}>
      <Image
        src="/team/lisandro-orellana.webp"
        alt="Lisandro Orellana, Xtek AI"
        fill
        sizes={sizes}
        className="object-cover object-[50%_38%]"
      />
    </div>
  );
}
