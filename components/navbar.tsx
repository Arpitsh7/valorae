"use client";
import Button from "./button";
import React from "react";
import Link from "next/link";

import { Logo } from "./logo";
import { Container } from "./container";

export function Navbar() {
  const navlinks = [
    {
      title: "WHY VALORAE",
      href: "/about",
    },
    {
      title: "HOW IT WORKS",
      href: "/functions",
    },
    {
      title: "BENEFITS",
      href: "/benefits",
    },
  ];

  return (
    <nav className="h-20 border-b border-neutral-200">
      <Container className="flex h-full items-center">
        <div className="flex w-full items-center justify-end gap-16 tracking-wide">
          {navlinks.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="text-sm font-medium text-neutral-800"
            >
              {item.title}
            </Link>
          ))}
        </div>
      </Container>
      <button size="lg" color="black">
        CHAT PRIVATELY
      </button>
    </nav>
  );
}
