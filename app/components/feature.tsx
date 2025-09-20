import Image from "next/image";

export default function Feature({ feature }: { feature: any }) {
  const { image, title, description } = feature;

  return (
    <div className="flex flex-col justify-center items-center gap-6 text-center">
      <Image src={image} alt={title} width={100} height={100} className="h-24" />
      <h3 className="text-xl font-semibold tracking-[.15em]">{title}</h3>
      <p className="w-64 tracking-[.05em]">{description}</p>
    </div>
  );
}
