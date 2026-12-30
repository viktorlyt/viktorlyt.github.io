import { ExternalLinkIcon, CodeIcon } from "./icons";

interface ClientWorkCardProps {
  title: string;
  description: string;
  url: string;
  codeUrl?: string;
}

export function ClientWorkCard({
  title,
  description,
  url,
  codeUrl,
}: ClientWorkCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 flex flex-col h-full">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 flex-grow">
        {description}
      </p>
      <div className="flex gap-3">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <ExternalLinkIcon className="w-4 h-4" />
          Visit site
        </a>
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
  );
}
