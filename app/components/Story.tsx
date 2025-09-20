import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Story({ story }: any) {
  const { imgSrc, imgAlt, name, author, date } = story;

  return (
    <div
      className="h-96 w-full flex flex-col justify-end bg-cover bg-center text-white transition-transform duration-300 ease-in-out hover:translate-y-[-24px]"
      style={{ backgroundImage: `url(${imgSrc})` }}
      aria-label={imgAlt}
    >
        <div className="text-white px-10 py-8">
            <p className="text-[#DFDFDF] text-sm">{date}</p>
            <h3>{name}</h3>
            <p className="text-[#DFDFDF] text-sm">{author}</p>
            <hr className="border-2-b border-b-[#DFDFDF] my-4" />
            <Link href="" className="flex justify-between">
                <span>
                    READ STORY
                </span>
                <ArrowRight size={16} />

            </Link>
        </div>
    </div>
  );
}