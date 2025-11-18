import { useState, useMemo, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid'; // Recommended for unique IDs

// --- 1. Constants and Initial State ---
const CATEGORIES = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Other'];

// Initial dummy data for a better starting view
const initialExpenses = [
  { id: uuidv4(), description: 'Groceries', amount: 55.50, category: 'Food' },
  { id: uuidv4(), description: 'Bus Fare', amount: 3.20, category: 'Transport' },
  { id: uuidv4(), description: 'Netflix', amount: 15.49, category: 'Entertainment' },
];

// --- 2. Expense Tracker Component ---
const PersonalExpenseTracker = () => {
  // --- A. State Management (useState Hook) ---
  const [expenses, setExpenses] = useState(initialExpenses);
  const [filterCategory, setFilterCategory] = useState('All');
  const [newExpense, setNewExpense] = useState({
    description: '',
    amount: '',
    category: CATEGORIES[0],
  });

  // --- B. Expense Submission Logic (Add New Expenses) ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewExpense((prev) => ({
      ...prev,
      [name]: name === 'amount' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newExpense.description.trim() && newExpense.amount > 0 && newExpense.category) {
      const expenseToAdd = {
        ...newExpense,
        id: uuidv4(), // Add unique ID
        amount: Number(newExpense.amount), // Ensure amount is a number
      };

      setExpenses((prevExpenses) => [expenseToAdd, ...prevExpenses]); // Add to state
      // Reset form fields
      setNewExpense({
        description: '',
        amount: '',
        category: CATEGORIES[0],
      });
    } else {
      alert('Please fill in all fields correctly (amount must be greater than 0).');
    }
  };

  // --- C. Deletion Logic (Delete Individual Expenses) ---
  const deleteExpense = useCallback((id) => {
    setExpenses((prevExpenses) => prevExpenses.filter((expense) => expense.id !== id));
  }, []);

  // --- D. Filtering Logic (Filter Expenses by Category) ---
  const filteredExpenses = useMemo(() => {
    if (filterCategory === 'All') {
      return expenses;
    }
    return expenses.filter((expense) => expense.category === filterCategory);
  }, [expenses, filterCategory]);

  // --- E. Total Calculation (Calculate and show total expenses) ---
  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [expenses]);

  // --- F. Render Structure ---
  return (
    <div style={styles.container}>
      <h1>💸 Personal Expense Tracker</h1>
      <hr />

      {/* 1. ADD NEW EXPENSES */}
      <section style={styles.section}>
        <h2>➕ Add New Expense</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={newExpense.description}
            onChange={handleInputChange}
            style={styles.input}
            required
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={newExpense.amount}
            onChange={handleInputChange}
            min="0.01"
            step="0.01"
            style={styles.input}
            required
          />
          <select
            name="category"
            value={newExpense.category}
            onChange={handleInputChange}
            style={styles.select}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button type="submit" style={styles.button.primary}>Add Expense</button>
        </form>
      </section>

      {/* 2. TOTAL EXPENSES */}
      <section style={styles.section}>
        <h2>💰 Total Expenses</h2>
        <div style={styles.totalDisplay}>
          RM{totalExpenses.toFixed(2)}
        </div>
      </section>

      {/* 3. DISPLAY LIST & FILTER */}
      <section style={styles.section}>
        <h2>📋 Expense List</h2>
        
        {/* FILTER EXPENSES BY CATEGORY */}
        <div style={styles.filterBar}>
          <label>Filter by Category:</label>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={styles.select}
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* DISPLAY LIST OF ALL EXPENSES */}
        <ul style={styles.expenseList}>
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((expense) => (
              <li key={expense.id} style={styles.expenseItem}>
                <span style={styles.expenseDetail}>
                  <strong>{expense.description}</strong> ({expense.category})
                </span>
                <span style={styles.expenseAmount}>
                  RM{expense.amount.toFixed(2)}
                </span>
                {/* DELETE INDIVIDUAL EXPENSES */}
                <button
                  onClick={() => deleteExpense(expense.id)}
                  style={styles.button.delete}
                >
                  Delete
                </button>
              </li>
            ))
          ) : (
            <p style={{ textAlign: 'center' }}>No expenses found in this category.</p>
          )}
        </ul>
      </section>
    </div>
  );
};

// --- 3. Basic Styling (for JSX rendering) ---
const styles = {
  container: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
  },
  section: {
    marginBottom: '30px',
    padding: '15px',
    backgroundColor: '#fff',
    borderRadius: '6px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  form: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  input: {
    padding: '10px',
    flexGrow: 1,
    border: '1px solid #ccc',
    borderRadius: '4px',
    minWidth: '100px',
  },
  select: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  button: {
    primary: {
      padding: '10px 15px',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontWeight: 'bold',
    },
    delete: {
      padding: '5px 10px',
      backgroundColor: '#dc3545',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '0.8em',
      marginLeft: '10px',
    },
  },
  totalDisplay: {
    fontSize: '2em',
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#28a745',
    padding: '10px',
    border: '2px solid #28a745',
    borderRadius: '4px',
  },
  filterBar: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
    marginBottom: '15px',
    padding: '10px',
    backgroundColor: '#eee',
    borderRadius: '4px',
  },
  expenseList: {
    listStyle: 'none',
    padding: 0,
  },
  expenseItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: '1px solid #eee',
  },
  expenseDetail: {
    flexGrow: 1,
  },
  expenseAmount: {
    fontWeight: 'bold',
    color: '#333',
  }
};

export default PersonalExpenseTracker;
// NOTE: For a real application, you'd need to install the 'uuid' library: npm install uuid