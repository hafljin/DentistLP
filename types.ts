
import type React from 'react';

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Doctor {
  name: string;
  title: string;
  imageUrl: string;
  bio: string[];
  comment: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  age: number;
  treatment: string;
}
