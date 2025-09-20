"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react" 

interface ButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: "solid" | "link"
  theme?: "light" | "dark"
  className?: string
  type?: "button" | "submit" | "reset"
}

export default function Button({
  children,
  href,
  onClick,
  variant = "solid",
  theme = "dark",
  className = "",
  type = "button",
}: ButtonProps) {
  let styles = ""

  if (variant === "solid") {
    styles =
      theme === "dark"
        ? "px-6 py-2 uppercase text-sm font-semibold tracking-[.15em] bg-black text-white hover:bg-gray-300 hover:text-black transition"
        : "px-6 py-2 uppercase text-sm font-semibold tracking-[.15em] bg-white text-black border border-black hover:bg-gray-100 transition"
  }

  if (variant === "link") {
    styles =
      theme === "dark"
        ? "flex items-center gap-2 uppercase text-sm font-semibold tracking-[.15em] text-black hover:underline transition"
        : "flex items-center gap-2 uppercase text-sm font-semibold tracking-[.15em] text-white hover:underline transition"
  }

  const content =
    variant === "link" ? (
      <>
        {children} <ArrowRight size={16} />
      </>
    ) : (
      children
    )

  if (href) {
    return (
      <Link href={href} className={`${styles} ${className}`}>
        {content}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={`${styles} ${className}`}>
      {content}
    </button>
  )
}
