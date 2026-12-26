import {
  formatDzd,
  MINIMUM_INVESTMENT,
  PROFIT_FEE_PERCENT,
} from "@chorka/core";

const minimum = formatDzd(MINIMUM_INVESTMENT, "en-DZ");

export const en = {
  meta: {
    title: "Chorka: invest together in 24 online stores",
    description: `Invest from ${minimum} in a group of 24 online stores run by one team, and share the monthly result.`,
  },
  nav: {
    how: "How it works",
    reports: "Reports",
    simulator: "Estimate",
    levels: "Levels",
    questions: "Questions",
    menu: "Menu",
    close: "Close",
    language: "Language",
    openAccount: "Open an account",
  },
  sectors: {
    fashion: "Fashion",
    electronics: "Electronics",
    home: "Home and garden",
  },
  hero: {
    title: "One investment, spread across 24 online stores",
    text: `Chorka pools money from people across Algeria and runs the stores for them. You start from ${minimum} and take your part of each month's result, profit or loss.`,
    estimate: "Estimate your part",
    rug: {
      label:
        "Example year woven as a rug: 24 columns of stores and 12 rows of months, green for profit and red for loss",
      hint: "Each column is a store, each row is a month",
      profit: "Profit",
      loss: "Loss",
      flat: "Little change",
      store: "Store",
      losingMonths: "Losing months:",
      another: "Weave another year",
      example: "Example data, not real results",
    },
  },
  how: {
    title: "What happens to your money",
    steps: {
      invest: {
        title: "You invest",
        text: `Create an account and choose an amount, from ${minimum}`,
      },
      manage: {
        title: "Chorka runs the stores",
        text: "One team handles products, advertising, orders and delivery across every sector",
      },
      follow: {
        title: "You follow the numbers",
        text: "Regular reports show revenue, expenses and profit",
      },
      share: {
        title: "You share the result",
        text: "Your part matches your share of the total capital, in good months and bad ones",
      },
    },
  },
  report: {
    title: "See what each store earned and spent",
    text: "Reports go down to the single store, including the ones that lost money. Nothing is hidden inside an average.",
    caption: "Example report, amounts in DZD",
    store: "Store",
    revenue: "Revenue",
    expenses: "Expenses",
    result: "Result",
    total: "Total",
  },
  simulator: {
    title: "Estimate your part of one month",
    text: "Move both sliders. Try a losing month too.",
    amount: "You invest",
    monthlyResult: "The stores' result this month",
    yourPart: "Your part this month",
    onYourMoney: "Result on your money",
    fee: `Chorka's fee, ${PROFIT_FEE_PERCENT}% of profit`,
    level: "Your level",
    note: "This is a calculation, not a forecast. Returns are not guaranteed.",
  },
  levels: {
    title: "Your level follows the amount you invest",
    andMore: "and more",
    names: { Basic: "Basic", Active: "Active", Premium: "Premium" },
    benefits: {
      Basic: {
        reports: "Basic monthly report",
        withdrawal: "Withdraw after 6 months",
        extra: null,
      },
      Active: {
        reports: "Detailed monthly report",
        withdrawal: "Withdraw after 3 months",
        extra: "Notifications",
      },
      Premium: {
        reports: "Weekly reports",
        withdrawal: "More flexible withdrawal",
        extra: "Meetings with management",
      },
    },
  },
  risk: {
    title: "You can lose money",
    example:
      "In this example month, {lost} of 24 stores lost money. So did every investor",
    text: "Stores have bad months. Before you invest, be comfortable with these three points.",
    points: {
      loss: {
        title: "No guaranteed return",
        text: "When the stores lose money, your part is a loss too",
      },
      spread: {
        title: "Spreading lowers risk, it does not remove it",
        text: "One weak store weighs less among 24, but many can have a hard month together",
      },
      time: {
        title: "Your money is held for a time",
        text: "Invest only what you will not need before your withdrawal date",
      },
    },
  },
  faq: {
    title: "Questions people ask first",
    items: [
      {
        question: "Do I need to know e-commerce?",
        answer:
          "No. Chorka's team runs the stores. You choose an amount and follow the reports.",
      },
      {
        question: "How is my part calculated?",
        answer:
          "Your money is divided by the total capital. If you hold 50,000 DZD of a 10,000,000 DZD pool, your part is 0.5% of the result.",
      },
      {
        question: "What does Chorka charge?",
        answer: `${PROFIT_FEE_PERCENT}% of the profit. In a losing month there is no fee.`,
      },
      {
        question: "When can I withdraw?",
        answer:
          "After 6 months at the Basic level and after 3 months at the Active level. Premium investors have more flexible terms.",
      },
    ],
  },
  cta: {
    title: "Talk to us before you invest",
    text: "Every new investor can have a free 30-minute consultation first. Ask about the stores, the risks and the withdrawal terms.",
  },
  footer: { demo: "Demo project. Chorka does not accept real money yet" },
};

type Widen<T> = T extends string
  ? string
  : T extends null
    ? string | null
    : { [K in keyof T]: Widen<T[K]> };

/** English defines the shape, so a missing translation is a type error. */
export type Content = Widen<typeof en>;
