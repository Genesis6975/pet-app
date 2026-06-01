'use client';

import { Pet } from '@/data/pets';

interface FilterBarProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
  selectedAge: string;
  onAgeChange: (age: string) => void;
}

const petTypes: Array<{ value: string; label: string }> = [
  { value: '', label: 'All Types' },
  { value: 'dog', label: 'Dogs' },
  { value: 'cat', label: 'Cats' },
  { value: 'rabbit', label: 'Rabbits' },
  { value: 'bird', label: 'Birds' },
];

const ageRanges: Array<{ value: string; label: string; check: (age: number) => boolean }> = [
  { value: '', label: 'All Ages', check: () => true },
  { value: 'young', label: 'Young (0-2)', check: (age) => age <= 2 },
  { value: 'adult', label: 'Adult (3-5)', check: (age) => age >= 3 && age <= 5 },
  { value: 'senior', label: 'Senior (5+)', check: (age) => age >= 5 },
];

export function FilterBar({
  selectedType,
  onTypeChange,
  selectedAge,
  onAgeChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex-1">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Pet Type
        </label>
        <select
          value={selectedType}
          onChange={(e) => onTypeChange(e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        >
          {petTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label className="block text-sm font-semibold text-foreground mb-2">
          Age Range
        </label>
        <select
          value={selectedAge}
          onChange={(e) => onAgeChange(e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        >
          {ageRanges.map((range) => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
