'use client';

import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function UserProfile() {
  const router = useRouter();
  const savedDesigns = useStore((state) => state.savedDesigns);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => router.push('/dashboard')}
        className="btn-secondary py-2 px-4 text-sm"
      >
        My Designs ({savedDesigns.length})
      </button>
    </div>
  );
}
