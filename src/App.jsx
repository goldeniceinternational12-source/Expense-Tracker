import { useState } from "react";

import Header from "./components/Header";
import BalanceCards from "./components/BalanceCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import CategoryFilter from "./components/CategoryFilter";

import useTransactions from "./hooks/useTransactions";

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpenses,
    balance,
    storageError,
  } = useTransactions();

  const filteredTransactions =
    selectedCategory === "All"
      ? transactions
      : transactions.filter(
          (item) => item.category === selectedCategory
        );

  function handleDelete(id) {
    deleteTransaction(id);
    setSelectedCategory("All");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <BalanceCards
          balance={balance}
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
        />

        {storageError && (
          <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-700">
            {storageError}
          </p>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-[360px_1fr]">
          <TransactionForm
            onAdd={(transaction) => {
              addTransaction(transaction);
              setSelectedCategory("All");
            }}
          />

          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">
                  Transaction History
                </h2>

                <p className="text-sm text-slate-500">
                  {filteredTransactions.length} transaction(s)
                </p>
              </div>

              <CategoryFilter
                transactions={transactions}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>

            <TransactionList
              transactions={filteredTransactions}
              onDelete={handleDelete}
            />
          </section>
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-slate-500">
        Expense Tracker · Built with React & JavaScript
      </footer>
    </div>
  );
}