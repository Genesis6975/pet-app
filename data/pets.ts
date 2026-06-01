export interface Pet {
  id: number;
  name: string;
  type: 'dog' | 'cat' | 'rabbit' | 'bird';
  breed: string;
  age: number;
  image: string;
  description: string;
  temperament: string[];
  adoptionFee: number;
  vaccinated: boolean;
}

export const pets: Pet[] = [
  {
    id: 1,
    name: 'Luna',
    type: 'dog',
    breed: 'Golden Retriever',
    age: 2,
    image: 'https://images.unsplash.com/photo-1633722715463-d30628519b74?w=400&h=400&fit=crop',
    description: 'Luna is a sweet and energetic Golden Retriever who loves to play fetch and cuddle. She is great with kids and other dogs.',
    temperament: ['friendly', 'energetic', 'loyal'],
    adoptionFee: 250,
    vaccinated: true,
  },
  {
    id: 2,
    name: 'Whiskers',
    type: 'cat',
    breed: 'Tabby',
    age: 3,
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop',
    description: 'Whiskers is a playful and affectionate tabby cat. She enjoys interactive toys and sunny spots by the window.',
    temperament: ['playful', 'affectionate', 'curious'],
    adoptionFee: 80,
    vaccinated: true,
  },
  {
    id: 3,
    name: 'Max',
    type: 'dog',
    breed: 'German Shepherd',
    age: 4,
    image: 'https://images.unsplash.com/photo-1568572612382-74d440642117?w=400&h=400&fit=crop',
    description: 'Max is a loyal and protective German Shepherd. He is well-trained, obedient, and loves his family.',
    temperament: ['loyal', 'protective', 'intelligent'],
    adoptionFee: 300,
    vaccinated: true,
  },
  {
    id: 4,
    name: 'Bella',
    type: 'cat',
    breed: 'Siamese',
    age: 2,
    image: 'https://images.unsplash.com/photo-1513360371669-4a028e1b04ca?w=400&h=400&fit=crop',
    description: 'Bella is a graceful Siamese cat with striking blue eyes. She is vocal and loves attention from her humans.',
    temperament: ['vocal', 'intelligent', 'social'],
    adoptionFee: 120,
    vaccinated: true,
  },
  {
    id: 5,
    name: 'Charlie',
    type: 'dog',
    breed: 'Labrador Retriever',
    age: 3,
    image: 'https://images.unsplash.com/photo-1633722714463-d30628519b74?w=400&h=400&fit=crop',
    description: 'Charlie is a friendly and gentle Labrador who loves swimming and outdoor activities with his family.',
    temperament: ['friendly', 'outgoing', 'gentle'],
    adoptionFee: 200,
    vaccinated: true,
  },
  {
    id: 6,
    name: 'Pepper',
    type: 'rabbit',
    breed: 'Holland Lop',
    age: 1,
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4d4b3f0?w=400&h=400&fit=crop',
    description: 'Pepper is a cute and cuddly rabbit. She enjoys fresh vegetables and hopping around a secure space.',
    temperament: ['gentle', 'curious', 'social'],
    adoptionFee: 50,
    vaccinated: true,
  },
  {
    id: 7,
    name: 'Sky',
    type: 'bird',
    breed: 'Cockatiel',
    age: 2,
    image: 'https://images.unsplash.com/photo-1544923408-75c3fbf93504?w=400&h=400&fit=crop',
    description: 'Sky is a cheerful cockatiel with beautiful plumage. She loves to whistle and interact with people.',
    temperament: ['cheerful', 'social', 'musical'],
    adoptionFee: 150,
    vaccinated: true,
  },
  {
    id: 8,
    name: 'Daisy',
    type: 'dog',
    breed: 'Poodle Mix',
    age: 5,
    image: 'https://images.unsplash.com/photo-1537151608828-8f21f6904795?w=400&h=400&fit=crop',
    description: 'Daisy is a sweet senior dog who loves gentle walks and cozy naps. Perfect for a calm household.',
    temperament: ['calm', 'gentle', 'loving'],
    adoptionFee: 150,
    vaccinated: true,
  },
];
