import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { filterTasks } from "../redux/actions";

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "not") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div className="flex justify-around">
        <button
          className="bg-blue-500 text-amber-50 mt-2 p-2 font-semibold rounded-4xl cursor-pointer hover:bg-blue-700 transition-colors duration-300"
          onClick={() => dispatch(filterTasks("all"))}
        >
          All
        </button>
        <button
          className="bg-blue-500 text-amber-50 mt-2 p-2 font-semibold rounded-4xl cursor-pointer hover:bg-blue-700 transition-colors duration-300"
          onClick={() => dispatch(filterTasks("done"))}
        >
          Done
        </button>
        <button
          className="bg-blue-500 text-amber-50 mt-2 p-2 font-semibold rounded-4xl cursor-pointer hover:bg-blue-700 transition-colors duration-300"
          onClick={() => dispatch(filterTasks("not"))}
        >
          Not Done
        </button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
