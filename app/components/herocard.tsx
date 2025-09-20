import Image from 'next/image';
import Link from 'next/link';

interface HeroCardProps {
  image: string; // URL to the image
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  reverse?: boolean; // Optional: true = image on right, false = image on left
}

export default function HeroCard({
  image,
  title,
  description,
  ctaText,
  ctaLink,
  reverse = false,
}: HeroCardProps) {
  return (
    <div className="flex flex-col md:flex-row h-ful md:h-[80vh] w-full">
      {/* Grid Layout with Reverse Support */}
      <div
        className={`w-full md:w-2/5 ${reverse ? 'md:order-1' : 'md:order-0'} flex flex-col justify-center`}
      >
        <div className="max-w-xl tracking-[.15em] flex flex-col py-16 px-24 gap-8">
          <h1 className="text-3xl  sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {title}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            {description}
          </p>
          <Link
            href={ctaLink}
            className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
          >
            {ctaText}
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Image Side */}
      <div
        className={`w-full md:w-3/5 ${reverse ? 'md:order-0' : 'md:order-1'} relative overflow-hidden`}
      >
        <Image
          src={image}
          alt="Hero image"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}