import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

const App = () => {
  return (
    <section className="grid place-items-center h-screen bg-amber-100 ">
      <div className="border w-full border-amber-900 rounded-md bg-white max-w-2xl p-5 ">
        <h1>Redux ToDo App</h1>
        <AddTask />
        <ListTask />
      </div>
    </section>
  );
};

export default App;
