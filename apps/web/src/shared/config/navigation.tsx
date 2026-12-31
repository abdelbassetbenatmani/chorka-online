import type { NavigationItem } from "@chorka/shell";
import {
  ChartLineUpIcon,
  ChatsCircleIcon,
  ClockCounterClockwiseIcon,
  HandCoinsIcon,
  SquaresFourIcon,
  StorefrontIcon,
  WalletIcon,
} from "@phosphor-icons/react/ssr";

/** `soon` says what a page will do. Remove it when the page has its own route. */
export const NAVIGATION: (NavigationItem & { soon?: string })[] = [
  { href: "/", label: "Tableau de bord", icon: <SquaresFourIcon /> },
  {
    href: "/stores",
    label: "Boutiques",
    icon: <StorefrontIcon />,
    soon: "Vous verrez ici les boutiques où travaille votre argent, et leur dernier résultat.",
  },
  {
    href: "/invest",
    label: "Investir",
    icon: <WalletIcon />,
    soon: "Vous pourrez choisir un montant, envoyer votre reçu et suivre sa validation.",
  },
  {
    href: "/results",
    label: "Résultats",
    icon: <ChartLineUpIcon />,
    soon: "Vous verrez ici votre part de chaque mois, en profit ou en perte.",
  },
  {
    href: "/withdraw",
    label: "Retirer",
    icon: <HandCoinsIcon />,
    soon: "Vous verrez à partir de quelle date retirer votre argent, et vos demandes.",
  },
  {
    href: "/consultation",
    label: "Consultation",
    icon: <ChatsCircleIcon />,
    soon: "Vous pourrez réserver un appel gratuit de 30 minutes avec notre équipe.",
  },
  {
    href: "/history",
    label: "Historique",
    icon: <ClockCounterClockwiseIcon />,
    soon: "Vous trouverez ici vos dépôts, vos résultats et vos retraits.",
  },
];
