import { useState, useEffect } from "react";
import "./App.css"

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";


function App() {
  const [expenses, setExpenses] = useState([]);
  const [id, setId] = useState(null)
  const [item, setItem] = useState("")
  const [amount, setAmount] = useState("")
  const [error, setError] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [editItem, setEditItem] = useState("")
  const [editAmount, setEditAmount] = useState("")

  function startEdit(expense) {
    setEditingId(expense.id)
    setEditItem(expense.item)
    setEditAmount(expense.amount)
  }

  const loadExpenses = () => {
    fetch(`${API}/expenses`)
      .then((res) => res.json())
      .then((data) => setExpenses(data));
  };

  const addExpense = () => {
    fetch(`${API}/expenses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ item: item, amount: Number(amount) }),
    }).then((res) => {
      if (!res.ok) {
        setError("Could not add. Enter an item and an amount above 0.")
        return;
      }
      setError("")
      setItem("");
      setAmount("");
      loadExpenses();
    });
  };

  const deleteExpense = () => {
    fetch (`${API}/expenses/${id}`, {
      method : "DELETE",
    }).then((res) => {
      if (!res.ok) {
        setError("Invalid")
        return;        
      }

      setError("")
      setId()
      loadExpenses()
    })
  }

  const updateExpense = () => {
      fetch(`${API}/expenses/${editingId}?item=${encodeURIComponent(editItem)}&amount=${editAmount}`, {
      method : "PATCH",
    }).then((res) => {
      if(!res.ok) {
        setError("Invalid")
        return;
      }

      setError("")
      setEditingId(null)
      setEditAmount("")
      setEditItem("")
      loadExpenses();
    })
  }


  useEffect(() => {
    loadExpenses();
  }, []);

  return <div className="body">
    <h1>Expense Tracker</h1>
    <table className="table">
      <thead>
      <tr className="tr">
        <th className="tr">ID</th>
        <th className="tr">Item Name</th>
        <th className="tr amount">Amount</th>
        <th className="tr">Delete?</th>
        <th className="tr"></th>
      </tr>
      </thead>
      <tbody>
        {
          expenses.map((expense) => (
            <tr className="tr" key={expense.id}>
              <td className="tr">{expense.id}</td>
              <td className="tr">{expense.item}</td>
              <td className="tr amount">{expense.amount}</td>
              <td className="tr"><input type="radio" name = "ID"  onChange={() => setId(expense.id)}></input></td>
              <td className="btn small"><button onClick={e => startEdit(expense)}>Edit</button></td>
            </tr>
          ))
        }
      </tbody>
    </table>
    <br></br>
    <div className="form-row"> 
    <h2>Add an Expense</h2>
    <input type="text" value={item} onChange={e => setItem(e.target.value)} placeholder="Item"/>
    <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount"/>
    <button className="btn" onClick={addExpense}>Add Button</button>
    </div>
    
    {editingId ? <div className="panel">
        <p>Editing id: {editingId}</p>
        <br></br>
        <input type="text" value={editItem} onChange={e => setEditItem(e.target.value)} placeholder="Item Name" />
        <input type="text" value={editAmount} onChange={e => setEditAmount(e.target.value)} placeholder="Amount" />
        <button className="btn" onClick={updateExpense}>Edit expense with id: {editingId}</button>
    </div> : null}
    
    <br></br>
    <div className="panel p">
    <p className="hint">Id selected to be deleted {id}</p>
    <button className="btn danger" onClick={deleteExpense}>Delete Selected Expense</button>
    </div>
    {error && <p className="error">{error}</p>}
  </div>;
}

export default App;