import Image from "next/image";
import { Photo } from "@/types/portfolio";

interface GalleryGridProps {
  photos: Photo[];
}

export default function GalleryGrid({ photos }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => (
        <article
          key={photo.id}
          className="group overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            {photo.src ? (
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div
                className={`flex h-full w-full items-end bg-gradient-to-br ${photo.placeholderTone} p-5 transition-transform duration-500 group-hover:scale-105`}
              >
                <span className="rounded bg-black/40 px-2.5 py-1 text-xs uppercase tracking-widest text-neutral-200 backdrop-blur-sm">
                  {photo.category}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <h3 className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {photo.title}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {photo.location}
              </p>
            </div>
            <span className="text-xs text-neutral-400 dark:text-neutral-500">
              {photo.year}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}
