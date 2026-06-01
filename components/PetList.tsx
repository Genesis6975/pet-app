'use client';

import { Pet } from '@/data/pets';
import { PetCard } from './PetCard';

interface PetListProps {
  pets: Pet[];
  isLoading?: boolean;
}

export function PetList({ pets, isLoading }: PetListProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-secondary rounded-lg animate-pulse aspect-square" />
        ))}
      </div>
    );
  }

  if (pets.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-2xl font-semibold text-foreground mb-2">No pets found</p>
        <p className="text-muted-foreground">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {pets.map((pet) => (
        <PetCard key={pet.id} pet={pet} />
      ))}
    </div>
  );
}
