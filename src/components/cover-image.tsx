import cn from 'classnames';
import { postUrl } from '../lib/post-url';

type Props = {
  title: string;
  src: string;
  slug?: string;
};

const CoverImage = ({ title, src, slug }: Props) => {
  if (!src) return null;
  const image = (
    <img
      src={src}
      alt={`Cover Image for ${title}`}
      className={cn('shadow-sm w-full', {
        'hover:shadow-lg transition-shadow duration-200': slug,
      })}
      width={1300}
      height={630}
      loading="lazy"
      style={{ height: 'auto' }}
    />
  );
  return (
    <div className="sm:mx-0">
      {slug ? (
        <a href={postUrl(slug)} aria-label={title}>
          {image}
        </a>
      ) : (
        image
      )}
    </div>
  );
};

export default CoverImage;
