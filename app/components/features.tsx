import Feature from "./feature";

export default function Features() {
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
  ];

  return (
    <div className="container py-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
      {allfeatures.map((feature) => (
        <Feature key={feature.id} feature={feature} />
      ))}
    </div>
  );
}
