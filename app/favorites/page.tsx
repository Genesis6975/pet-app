'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { pets } from '@/data/pets';
import { usePawPal } from '@/app/context/PawPalContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PetList } from '@/components/PetList';

export default function FavoritesPage() {
  const { favorites } = usePawPal();
  const favoritePets = pets.filter((pet) => favorites.includes(pet.id));

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-6 font-semibold"
        >
          <ArrowLeft size={20} />
          Back to Browse
        </Link>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Favorite Pets</h1>
          <p className="text-muted-foreground">
            Here are all the pets you&apos;ve saved. View details and apply to adopt!
          </p>
        </div>

        {/* Favorites List or Empty State */}
        {favoritePets.length === 0 ? (
          <div className="text-center py-12 bg-secondary rounded-lg">
            <h2 className="text-2xl font-semibold text-foreground mb-2">No Favorites Yet</h2>
            <p className="text-muted-foreground mb-6">
              Start exploring and save your favorite pets to revisit them later.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-accent transition-colors font-semibold"
            >
              Browse Pets
            </Link>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground mb-6">
              You have {favoritePets.length} favorite pet{favoritePets.length !== 1 ? 's' : ''}
            </p>
            <PetList pets={favoritePets} />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
