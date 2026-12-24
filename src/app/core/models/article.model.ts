import { Categorie } from './categorie.model';

export interface Auteur {
  id?: number;
  nom: string;
  avatar?: string;
  role?: string;
}

export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: number; text: string }
  | { type: 'quote'; text: string }
  | { type: 'image'; src: string; alt: string };

export interface Article {
  id: number;
  titre: string;
  resume: string;
  image: any;
  contenu: ContentBlock[];          // ← toujours un tableau de blocs
  categorie: any;
  sousCategorie: string | null;
  date: string;
  datePublication: string;
  choixRedaction: boolean;
  auteur: Auteur | string | null;
  priorite: string | number | null;
  format: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}