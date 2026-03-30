export type FAQ = { q: string; a: string };

export const faq: FAQ[] = [
  {
    q: "DMA Solutions est-il adapté à une clinique, un hôpital et un cabinet médical ?",
    a: "Oui. DMA Solutions est un ERP médical modulaire : vous activez les modules nécessaires selon votre structure (cabinet, clinique, hôpital, laboratoire, pharmacie) et vous pouvez évoluer progressivement."
  },
  {
    q: "Comment DMA Solutions évite la fragmentation des informations ?",
    a: "Tous les modules partagent une source de données unique : une action médicale alimente automatiquement la facturation, les stocks et les tableaux de bord. Cela supprime les ressaisies et améliore la fiabilité."
  },
  {
    q: "Peut-on démarrer petit et ajouter des modules ensuite ?",
    a: "Oui. L’architecture en briques permet de déployer rapidement un socle (parcours patient, activité médicale, facturation) puis d’ajouter la pharmacie, les RH, le décisionnel, etc."
  },
  {
    q: "Existe-t-il une interface pour le patient ?",
    a: "Oui. DMA Solutions inclut une interface/app patient pour les rendez-vous, l’accès aux résultats, aux documents et la communication avec l’établissement."
  }
];
