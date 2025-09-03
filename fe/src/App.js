import { useEffect, useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:4000/transactions");
        const data = await res.json();
        setTransactions(data);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      }
      setLoading(false);
    };
    fetchTransactions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || isNaN(amount) || !description.trim()) {
      alert("Please enter a valid amount and description");
      return;
    }
    if (parseFloat(amount) <= 0) {
      alert("Amount must be a positive number");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:4000/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseFloat(amount),
          description: description.trim(),
        }),
      });

      const newTransaction = await res.json();
      setTransactions((prev) => [...prev, newTransaction]);
      setAmount("");
      setDescription("");
    } catch (error) {
      console.error("Error saving transaction:", error);
    }
    setLoading(false);
  };

  return (
    <>
      {loading && <div>Loading...</div>}
      <div className="App">
        <form onSubmit={handleSubmit}>
          <label>Amount: </label>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            data-testid="amount-input"
          />
          <label>Description: </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            data-testid="description-input"
          />
          <button type="submit" data-testid="submit-button">
            Submit
          </button>
        </form>
      </div>

      <div>
        <h3>List of transactions</h3>
        <ul data-testid="transactions-list">
          {transactions.length === 0 && <p>No transactions yet</p>}
          {transactions.map((t) => (
            <li key={t.id}>
              ${t.amount} - {t.description}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
