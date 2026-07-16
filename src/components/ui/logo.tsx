import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 52,
};

export function Logo({ className, size = "md", inverted = false }: LogoProps) {
  return (
    <Image
      src="/logo.svg"
      alt="AuraDent"
      width={sizeMap[size]}
      height={sizeMap[size]}
      className={cn("inline-block", inverted && "brightness-0 invert", className)}
      priority
    />
  );
}
