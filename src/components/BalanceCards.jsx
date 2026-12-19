import {
  Wallet,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import { formatCurrency } from "../utils/formatCurrency";

export default function BalanceCards({
  balance = 0,
  totalIncome = 0,
  totalExpenses = 0,
}) {
  const cards = [
    {
      title: "Current Balance",
      amount: balance,
      icon: Wallet,
      style: "bg-slate-900 text-white",
      iconStyle: "bg-slate-700 text-white",
    },
    {
      title: "Total Income",
      amount: totalIncome,
      icon: TrendingUp,
      style: "bg-white text-emerald-700",
      iconStyle: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Total Expenses",
      amount: totalExpenses,
      icon: TrendingDown,
      style: "bg-white text-red-600",
      iconStyle: "bg-red-100 text-red-600",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`rounded-2xl p-5 shadow-sm ${card.style}`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">
                {card.title}
              </p>

              <div
                className={`rounded-xl p-2 ${card.iconStyle}`}
              >
                <Icon size={22} />
              </div>
            </div>

            <h2 className="mt-4 break-words text-2xl font-bold">
              {formatCurrency(card.amount)}
            </h2>
          </div>
        );
      })}
    </section>
  );
}