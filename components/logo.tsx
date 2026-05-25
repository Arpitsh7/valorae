"use client";

import React from "react";
import Link from "next/link";

export const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <Link href="/" className="flex items-center gap-2">
        <LogoIcon />
        <span className="font-bold text-xl leading-none">VALORAE</span>
      </Link>
    </div>
  );
};

export const LogoIcon = () => {
  return (
    <svg
      viewBox="0 0 1200 400"
      xmlns="http://www.w3.org/2000/svg"
      className="h-10 w-auto"
    >
      <circle cx="200" cy="200" r="100" fill="#5546CB" />
    </svg>
  );
};
