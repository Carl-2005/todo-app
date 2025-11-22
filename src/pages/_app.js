import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("todo");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput("");
  };

  const updateTask = (id, newText) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, text: newText } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleDone = (id) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const filtered = tasks.filter(t => {
    const matchesTab = tab === "todo" ? !t.done : t.done;
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Simple To-Do App</h1>

      <div className="flex gap-2">
        <input
          className="border p-1 flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task"
        />
        <button className="border px-2" onClick={addTask}>Add</button>
      </div>

      <input
        className="border p-1 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search"
      />

      <div className="flex gap-2">
        <button className="border px-2" onClick={() => setTab("todo")}>To Do</button>
        <button className="border px-2" onClick={() => setTab("completed")}>Completed</button>
      </div>

      <ul className="space-y-2">
        {filtered.map(t => (
          <li key={t.id} className="border p-2 flex justify-between items-center">
            <div>
              <input type="checkbox" checked={t.done} onChange={() => toggleDone(t.id)} />
            </div>
            <input
              className="flex-1 mx-2 border p-1"
              value={t.text}
              onChange={(e) => updateTask(t.id, e.target.value)}
            />
            <button className="border px-2" onClick={() => deleteTask(t.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}