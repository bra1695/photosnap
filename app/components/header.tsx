"use client";
import { useState } from "react";
import logo from "@/public/assets/logo.svg";
import menu from "@/public/assets/shared/mobile/menu.svg";
import close from "@/public/assets/shared/mobile/close.svg";
import Image from "next/image";
import Link from "next/link";
import LinkApp from "./linkapp";
import Button from "./button";
import useDeviceSize from "@/hooks/use-device-size";

export default function Header() {
  const { currSize } = useDeviceSize();
  const [isOpen, setIsOpen] = useState(false);

  const allroutes = [
    { id: 1, href: "/stories", title: "STORIES" },
    { id: 2, href: "/features", title: "FEATURES" },
    { id: 3, href: "/pricing", title: "PRICING" },
  ];

  // Desktop + Tablet
  if (currSize === "desktop" || currSize === "tablet") {
    return (
      <div className="flex justify-around px-4 py-4">
        <Link href="/">
          <Image src={logo} alt="Photosnap" className="py-1" />
        </Link>

        <div className="flex flex-row gap-6">
          {allroutes.map((route, index) => (
            <LinkApp link={route} key={index} />
          ))}
        </div>

        <Button type="button">GET AN INVITE</Button>
      </div>
    );
  }

  // Mobile
  return (
    <div className="relative">
      {/* Header Bar */}
      <div className="flex justify-between px-4 py-3">
        <Link href="/">
          <Image src={logo} alt="Photosnap" className="py-1" />
        </Link>
        <button onClick={() => setIsOpen(!isOpen)}>
          <Image
            src={isOpen ? close : menu}
            alt="menu toggle"
            className="py-1"
          />
        </button>
      </div>

      {/* Overlay (dim background) */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 z-40 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 max-w-xs bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end px-2 py-2">
        <Image
            src={close}
            alt="close toggle"
            className="py-1 hover:cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>
        <div className="flex flex-col gap-6 p-6">  
          {allroutes.map((route, index) => (
            <LinkApp
              link={route}
              key={index}
              onClick={() => setIsOpen(false)}
            />
          ))}

          <div className="mt-6 border-t pt-4">
            <Button type="button" className="w-full">
              GET AN INVITE
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
