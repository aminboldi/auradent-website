import Image from "next/image";

interface WideImageBannerProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

export function WideImageBanner({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
}: WideImageBannerProps) {
  return (
    <div className={className}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="w-full object-cover"
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1280px"
      />
    </div>
  );
}
