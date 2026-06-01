'use client';

import React, { createContext, useContext, useState } from 'react';
import { Pet } from '@/data/pets';

export interface Application {
  id: string;
  petId: number;
  petName: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  message: string;
  createdAt: Date;
  status: 'pending' | 'approved' | 'rejected';
}

interface PawPalContextType {
  favorites: number[];
  toggleFavorite: (petId: number) => void;
  isFavorite: (petId: number) => boolean;
  applications: Application[];
  addApplication: (app: Omit<Application, 'id' | 'createdAt'>) => void;
  removeApplication: (appId: string) => void;
}

const PawPalContext = createContext<PawPalContextType | undefined>(undefined);

export function PawPalProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  const toggleFavorite = (petId: number) => {
    setFavorites((prev) =>
      prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId]
    );
  };

  const isFavorite = (petId: number) => favorites.includes(petId);

  const addApplication = (app: Omit<Application, 'id' | 'createdAt'>) => {
    const newApplication: Application = {
      ...app,
      id: `app-${Date.now()}`,
      createdAt: new Date(),
    };
    setApplications((prev) => [newApplication, ...prev]);
  };

  const removeApplication = (appId: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== appId));
  };

  return (
    <PawPalContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        applications,
        addApplication,
        removeApplication,
      }}
    >
      {children}
    </PawPalContext.Provider>
  );
}

export function usePawPal() {
  const context = useContext(PawPalContext);
  if (context === undefined) {
    throw new Error('usePawPal must be used within a PawPalProvider');
  }
  return context;
}
