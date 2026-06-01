'use client';

import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PetList } from '@/components/PetList';
import { SearchBar } from '@/components/SearchBar';
import { FilterBar } from '@/components/FilterBar';
import { pets } from '@/data/pets';

export default function Page() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedAge, setSelectedAge] = useState('');

  const ageRanges = [
    { value: 'young', label: 'Young (0-2)', check: (age: number) => age <= 2 },
    { value: 'adult', label: 'Adult (3-5)', check: (age: number) => age >= 3 && age <= 5 },
    { value: 'senior', label: 'Senior (5+)', check: (age: number) => age >= 5 },
  ];

  const filteredPets = useMemo(() => {
    return pets.filter((pet) => {
      const matchesSearch =
        pet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pet.breed.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesType = !selectedType || pet.type === selectedType;

      let matchesAge = true;
      if (selectedAge) {
        const ageRange = ageRanges.find((r) => r.value === selectedAge);
        matchesAge = ageRange ? ageRange.check(pet.age) : true;
      }

      return matchesSearch && matchesType && matchesAge;
    });
  }, [searchQuery, selectedType, selectedAge]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-primary to-accent text-white rounded-lg p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your Perfect Pet Companion
            </h1>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl">
              Discover adorable pets waiting for their forever homes. Search, filter, and connect with your new best friend.
            </p>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Browse Pets</h2>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterBar
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            selectedAge={selectedAge}
            onAgeChange={setSelectedAge}
          />

          {filteredPets.length > 0 && (
            <p className="text-sm text-muted-foreground mb-4">
              Showing {filteredPets.length} of {pets.length} pets
            </p>
          )}
        </section>

        {/* Pet Grid */}
        <section className="mb-12">
          <PetList pets={filteredPets} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
