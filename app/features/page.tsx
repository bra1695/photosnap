"use client"
import Feature from "../components/feature";
import useDeviceSize from "@/hooks/use-device-size";
import Image from "next/image";

export default function Features() {
    const { currSize } = useDeviceSize();
    const allfeatures = [
        {
            id: 1,
            image: "/assets/features/desktop/responsive.svg",
            title: "100% Responsive",
            description:
                "No matter which the device you’re on, our site is fully responsive and stories look beautiful on any screen.",
        },
        {
            id: 2,
            image: "/assets/features/desktop/no-limit.svg",
            title: "No Photo Upload Limit",
            description:
                "Our tool has no limits on uploads or bandwidth. Freely upload in bulk and share all of your stories in one go.",
        },
        {
            id: 3,
            image: "/assets/features/desktop/embed.svg",
            title: "Available to Embed",
            description:
                "Embed Tweets, Facebook posts, Instagram media, Vimeo or YouTube videos, Google Maps, and more.",
        },
        {
            id: 4,
            image: "/assets/features/desktop/custom-domain.svg",
            title: "Custom Domain",
            description: "With Photosnap subscriptions you can host your stories on your own domain. You can also remove our branding!"
        },
        {
            id: 5,
            image: "/assets/features/desktop/boost-exposure.svg",
            title: "Boost Your Exposure",
            description: "Users that viewed your story or gallery can easily get notifed of new and featured stories with our built in mailing list."
        },
        {
            id: 6,
            image: "/assets/features/desktop/drag-drop.svg",
            title: "Drag & Drop Image",
            description: "Easily drag and drop your image and get beautiful shots everytime. No over the top tooling to add friction to creating stories."
        }
    ];
    return (
        <div>
            <div
                className={`
        flex flex-col md:flex-row
      `}
            >
                <Image
                    alt='man standing in front of a lake holding a camera'
                    src={`/assets/features/${currSize}/hero.jpg`}
                    sizes='100vw'
                    width={0}
                    height={0}
                    className='w-full h-auto object-cover object-center md:max-h-[650px]'
                    priority
                />
                <div
                    className={`
          md:order-first md:flex-shrink-0
          relative
          w-full md:w-[495px] lg:w-[565px] xl:w-[610px] 2xl:w-[40%]
          md:max-h-[650px]
          bg-[#000000] text-white 
          py-[72px] px-[33px] md:py-[173px] md:px-[54px] lg:px-[72px] xl:px-[112px]
          flex flex-col items-start gap-8
        `}
                >
                    <div
                        className={`
        h-[6px] w-[128px]
        bg-gradient-to-tr from-pink via-yellow to-violet
       absolute top-0 md:w-[6px] md:h-[144px] md:left-0 md:top-1/2 md:-translate-y-1/2
      `}
                    >
                    </div>
                    <h1 className="tracking-[0.05em] leading-10 text-4xl ">FEATURES</h1>
                    <p className="text-sm tracking-[0.05em] w-64 leading-7">
                        We make sure all of our features are designed to be loved by every aspiring and even professional photograpers who wanted to share their stories.
                    </p>
                </div>
            </div>
            <div className="container py-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {allfeatures.map((feature) => (
                    <Feature key={feature.id} feature={feature} />
                ))}
            </div>
        </div>

    )
}