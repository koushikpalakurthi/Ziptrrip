import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import API from '../services/api';

function TodoDetail() {
    const [searchParams] = useSearchParams();
    const [todo, setTodo] = useState(null);

    const id = searchParams.get('id');

    useEffect(() => {
        fetchTodo();
    }, []);

    const fetchTodo = async () => {
        try {
            const response = await API.get(`/todos/${id}`);
            setTodo(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    if (!todo) {
        return <h2>Loading...</h2>;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Todo Details</h1>

            <div
                style={{
                    border: '1px solid black',
                    padding: '20px',
                    width: '400px'
                }}
            >
                <h2>{todo.title}</h2>

                <p>
                    <strong>ID:</strong> {todo.id}
                </p>

                <p>
                    <strong>Status:</strong>{' '}
                    {todo.completed
                        ? 'Completed'
                        : 'Pending'}
                </p>
            </div>

            <br />

            <Link to="/">
                Back to Todos
            </Link>
        </div>
    );
}

export default TodoDetail;

