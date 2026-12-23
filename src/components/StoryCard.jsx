import { Link } from 'react-router-dom'
import Names from './Names'
import Photo from './Photo'

export default function StoryCard({ story, frame = 'aspect-[4/5]', sizes, className = '', captionClass = 'px-edge md:px-0' }) {
  return (
    <Link to={`/gallery/${story.slug}`} className={`group block ${className}`}>
      <div className={`settle overflow-hidden ${frame}`}>
        <Photo
          folder={story.folder}
          number={story.cover}
          alt=""
          focus={story.focus}
          sizes={sizes}
          className="h-full w-full object-cover"
        />
      </div>
      <h2 className={`mt-4 text-name transition-colors duration-300 group-hover:text-joy-bright ${captionClass}`}>
        <Names>{story.title}</Names>
      </h2>
    </Link>
  )
}
