import {
  ArrowDownLeft,
  ArrowUpRight,
  Trash2,
} from "lucide-react";

import { formatCurrency } from "../utils/formatCurrency";

export default function TransactionItem({
  transaction,
  onDelete,
}) {
  const isIncome = transaction.type === "income";

  function handleDelete() {
    const confirmed = window.confirm(
      `Delete "${transaction.description}"?`
    );

    if (confirmed) {
      onDelete(transaction.id);
    }
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 p-4">

      {/* Transaction Icon */}
      <div
        className={`shrink-0 rounded-xl p-3 ${
          isIncome
            ? "bg-emerald-100 text-emerald-700"
            : "bg-red-100 text-red-600"
        }`}
      >
        {isIncome ? (
          <ArrowDownLeft size={20} />
        ) : (
          <ArrowUpRight size={20} />
        )}
      </div>

      {/* Transaction Details */}
      <div className="min-w-0 flex-1">
        <h3 className="break-words font-semibold">
          {transaction.description}
        </h3>

        <p className="text-sm text-slate-500">
          {transaction.category} · {transaction.date}
        </p>

        <span className="text-xs text-slate-500">
          {isIncome ? "Income" : "Expense"}
        </span>
      </div>

      {/* Transaction Amount */}
      <div className="text-right">
        <p
          className={`font-bold ${
            isIncome
              ? "text-emerald-600"
              : "text-red-600"
          }`}
        >
          {isIncome ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>
      </div>

      {/* Delete Button */}
      <button
        type="button"
        onClick={handleDelete}
        aria-label={`Delete ${transaction.description}`}
        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 size={18} />
      </button>

    </div>
  );
}