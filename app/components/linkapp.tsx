import Link from "next/link"

export default function LinkApp({link}: any) {
    const { href,title} =link
    return (
        <Link href={href} className="uppercase tracking-[.25em] text-md font-normal py-1 hover:text-[#b3b3b3]">
            {title}
        </Link>
    )
}