import { Wallet } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-teal-500 p-3">
            <Wallet size={30} />
          </div>

          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Expense Tracker
            </h1>

            <p className="mt-1 text-sm text-slate-300">
              Track your income, expenses and balance.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}