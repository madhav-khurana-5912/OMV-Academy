
import React from 'react';

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// Added 'role' and 'avatar' to fix property-not-found errors in constants.tsx and Reviews.tsx
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}
