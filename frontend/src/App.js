import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:8080/api/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');

  // 初回読み込み時にタスク一覧を取得
  useEffect(() => {
    fetchTodos();
  }, []);

  // タスク一覧取得
  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  // タスク追加
  const addTodo = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      await axios.post(API_URL, { title: newTitle });
      setNewTitle('');
      fetchTodos(); // 再取得
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  // タスク完了/未完了の切り替え
  const toggleTodo = async (id, completed) => {
    try {
      await axios.put(`${API_URL}/${id}`, { completed: !completed });
      fetchTodos(); // 再取得
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  // タスク削除
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTodos(); // 再取得
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>📝 Todo アプリケーション</h1>
        
        {/* タスク追加フォーム */}
        <form onSubmit={addTodo} className="add-form">
          <input
            type="text"
            placeholder="新しいタスクを入力..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="input"
          />
          <button type="submit" className="btn-add">追加</button>
        </form>

        {/* タスク一覧 */}
        <div className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-message">タスクがありません</p>
          ) : (
            todos.map((todo) => (
              <div key={todo.id} className="todo-item">
                <div className="todo-content">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id, todo.completed)}
                    className="checkbox"
                  />
                  <span className={todo.completed ? 'completed' : ''}>
                    {todo.title}
                  </span>
                </div>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="btn-delete"
                >
                  削除
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;