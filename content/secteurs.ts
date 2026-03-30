import { Building2, Hospital, Stethoscope, FlaskConical, Pill } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Secteur = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  useCases: string[];
  benefits: string[];
};

export const secteurs: Secteur[] = [
  {
    slug: "cliniques",
    title: "Cliniques privées",
    short: "Un ERP santé pour unifier soins, facturation, stocks et pilotage.",
    icon: Building2,
    useCases: [
      "Parcours patient et hospitalisation",
      "Bloc opératoire et chirurgie",
      "Facturation et assurances",
      "Pilotage de l’occupation et des flux"
    ],
    benefits: [
      "Réduction des ressaisies",
      "Amélioration du cycle de revenus",
      "Tableaux de bord direction en temps réel"
    ],
  },
  {
    slug: "hopitaux",
    title: "Hôpitaux",
    short: "Connectez les services, standardisez les processus et gagnez en visibilité.",
    icon: Hospital,
    useCases: [
      "Gestion multi-services et multi-sites",
      "Mouvements, séjours, occupation",
      "Traçabilité et gouvernance des données",
      "Reporting consolidé"
    ],
    benefits: [
      "Vision globale 360°",
      "Données fiables et centralisées",
      "Pilotage opérationnel et stratégique"
    ],
  },
  {
    slug: "cabinets",
    title: "Cabinets & centres médicaux",
    short: "De la prise de rendez-vous à la facturation : simplicité et efficacité.",
    icon: Stethoscope,
    useCases: [
      "Agenda et rendez-vous",
      "Dossier patient",
      "Facturation et encaissement",
      "Suivi et relances"
    ],
    benefits: [
      "Gain de temps au quotidien",
      "Expérience patient améliorée",
      "Moins d’erreurs et de retards"
    ],
  },
  {
    slug: "laboratoires",
    title: "Laboratoires",
    short: "Traçabilité, résultats, intégration : un flux fiable et rapide.",
    icon: FlaskConical,
    useCases: [
      "Demandes d’examens",
      "Suivi des prélèvements",
      "Publication des résultats",
      "Connexion avec dossier patient"
    ],
    benefits: [
      "Moins de friction entre services",
      "Réduction des délais",
      "Meilleure qualité de service"
    ],
  },
  {
    slug: "pharmacies",
    title: "Officines & pharmacies",
    short: "Stocks, traçabilité et intégration avec l’activité médicale.",
    icon: Pill,
    useCases: [
      "Gestion des stocks par lot/péremption",
      "Sorties liées aux prescriptions",
      "Inventaires et alertes",
      "Suivi de consommation"
    ],
    benefits: [
      "Réduction des ruptures",
      "Traçabilité renforcée",
      "Optimisation des achats"
    ],
  },
];

export const secteursBySlug = Object.fromEntries(secteurs.map((s) => [s.slug, s]));
