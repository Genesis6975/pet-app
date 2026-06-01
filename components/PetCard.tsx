'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Pet } from '@/data/pets';
import { usePawPal } from '@/app/context/PawPalContext';

interface PetCardProps {
  pet: Pet;
}

export function PetCard({ pet }: PetCardProps) {
  const { isFavorite, toggleFavorite } = usePawPal();
  const favorite = isFavorite(pet.id);

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
      <Link href={`/pets/${pet.id}`} className="block relative overflow-hidden aspect-square">
        <Image
          src={pet.image}
          alt={pet.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </Link>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <Link href={`/pets/${pet.id}`}>
            <h3 className="text-lg font-bold text-foreground hover:text-primary transition-colors">
              {pet.name}
            </h3>
          </Link>
          <button
            onClick={() => toggleFavorite(pet.id)}
            className="flex-shrink-0 ml-2 p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              size={20}
              className={favorite ? 'fill-primary text-primary' : 'text-muted-foreground'}
            />
          </button>
        </div>

        <p className="text-sm text-muted-foreground mb-3">
          {pet.breed} • {pet.age} year{pet.age !== 1 ? 's' : ''} old
        </p>

        <div className="flex flex-wrap gap-2 mb-3">
          {pet.temperament.slice(0, 2).map((trait) => (
            <span
              key={trait}
              className="text-xs bg-secondary text-foreground px-2 py-1 rounded-full"
            >
              {trait}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-primary">
            ${pet.adoptionFee} adoption fee
          </span>
          <Link
            href={`/pets/${pet.id}`}
            className="text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
}
