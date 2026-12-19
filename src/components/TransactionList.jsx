import { ReceiptText } from "lucide-react";
import TransactionItem from "./TransactionItem";

export default function TransactionList({
  transactions = [],
  onDelete,
}) {
  return (
    <div className="space-y-3">
      {transactions.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 py-12 text-center">
          <ReceiptText size={42} className="text-slate-400" />

          <h3 className="mt-3 font-semibold">
            No transactions found
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Add a transaction or change your filter.
          </p>
        </div>
      ) : (
        transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}