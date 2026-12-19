import { useState } from "react";
import { PlusCircle } from "lucide-react";

const categories = {
  income: [
    "Salary",
    "Business",
    "Freelance",
    "Gift",
    "Investment",
    "Other",
  ],
  expense: [
    "Food",
    "Transport",
    "Housing",
    "Utilities",
    "Shopping",
    "Healthcare",
    "Education",
    "Entertainment",
    "Other",
  ],
};

function today() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const inputStyle =
  "w-full rounded-lg border border-slate-300 bg-white " +
  "px-3 py-2.5 text-slate-800";

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState("expense");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(today);
  const [error, setError] = useState("");

  function handleTypeChange(event) {
    const nextType = event.target.value;

    setType(nextType);
    setCategory(categories[nextType][0]);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (
      !description.trim() ||
      !Number.isFinite(numericAmount) ||
      numericAmount <= 0
    ) {
      setError("Enter a description and a valid amount.");
      return;
    }

    onAdd({
      type,
      description: description.trim(),
      amount: numericAmount,
      category,
      date,
    });

    setDescription("");
    setAmount("");
    setDate(today());
    setError("");
  }

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <PlusCircle className="text-teal-600" size={24} />
        <h2 className="text-xl font-bold">Add Transaction</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="type" className="mb-1 block font-medium">
            Transaction Type
          </label>
          <select
            id="type"
            value={type}
            onChange={handleTypeChange}
            className={inputStyle}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block font-medium">
            Description
          </label>
          <input
            id="description"
            type="text"
            placeholder="e.g. Lunch or Monthly salary"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className={inputStyle}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="amount" className="mb-1 block font-medium">
            Amount (₦)
          </label>
          <input
            id="amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter amount"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className={inputStyle}
            required
          />
        </div>

        <div>
          <label htmlFor="category" className="mb-1 block font-medium">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={inputStyle}
          >
            {categories[type].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date" className="mb-1 block font-medium">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className={inputStyle}
            required
          />
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-3 font-semibold text-white transition hover:bg-teal-700"
        >
          <PlusCircle size={20} />
          Add Transaction
        </button>
      </form>
    </section>
  );
}