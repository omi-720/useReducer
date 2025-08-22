import React, { useReducer, useState } from "react";

// Reducer function
function todoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
}

// Input Component
function TodoInput({ input, setInput, onAdd }) {
  return (
    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a todo"
        style={{
          flex: 1,
          padding: "10px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={onAdd}
        style={{
          padding: "10px 15px",
          fontSize: "16px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Add
      </button>
    </div>
  );
}

// Todo Item Component
function TodoItem({ todo, dispatch }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        listStyle: "none",
        padding: "10px",
        marginBottom: "10px",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
      }}
    >
      <span
        onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
        style={{
          cursor: "pointer",
          flex: 1,
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "gray" : "black",
          fontSize: "16px",
        }}
      >
        {todo.text}
      </span>
      <button
        onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
        style={{
          padding: "6px 12px",
          fontSize: "14px",
          backgroundColor: "#ff4d4d",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginLeft: "10px",
        }}
      >
        Delete
      </button>
    </li>
  );
}

// Todo List Component
function TodoList({ todos, dispatch }) {
  return (
    <ul style={{ padding: 0, margin: 0 }}>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
      ))}
    </ul>
  );
}

// Main App
export default function TodoApp() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: input });
    setInput("");
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "500px",
        margin: "40px auto",
        border: "1px solid #ddd",
        borderRadius: "12px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333" }}>✅ Todo List</h1>
      <TodoInput input={input} setInput={setInput} onAdd={handleAdd} />
      <TodoList todos={todos} dispatch={dispatch} />
    </div>
  );
}
