import { LucideIcon, Stethoscope, Users, ClipboardList, Receipt, Boxes, LineChart, ShieldCheck, Smartphone, CalendarClock } from "lucide-react";

export type Module = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  keywords: string[];
  sections: Array<{ title: string; body: string[]; bullets?: string[] }>;
};

export const modules: Module[] = [
  {
    slug: "parcours-patient",
    title: "Parcours patient",
    short: "De l’enregistrement à la sortie : un parcours fluide, traçable et connecté.",
    icon: ClipboardList,
    keywords: ["parcours patient", "admission", "sortie", "dossier patient", "traçabilité"],
    sections: [
      {
        title: "Ce que vous centralisez",
        body: [
          "Un parcours patient complet, sans rupture entre l’admission, la prise en charge, l’hospitalisation et la sortie.",
          "Chaque étape alimente automatiquement les modules médicaux, financiers et décisionnels."
        ],
        bullets: [
          "Admission & identité patient",
          "Gestion des séjours & mouvements",
          "Documents & consentements",
          "Sortie, comptes-rendus et suivi"
        ],
      },
      {
        title: "Bénéfices clés",
        body: [
          "Réduction des ressaisies, traçabilité renforcée et meilleure coordination entre services.",
        ],
        bullets: [
          "Données fiables et disponibles en temps réel",
          "Vision globale des flux patients",
          "Standardisation des processus"
        ],
      },
    ],
  },
  {
    slug: "activite-medicale",
    title: "Activité médicale",
    short: "Consultations, soins, chirurgie, hospitalisation : une gestion métier complète.",
    icon: Stethoscope,
    keywords: ["logiciel médical", "consultation", "hospitalisation", "chirurgie", "soins"],
    sections: [
      {
        title: "Une couverture métier complète",
        body: [
          "DMA Solutions couvre les besoins des médecins, infirmiers et équipes de soins, avec une logique de dossier patient unique.",
        ],
        bullets: [
          "Consultations & spécialités",
          "Soins infirmiers & plan de soins",
          "Chirurgie & bloc",
          "Hospitalisation & suivi"
        ],
      },
      {
        title: "Connexion native avec la facturation",
        body: [
          "Les actes et prestations déclenchent automatiquement les flux de facturation et les indicateurs de pilotage.",
        ],
      },
    ],
  },
  {
    slug: "rendez-vous-planning",
    title: "Rendez-vous & planning",
    short: "Planifiez, coordonnez, optimisez : un planning multi-services et multi-profils.",
    icon: CalendarClock,
    keywords: ["prise de rendez-vous", "planning", "agenda médical"],
    sections: [
      {
        title: "Organisation à l’échelle de l’établissement",
        body: [
          "Un planning unifié pour les consultations, examens, hospitalisations et ressources critiques."
        ],
        bullets: [
          "Agendas par praticien / service",
          "Ressources (salles, équipements) intégrées",
          "Rappels et notifications"
        ],
      },
      {
        title: "Moins de friction, plus de ponctualité",
        body: [
          "Réduisez les no-shows et améliorez l’expérience patient avec une planification structurée."
        ],
      },
    ],
  },
  {
    slug: "facturation-assurance",
    title: "Facturation & assurances",
    short: "Facturation connectée aux actes : moins d’erreurs, plus de rapidité, plus de contrôle.",
    icon: Receipt,
    keywords: ["facturation clinique", "assurance", "prise en charge", "comptabilité"],
    sections: [
      {
        title: "Automatisez la chaîne de facturation",
        body: [
          "La facturation est directement alimentée par l’activité médicale, avec un contrôle fin des prises en charge et des règlements.",
        ],
        bullets: [
          "Facturation des actes & prestations",
          "Assurances, conventions et prises en charge",
          "Suivi des paiements, relances et impayés",
          "Exports comptables et reporting financier"
        ],
      },
      {
        title: "Sécurisez vos revenus",
        body: [
          "Réduisez les écarts et fiabilisez votre cycle de revenus avec des règles et validations intégrées."
        ],
      },
    ],
  },
  {
    slug: "stocks-pharmacie",
    title: "Stocks & pharmacie",
    short: "Consommables, médicaments, lots, péremption : traçabilité et disponibilité en continu.",
    icon: Boxes,
    keywords: ["stock médical", "pharmacie", "traçabilité lot", "péremption"],
    sections: [
      {
        title: "Gestion complète des stocks",
        body: [
          "Un module stocks pensé pour la santé : lots, péremption, mouvements et alertes.",
        ],
        bullets: [
          "Entrées/sorties, inventaires",
          "Traçabilité par lot et date",
          "Alertes de rupture et seuils",
          "Liaison avec prescriptions et actes"
        ],
      },
      {
        title: "Réduction des ruptures",
        body: [
          "Anticipez les besoins et évitez les ruptures critiques grâce aux alertes et à l’analyse de consommation."
        ],
      },
    ],
  },
  {
    slug: "ressources-humaines",
    title: "Ressources humaines",
    short: "Plannings, équipes, activités : une vision claire de vos ressources médicales et administratives.",
    icon: Users,
    keywords: ["RH clinique", "planning personnel", "garde", "affectations"],
    sections: [
      {
        title: "Pilotez vos équipes",
        body: [
          "Gestion des profils, affectations, plannings, gardes et organisation multi-sites.",
        ],
        bullets: [
          "Gestion du personnel",
          "Plannings et affectations",
          "Suivi d’activité et charges",
        ],
      },
      {
        title: "Lien direct avec l’opérationnel",
        body: [
          "Vos ressources sont connectées au planning et à l’activité, pour mieux anticiper et optimiser."
        ],
      },
    ],
  },
  {
    slug: "pilotage-decisionnel",
    title: "Pilotage & décisionnel",
    short: "Tableaux de bord en temps réel : médical, financier, opérationnel.",
    icon: LineChart,
    keywords: ["BI santé", "tableaux de bord", "pilotage clinique", "reporting"],
    sections: [
      {
        title: "Décidez avec des données fiables",
        body: [
          "Une vue consolidée en temps réel pour la direction, sans extraction manuelle.",
        ],
        bullets: [
          "KPIs médicaux (flux, séjours, actes)",
          "KPIs financiers (CA, marges, impayés)",
          "KPIs opérationnels (occupation, ressources)",
          "Dashboards par établissement / service"
        ],
      },
      {
        title: "Une vision globale 360°",
        body: [
          "Fin du cloisonnement : le médical, la gestion et le pilotage partagent la même source de vérité."
        ],
      },
    ],
  },
  {
    slug: "securite-conformite",
    title: "Sécurité & conformité",
    short: "Données de santé : sécurité, traçabilité, rôles et contrôle d’accès.",
    icon: ShieldCheck,
    keywords: ["sécurité données santé", "traçabilité", "audit", "contrôle d'accès"],
    sections: [
      {
        title: "Contrôle et traçabilité",
        body: [
          "Gestion des rôles, journalisation et traçabilité des actions pour une gouvernance solide.",
        ],
        bullets: [
          "Rôles & permissions",
          "Journal d’audit",
          "Traçabilité des accès et modifications",
        ],
      },
      {
        title: "Une base saine pour grandir",
        body: [
          "La conformité est pensée dès la conception, pour accompagner votre évolution."
        ],
      },
    ],
  },
  {
    slug: "application-patient",
    title: "Application patient",
    short: "Une interface patient pour renforcer l’expérience et fluidifier les échanges.",
    icon: Smartphone,
    keywords: ["application patient", "portail patient", "résultats", "rendez-vous"],
    sections: [
      {
        title: "Expérience patient modernisée",
        body: [
          "Le patient accède à ses rendez-vous, documents et résultats, avec une expérience simple et moderne.",
        ],
        bullets: [
          "Rendez-vous et notifications",
          "Accès aux résultats et documents",
          "Historique et suivi",
          "Communication avec l’établissement"
        ],
      },
      {
        title: "Moins d’appels, plus d’autonomie",
        body: [
          "Réduisez la charge administrative et améliorez la satisfaction patient."
        ],
      },
    ],
  },
];

export const modulesBySlug = Object.fromEntries(modules.map((m) => [m.slug, m]));
