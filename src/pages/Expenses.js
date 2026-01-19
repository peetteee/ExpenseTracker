import { useState } from "react";
import Form from "../parts/Form";
import List from "../parts/List";
import Total from "../parts/Total";

function Expenses() {
    const [expenses, setExpenses] = useState([]);

    const addExpense = (expense) => {
        setExpenses([...expenses, { ...expense, id: Date.now() }]);
    };

    const deleteExpense = (id) => {
        setExpenses(expenses.filter(e => e.id !== id));
    };

    return (
        <div className="container mt-4">
            <h1>Expenses</h1>
            <Form onAdd={addExpense} />
            <List items={expenses} onDelete={deleteExpense} />
            <Total items={expenses} />
        </div>
    );
}

export default Expenses;
