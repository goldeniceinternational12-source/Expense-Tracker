import { useState, useEffect } from "react";

const STORAGE_KEY = "expense-tracker-transactions";

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Unable to load transactions:", error);
    return [];
  }
}

export default function useTransactions() {
  const [transactions, setTransactions] =
    useState(loadTransactions);

  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
      );

      setStorageError("");
    } catch (error) {
      console.error("Unable to save transactions:", error);
      setStorageError(
        "Your browser could not save your transactions."
      );
    }
  }, [transactions]);

  function addTransaction(transaction) {
    const amount = Number(transaction.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return;
    }

    const newTransaction = {
      ...transaction,
      amount,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    setTransactions((previous) => [
      newTransaction,
      ...previous,
    ]);
  }

  function deleteTransaction(id) {
    setTransactions((previous) =>
      previous.filter((item) => item.id !== id)
    );
  }

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpenses;

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpenses,
    balance,
    storageError,
  };
}