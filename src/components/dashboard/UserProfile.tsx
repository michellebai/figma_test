'use client';

import type { FigmaUser } from '@/types/figma';
import Image from 'next/image';

interface UserProfileProps {
  user: FigmaUser;
}

export function UserProfile({ user }: UserProfileProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-10 w-10 overflow-hidden rounded-full bg-gray-200">
        {user.img_url ? (
          <Image
            src={user.img_url}
            alt={user.handle}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-500">
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
        )}
      </div>
      <div>
        <p className="font-medium text-gray-900">{user.handle}</p>
        {user.email && <p className="text-sm text-gray-500">{user.email}</p>}
      </div>
    </div>
  );
}
