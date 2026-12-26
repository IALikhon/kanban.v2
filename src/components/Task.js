import { Trash2 } from "lucide-react";
import { useStore } from "../app/store";

const Task = ({ id, title }) => {
  const deleteTask = useStore((store) => store.deleteTask);
  const setDraggedTask = useStore((store) => store.setDraggedTask);

  return (
    <div
      className="bg-white text-black space-y-2 p-2 m-1 rounded-md flex justify-between cursor-grab"
      draggable
      onDragStart={() => setDraggedTask(id)}
    >
      <p> {title}</p>
      <button
        type="button"
        aria-label={`Delete ${title}`}
        onClick={() => deleteTask(id)}
      >
        <Trash2 color="red" size={16} />
      </button>
    </div>
  );
};

export default Task;
