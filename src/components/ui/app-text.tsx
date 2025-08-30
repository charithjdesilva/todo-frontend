import type { ReactNode } from "react";

interface AppTextProps {
  children: ReactNode;
  alignment?: "left" | "center" | "right";
  size?: "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
}

export const AppText = ({
  children,
  alignment = "center",
  size = "lg",
}: AppTextProps) => {
  
  const alignmentMap = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  const sizeMap = {
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
  };
 
  const alignmentClass = alignmentMap[alignment];
  const sizeClass = sizeMap[size];

  return (
    <h3
      className={`scroll-m-20 ${sizeClass} font-semibold tracking-tight w-fit ${alignmentClass}`}
    >
      {children}
    </h3>
  );
};
