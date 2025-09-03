const express = require("express");
const cors = require("cors");

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

let transactions = [];

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/transactions", (req, res) => {
  res.status(200).json(transactions);
});

app.post("/transactions", (req, res) => {
  const { amount, description } = req.body;

  if (!amount || !description || isNaN(amount) || amount <= 0) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const transaction = {
    id: transactions.length + 1,
    amount,
    description,
  };

  transactions.push(transaction);
  res.status(201).json(transaction);
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
}

module.exports = app;
