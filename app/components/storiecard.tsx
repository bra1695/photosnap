
import StoryCard from './storyCard';
export default function StoriesCard(){
    const featuredStoriesList = [
  {
    titleText: "The Mountains",
    authorText: "by John Appleseed",
    actionText: "Read story",
    imageSrc: './assets/stories/desktop/mountains.jpg',
    imageAlt: "Snow-capped mountain peak",
  },
  {
    titleText: "Sunset Cityscapes",
    authorText: "by Benjamin Cruz",
    actionText: "Read story",
    imageSrc: './assets/stories/desktop/cityscapes.jpg',
    imageAlt: "Aerial view of cityscape at sunset",
  },
  {
    titleText: "18 Days Voyage",
    authorText: "by Alexei Borodin",
    actionText: "Read story",
    imageSrc: './assets/stories/desktop/18-days-voyage.jpg',
    imageAlt: "Person walking across horizon at sunset",
  },
  {
    titleText: "Architecturals",
    authorText: "by Samantha Brooke",
    actionText: "Read story",
    imageSrc: './assets/stories/desktop/architecturals.jpg',
    imageAlt: "Modern curved building with grid pattern",
  },
];
    return(
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
            {
                featuredStoriesList.map((story :any,index: any)=>(
                    <StoryCard key={index} story={story} />
                ))
            }
        </div>
    )
}