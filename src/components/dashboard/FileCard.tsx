'use client';

import type { FigmaFile } from '@/types/figma';
import Image from 'next/image';

interface FileCardProps {
  file: FigmaFile;
  onClick?: (file: FigmaFile) => void;
}

export function FileCard({ file, onClick }: FileCardProps) {
  const formattedDate = new Date(file.last_modified).toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      className="group cursor-pointer rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-purple-300 hover:shadow-md"
      onClick={() => onClick?.(file)}
    >
      <div className="relative mb-3 aspect-video w-full overflow-hidden rounded-md bg-gray-100">
        {file.thumbnail_url ? (
          <Image
            src={file.thumbnail_url}
            alt={file.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            <svg
              className="h-12 w-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>
      <h3 className="truncate font-medium text-gray-900 group-hover:text-purple-600">
        {file.name}
      </h3>
      <p className="mt-1 text-sm text-gray-500">最後修改：{formattedDate}</p>
    </div>
  );
}
