import { Faculty } from '@/types';

export const FACULTIES: Faculty[] = [
  {
    id: 'agronomie',
    name: 'Faculté d\'Agronomie et des Sciences Agricoles',
    fields: [
      {
        id: 'agronomie-generale',
        name: 'Agronomie Générale',
        subjects: ['Pédologie', 'Phytotechnie', 'Zootechnie', 'Économie Rurale', 'Génétique Végétale']
      },
      {
        id: 'sciences-animales',
        name: 'Sciences Animales',
        subjects: ['Nutrition Animale', 'Reproduction Animale', 'Pathologie Animale', 'Amélioration Génétique']
      }
    ]
  },
  {
    id: 'medecine',
    name: 'Faculté de Médecine et des Sciences Pharmaceutiques',
    fields: [
      {
        id: 'medecine',
        name: 'Médecine',
        subjects: ['Anatomie', 'Physiologie', 'Pathologie', 'Pharmacologie', 'Chirurgie', 'Pédiatrie']
      },
      {
        id: 'pharmacie',
        name: 'Pharmacie',
        subjects: ['Chimie Pharmaceutique', 'Pharmacognosie', 'Pharmacie Clinique', 'Toxicologie']
      }
    ]
  },
  {
    id: 'lettres',
    name: 'Faculté des Lettres et Sciences Humaines',
    fields: [
      {
        id: 'lettres-francaises',
        name: 'Lettres Françaises',
        subjects: ['Littérature Française', 'Grammaire', 'Linguistique', 'Civilisation']
      },
      {
        id: 'histoire',
        name: 'Histoire',
        subjects: ['Histoire Contemporaine', 'Histoire Médiévale', 'Histoire de l\'Afrique', 'Méthodologie']
      },
      {
        id: 'philosophie',
        name: 'Philosophie',
        subjects: ['Philosophie Générale', 'Éthique', 'Logique', 'Philosophie Africaine']
      }
    ]
  },
  {
    id: 'sciences',
    name: 'Faculté des Sciences',
    fields: [
      {
        id: 'mathematiques',
        name: 'Mathématiques',
        subjects: ['Analyse', 'Algèbre', 'Géométrie', 'Probabilités', 'Statistiques']
      },
      {
        id: 'informatique',
        name: 'Informatique',
        subjects: ['Programmation', 'Algorithmique', 'Base de Données', 'Réseaux', 'Génie Logiciel']
      },
      {
        id: 'chimie',
        name: 'Chimie',
        subjects: ['Chimie Générale', 'Chimie Organique', 'Chimie Minérale', 'Chimie Analytique']
      },
      {
        id: 'biochimie',
        name: 'Biochimie',
        subjects: ['Biochimie Structurale', 'Enzymologie', 'Métabolisme', 'Biologie Moléculaire']
      },
      {
        id: 'biologie-animale',
        name: 'Biologie Animale',
        subjects: ['Zoologie', 'Anatomie Comparée', 'Embryologie', 'Écologie Animale']
      },
      {
        id: 'biologie-vegetale',
        name: 'Biologie Végétale',
        subjects: ['Botanique', 'Physiologie Végétale', 'Systématique', 'Écologie Végétale']
      },
      {
        id: 'physique',
        name: 'Physique',
        subjects: ['Mécanique', 'Électromagnétisme', 'Thermodynamique', 'Optique', 'Physique Moderne']
      },
      {
        id: 'sciences-terre',
        name: 'Sciences de la Terre',
        subjects: ['Géologie', 'Minéralogie', 'Pétrographie', 'Géophysique', 'Paléontologie']
      }
    ]
  },
  {
    id: 'economie',
    name: 'Faculté des Sciences Économiques et de Gestion',
    fields: [
      {
        id: 'economie',
        name: 'Sciences Économiques',
        subjects: ['Microéconomie', 'Macroéconomie', 'Économétrie', 'Économie du Développement']
      },
      {
        id: 'gestion',
        name: 'Sciences de Gestion',
        subjects: ['Comptabilité', 'Finance', 'Marketing', 'Management', 'GRH']
      }
    ]
  },
  {
    id: 'droit',
    name: 'Faculté des Sciences Juridiques et Politiques',
    fields: [
      {
        id: 'droit-prive',
        name: 'Droit Privé',
        subjects: ['Droit Civil', 'Droit Commercial', 'Droit du Travail', 'Droit des Affaires']
      },
      {
        id: 'droit-public',
        name: 'Droit Public',
        subjects: ['Droit Constitutionnel', 'Droit Administratif', 'Droit International', 'Sciences Politiques']
      }
    ]
  }
];

export const YEARS = Array.from({ length: 10 }, (_, i) => 2024 - i);
export const SEMESTERS = ['S1', 'S2'] as const;
export const EXAM_TYPES = ['Normal', 'Rattrapage'] as const;