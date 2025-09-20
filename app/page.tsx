import createAndShare from '@/public/assets/home/desktop/create-and-share.jpg';
import beautifulStories from '@/public/assets/home/desktop/beautiful-stories.jpg';
import designedForEveryone from '@/public/assets/home/desktop/designed-for-everyone.jpg';
import HeroCard from "./components/herocard";
import StoriesCard from "./components/storiecard";
import Features from "./components/features";
export default function Home() {
  const cardsHero: any = [
    {
      id: 1,
      image: createAndShare,
      title: "Create and share your photo stories. ",
      description: "Photosnap is a platform for photographers and visual storytellers. We make it easy to share photos, tell stories and connect with others.",
      ctaText: "GET AN INVITE",
      ctaLink: "/invite",
      reverse: true
    },
    {
      id: 2,
      image: beautifulStories,
      title: "BEAUTIFUL STORIES EVERY TIME",
      description: "We provide design templates to ensure your stories look terrific. Easily add photos, text, embed maps and media from other networks. Then share your story with everyone.",
      ctaText: "VIEW THE STORIES",
      ctaLink: "/stories",
      reverse: false
    },
    {
      id: 3,
      image: designedForEveryone,
      title: "DESIGNED FOR EVERYONE",
      description: "Photosnap can help you create stories that resonate with your audience.  Our tool is designed for photographers of all levels, brands, businesses you name it. ",
      ctaText: "VIEW THE STORIES",
      ctaLink: "/stories",
      reverse: true
    },

  ]
  return (
    <div>
      {
        cardsHero.map((card: any, index: any) => (
          (<HeroCard
            key={index}
            image={card.image}
            title={card.title}
            description={card.description}
            ctaText={card.ctaText}
            ctaLink={card.ctaLink}
            reverse={card.reverse}
          />)
        ))
      }
      <StoriesCard />
      <Features />
    </div>
  );
}
