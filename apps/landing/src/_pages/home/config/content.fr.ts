import {
  formatDzd,
  MINIMUM_INVESTMENT,
  PROFIT_FEE_PERCENT,
} from "@chorka/core";
import type { Content } from "./content.en";

const minimum = formatDzd(MINIMUM_INVESTMENT, "fr-DZ");

export const fr: Content = {
  meta: {
    title: "Chorka : investir ensemble dans 24 boutiques en ligne",
    description: `Investissez à partir de ${minimum} dans un groupe de 24 boutiques en ligne gérées par une seule équipe, et partagez le résultat du mois.`,
  },
  nav: {
    how: "Fonctionnement",
    reports: "Rapports",
    simulator: "Simulation",
    levels: "Niveaux",
    questions: "Questions",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
    openAccount: "Ouvrir un compte",
  },
  sectors: {
    fashion: "Mode",
    electronics: "Électronique",
    home: "Maison et jardin",
  },
  hero: {
    title: "Un seul investissement, réparti sur 24 boutiques en ligne",
    text: `Chorka réunit l'argent d'investisseurs de toute l'Algérie et gère les boutiques pour eux. Vous commencez à partir de ${minimum} et prenez votre part du résultat de chaque mois, bénéfice ou perte.`,
    estimate: "Estimer ma part",
    rug: {
      label:
        "Une année d'exemple tissée comme un tapis : 24 colonnes de boutiques et 12 rangées de mois, vert pour le bénéfice et rouge pour la perte",
      hint: "Chaque colonne est une boutique, chaque rangée est un mois",
      profit: "Bénéfice",
      loss: "Perte",
      flat: "Peu de changement",
      store: "Boutique",
      losingMonths: "Mois de perte :",
      another: "Tisser une autre année",
      example: "Données d'exemple, pas des résultats réels",
    },
  },
  how: {
    title: "Le parcours de votre argent",
    steps: {
      invest: {
        title: "Vous investissez",
        text: `Créez un compte et choisissez un montant, à partir de ${minimum}`,
      },
      manage: {
        title: "Chorka gère les boutiques",
        text: "Une équipe s'occupe des produits, de la publicité, des commandes et de la livraison dans tous les secteurs",
      },
      follow: {
        title: "Vous suivez les chiffres",
        text: "Des rapports réguliers présentent les ventes, les dépenses et le bénéfice",
      },
      share: {
        title: "Vous partagez le résultat",
        text: "Votre part correspond à votre poids dans le capital total, les bons mois comme les mauvais",
      },
    },
  },
  report: {
    title: "Voyez ce que chaque boutique a gagné et dépensé",
    text: "Les rapports détaillent chaque boutique, y compris celles qui ont perdu de l'argent. Rien n'est caché dans une moyenne.",
    caption: "Exemple de rapport, montants en DZD",
    store: "Boutique",
    revenue: "Ventes",
    expenses: "Dépenses",
    result: "Résultat",
    total: "Total",
  },
  simulator: {
    title: "Estimez votre part sur un mois",
    text: "Déplacez les deux curseurs. Essayez aussi un mois de perte.",
    amount: "Vous investissez",
    monthlyResult: "Résultat des boutiques ce mois-ci",
    yourPart: "Votre part ce mois-ci",
    onYourMoney: "Résultat sur votre argent",
    fee: `Frais de Chorka, ${PROFIT_FEE_PERCENT} % du bénéfice`,
    level: "Votre niveau",
    note: "Ceci est un calcul, pas une prévision. Les rendements ne sont pas garantis.",
  },
  levels: {
    title: "Votre niveau dépend du montant investi",
    andMore: "et plus",
    names: { Basic: "Basique", Active: "Actif", Premium: "Premium" },
    benefits: {
      Basic: {
        reports: "Rapport mensuel simple",
        withdrawal: "Retrait après 6 mois",
        extra: null,
      },
      Active: {
        reports: "Rapport mensuel détaillé",
        withdrawal: "Retrait après 3 mois",
        extra: "Notifications",
      },
      Premium: {
        reports: "Rapports hebdomadaires",
        withdrawal: "Retrait plus souple",
        extra: "Réunions avec la direction",
      },
    },
  },
  risk: {
    title: "Vous pouvez perdre de l'argent",
    example:
      "Dans ce mois d'exemple, {lost} boutiques sur 24 ont perdu de l'argent. Chaque investisseur aussi",
    text: "Les boutiques connaissent de mauvais mois. Avant d'investir, acceptez ces trois points.",
    points: {
      loss: {
        title: "Aucun rendement garanti",
        text: "Quand les boutiques perdent de l'argent, votre part est aussi une perte",
      },
      spread: {
        title: "Répartir réduit le risque sans le supprimer",
        text: "Une boutique faible pèse moins parmi 24, mais plusieurs peuvent vivre un mois difficile ensemble",
      },
      time: {
        title: "Votre argent est bloqué un certain temps",
        text: "N'investissez que ce dont vous n'aurez pas besoin avant votre date de retrait",
      },
    },
  },
  faq: {
    title: "Les premières questions",
    items: [
      {
        question: "Faut-il connaître le e-commerce ?",
        answer:
          "Non. L'équipe de Chorka gère les boutiques. Vous choisissez un montant et suivez les rapports.",
      },
      {
        question: "Comment ma part est-elle calculée ?",
        answer:
          "Votre argent est divisé par le capital total. Avec 50 000 DZD sur un capital de 10 000 000 DZD, votre part est de 0,5 % du résultat.",
      },
      {
        question: "Combien prend Chorka ?",
        answer: `${PROFIT_FEE_PERCENT} % du bénéfice. Un mois de perte est sans frais.`,
      },
      {
        question: "Quand puis-je retirer mon argent ?",
        answer:
          "Après 6 mois au niveau Basique et après 3 mois au niveau Actif. Les investisseurs Premium ont des conditions plus souples.",
      },
    ],
  },
  cta: {
    title: "Parlez-nous avant d'investir",
    text: "Chaque nouvel investisseur a droit à une consultation gratuite de 30 minutes. Posez vos questions sur les boutiques, les risques et les conditions de retrait.",
  },
  footer: {
    demo: "Projet de démonstration. Chorka n'accepte pas encore d'argent réel",
  },
};
