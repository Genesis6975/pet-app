'use client';

import Link from 'next/link';
import { Heart, FileText } from 'lucide-react';
import { usePawPal } from '@/app/context/PawPalContext';

export function Header() {
  const { favorites, applications } = usePawPal();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:shadow-lg transition-shadow">
              🐾
            </div>
            <span className="text-2xl font-bold text-foreground">PawPal</span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              Browse Pets
            </Link>
            <Link
              href="/favorites"
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
            >
              <Heart size={20} />
              <span>Favorites</span>
              {favorites.length > 0 && (
                <span className="ml-1 bg-primary text-white rounded-full px-2 py-0.5 text-sm font-semibold">
                  {favorites.length}
                </span>
              )}
            </Link>
            <Link
              href="/applications"
              className="flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium"
            >
              <FileText size={20} />
              <span>Applications</span>
              {applications.length > 0 && (
                <span className="ml-1 bg-primary text-white rounded-full px-2 py-0.5 text-sm font-semibold">
                  {applications.length}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
