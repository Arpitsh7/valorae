import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  size?: "md" | "lg";
  color?: "black" | "white";
  className?: string;
}

export default function Button({
  children,
  size,
  color,
  className,
}: ButtonProps) {
  return (
    <button
      className={`
        rounded-3xl
        font-medium
        tracking-wide
        transition-all
        duration-200
        flex
        items-center
        justify-center
        border

        ${size === "md" ? "h-11 px-6 text-sm" : ""}
        ${size === "lg" ? "h-14 px-8 text-base" : ""}

        ${
          color === "black"
            ? "bg-black text-white border-black hover:bg-neutral-800"
            : ""
        }

        ${
          color === "white"
            ? "bg-white text-black border-neutral-300 hover:bg-neutral-100"
            : ""
        }

        ${className}
      `}
    >
      {children}
    </button>
  );
}
