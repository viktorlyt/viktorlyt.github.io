import Image from "next/image";
import { ExternalLinkIcon, CodeIcon } from "./icons";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  demoUrl?: string;
  codeUrl?: string;
}

export function ProjectCard({
  title,
  description,
  tags,
  image,
  imageAlt,
  demoUrl,
  codeUrl,
}: ProjectCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden flex flex-col h-full">
      {image && (
        <div className="relative aspect-[16/10] w-full bg-gray-100 dark:bg-gray-800">
          <Image
            src={image}
            alt={imageAlt || `${title} preview`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 640px) 100vw, 50vw"
            loading="lazy"
            unoptimized
          />
        </div>
      )}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-grow">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <ExternalLinkIcon className="w-4 h-4" />
              Live demo
            </a>
          )}
          {codeUrl && (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300"
            >
              <CodeIcon className="w-4 h-4" />
              Source code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
