import type { NavigationItem } from "@chorka/shell";
import {
  CalendarCheckIcon,
  ChartLineUpIcon,
  HandCoinsIcon,
  ListChecksIcon,
  ReceiptIcon,
  SquaresFourIcon,
  StorefrontIcon,
  UsersIcon,
} from "@phosphor-icons/react/ssr";

/** `soon` says what a page will do. Remove it when the page has its own route. */
export const NAVIGATION: (NavigationItem & { soon?: string })[] = [
  { href: "/", label: "Vue d’ensemble", icon: <SquaresFourIcon /> },
  {
    href: "/stores",
    label: "Boutiques",
    icon: <StorefrontIcon />,
    soon: "Ajouter, modifier et fermer une boutique.",
  },
  {
    href: "/deposits",
    label: "Dépôts",
    icon: <ReceiptIcon />,
    soon: "Vérifier chaque reçu, puis l’accepter ou le refuser avec une raison.",
  },
  {
    href: "/months",
    label: "Résultats mensuels",
    icon: <ChartLineUpIcon />,
    soon: "Saisir les chiffres des boutiques, vérifier les parts, puis publier le mois.",
  },
  {
    href: "/withdrawals",
    label: "Retraits",
    icon: <HandCoinsIcon />,
    soon: "Accepter ou refuser une demande, puis la marquer comme payée.",
  },
  {
    href: "/consultations",
    label: "Consultations",
    icon: <CalendarCheckIcon />,
    soon: "Ouvrir des créneaux et voir les réservations.",
  },
  {
    href: "/investors",
    label: "Investisseurs",
    icon: <UsersIcon />,
    soon: "Chercher un investisseur, voir son historique ou bloquer son compte.",
  },
  {
    href: "/activity",
    label: "Activité",
    icon: <ListChecksIcon />,
    soon: "Voir qui a fait quoi, et quand.",
  },
];
