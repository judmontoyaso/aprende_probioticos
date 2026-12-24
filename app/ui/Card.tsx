import Image from 'next/image';
import Link from 'next/link';

export default function Card({
  href,
  image,
  imageAlt,
  title,
  meta,
  text,
  priority,
  illustrated,
}: {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  meta?: string;
  text?: string;
  priority?: boolean;
  /** Las portadas del blog son casi cuadradas y llevan texto: no se recortan. */
  illustrated?: boolean;
}) {
  return (
    <article className="group relative min-w-0">
      <div className={`relative overflow-hidden rounded-lg bg-rosa ${illustrated ? 'aspect-[10/9]' : 'aspect-[4/3]'}`}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload={priority}
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-4 text-[1.35rem]">
        <Link href={href} className="decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">
          {title}
        </Link>
      </h3>
      {meta && <p className="mt-1 text-[0.95rem] text-gris">{meta}</p>}
      {text && <p className="mt-2">{text}</p>}
    </article>
  );
}
