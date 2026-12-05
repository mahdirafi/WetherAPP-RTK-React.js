import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  fetchTodos,
  removeTodo,
  toggleTodo,
} from "../Redux/features/todoList/todoSlice";

const TodoApp = () => {
  const { todos, loading, error } = useSelector((state) => state?.todos || []);
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);
  console.log(todos);

  const handleTodo = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center text-5xl font-bold min-h-screen text-gray-900 ">
        Loading...
      </div>
    );
  }
  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="flex justify-center items-center p-8">
      <div className="bg-gray-200 p-12 rounded shadow-2xl">
        <h2 className="text-2xl font-bold text-gray-900">Todo List App</h2>
        <div className="space-y-2 my-3">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a Todo"
            className="border border-green-400 p-1 rounded focus:outline-green-600 text-gray-950 placeholder:text-gray-800"
          />
          <button
            onClick={handleTodo}
            className="ml-2 bg-green-500 py-1 px-2 rounded text-white hover:bg-green-800 cursor-pointer"
          >
            Add
          </button>
        </div>

        <div>
          <ul className="w-full max-w-md">
            {todos.length > 0 ? (
              todos.map((todo) => (
                <li
                  key={todo.id}
                  className="flex items-center justify-start px-2 py-2 text-xl font-semibold text-gray-800 gap-4"
                >
                  <span
                    onClick={() => dispatch(toggleTodo(todo.id))}
                    className={`cursor-pointer ${todo.completed ? "line-through text-gray-400" : " "}`}
                  >
                    {todo.title || todo.text}
                  </span>
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="text-red-500 cursor-pointer hover:text-red-700"
                  >
                    Remove
                  </button>
                </li>
              ))
            ) : (
              <li className="text-xl text-gray-700 font-semibold text-center">
                No todo Found here!
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
