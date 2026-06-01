'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, CheckCircle, ArrowLeft } from 'lucide-react';
import { pets } from '@/data/pets';
import { usePawPal } from '@/app/context/PawPalContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ApplicationForm } from '@/components/ApplicationForm';

interface PetDetailPageProps {
  params: { id: string };
}

export default function PetDetailPage({ params }: PetDetailPageProps) {
  const petId = parseInt(params.id);
  const { isFavorite, toggleFavorite } = usePawPal();
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  const pet = pets.find((p) => p.id === petId);

  if (!pet) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground mb-2">Pet Not Found</h1>
            <p className="text-muted-foreground mb-6">
              Sorry, we couldn&apos;t find the pet you&apos;re looking for.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-accent transition-colors"
            >
              <ArrowLeft size={20} />
              Back to Browse
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const favorite = isFavorite(pet.id);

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

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Pet Image */}
          <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
            <Image
              src={pet.image}
              alt={pet.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Pet Info */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-5xl font-bold text-foreground mb-2">{pet.name}</h1>
                  <p className="text-xl text-muted-foreground">
                    {pet.breed} • {pet.age} year{pet.age !== 1 ? 's' : ''} old
                  </p>
                </div>
                <button
                  onClick={() => toggleFavorite(pet.id)}
                  className="p-3 rounded-lg bg-secondary hover:bg-primary hover:text-white transition-colors flex-shrink-0"
                  aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart
                    size={24}
                    className={favorite ? 'fill-primary text-primary' : 'text-muted-foreground'}
                  />
                </button>
              </div>

              <div className="bg-secondary rounded-lg p-6 mb-6">
                <p className="text-foreground mb-4 leading-relaxed text-lg">
                  {pet.description}
                </p>

                {/* Pet Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Adoption Fee</p>
                    <p className="text-2xl font-bold text-primary">${pet.adoptionFee}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Vaccination Status</p>
                    <div className="flex items-center gap-2">
                      <CheckCircle size={24} className="text-green-500" />
                      <span className="font-semibold text-foreground">Vaccinated</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Temperament */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Temperament</h3>
                <div className="flex flex-wrap gap-2">
                  {pet.temperament.map((trait) => (
                    <span
                      key={trait}
                      className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => toggleFavorite(pet.id)}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors ${
                  favorite
                    ? 'bg-primary text-white hover:bg-accent'
                    : 'border-2 border-primary text-primary hover:bg-secondary'
                }`}
              >
                {favorite ? 'Saved to Favorites' : 'Save to Favorites'}
              </button>
              <button
                onClick={() => setShowApplicationForm(!showApplicationForm)}
                className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-accent transition-colors"
              >
                Apply to Adopt
              </button>
            </div>
          </div>
        </div>

        {/* Application Form */}
        {showApplicationForm && (
          <div className="bg-secondary rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Apply to Adopt {pet.name}
            </h2>
            <ApplicationForm pet={pet} onSuccess={() => setShowApplicationForm(false)} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
