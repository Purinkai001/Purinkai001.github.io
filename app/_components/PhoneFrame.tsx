type Props = { src: string; alt: string; className?: string };

export default function PhoneFrame({ src, alt, className = "" }: Props) {
  return (
    <div className={`relative rounded-[28px] border-[6px] border-[#1d1d1b] bg-stage ${className}`}>
      <div className="overflow-hidden rounded-[22px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={500}
          height={807}
          loading="lazy"
          decoding="async"
          className="block aspect-[500/807] w-full bg-stage object-cover object-top"
        />
      </div>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-0 h-[6px] w-[60px] -translate-x-1/2 rounded-b-full bg-[#1d1d1b]"
      />
    </div>
  );
}
