import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function TodoList() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState('');

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const response = await API.get('/todos');
            setTodos(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const addTodo = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            await API.post('/todos', {
                title: title
            });

            setTitle('');
            fetchTodos();
        } catch (error) {
            console.log(error);
        }
    };

    const deleteTodo = async (id) => {
      try {
        await API.delete(`/todos/${id}`);
        fetchTodos();
      } catch (error) {
        console.log(error);
      }
    };

    const toggleTodo = async (todo) => {
      try {
        await API.put(`/todos/${todo.id}`, { completed: !todo.completed });
        fetchTodos();
      } catch (error) {
        console.log(error);
      }
    };

    return (
      <div style={{ padding: "20px" }}>
        <h1>Todo List</h1>

        <form onSubmit={addTodo}>
          <input
            type="text"
            placeholder="Enter Todo"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              padding: "8px",
              width: "250px",
              marginRight: "10px",
            }}
          />

          <button type="submit">Add Todo</button>
        </form>

        <hr />

        {todos.map((todo) => (
          <div
            key={todo.id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginTop: "10px",
            }}
          >
            <h3>{todo.title}</h3>

            <p>Status: {todo.completed ? "Completed" : "Pending"}</p>

            <Link to={`/todo?id=${todo.id}`}>View Details</Link>

            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ marginLeft: "10px" }}
            >
              {" "}
              Delete{" "}
            </button>

            <button
              onClick={() => toggleTodo(todo)}
              style={{ marginLeft: "10px" }}
            >
              {" "}
              {todo.completed ? "Mark Pending" : "Mark Complete"}{" "}
            </button>
            
          </div>
        ))}
      </div>
    );
}

export default TodoList;

