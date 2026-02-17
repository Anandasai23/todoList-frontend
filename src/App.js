import { useEffect, useState } from "react";

function App() {

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("PENDING");
  const [editingId, setEditingId] = useState(null);

  const fetchTodos = () => {
    fetch("http://localhost:8080/api/todos")
      .then(res => res.json())
      .then(data => setTodos(data));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = () => {

    const newTodo = {
      title,
      description,
      status
    };

    fetch("http://localhost:8080/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo)
    }).then(() => {
      setTitle("");
      setDescription("");
      setStatus("PENDING");
      fetchTodos();
    });
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setTitle(todo.title);
    setDescription(todo.description);
    setStatus(todo.status);
  };

  const updateTodo = () => {

    const updatedTodo = {
      title,
      description,
      status
    };

    fetch(`http://localhost:8080/api/todos/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTodo)
    }).then(() => {
      setEditingId(null);
      setTitle("");
      setDescription("");
      setStatus("PENDING");
      fetchTodos();
    });
  };

  const deleteTodo = (id) => {
    fetch(`http://localhost:8080/api/todos/${id}`, {
      method: "DELETE"
    }).then(() => fetchTodos());
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo List Application 🚀</h1>

      <h3>{editingId ? "Edit Todo" : "Add Todo"}</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br /><br />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="PENDING">PENDING</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      <br /><br />

      {editingId ? (
        <button onClick={updateTodo}>Update</button>
      ) : (
        <button onClick={addTodo}>Add</button>
      )}

      <hr />

      <h3>Todo List</h3>

      {todos.map(todo => (
        <div key={todo.id} style={{
          border: "1px solid gray",
          margin: "10px",
          padding: "10px",
          backgroundColor:
            todo.status === "COMPLETED" ? "#d4edda" : "#f8d7da"
        }}>
          <p><b>ID:</b> {todo.id}</p>
          <p><b>Title:</b> {todo.title}</p>
          <p><b>Description:</b> {todo.description}</p>
          <p><b>Status:</b> {todo.status}</p>
          <p><b>Created:</b> {todo.createdDate}</p>

          <button onClick={() => startEdit(todo)}>Edit</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
