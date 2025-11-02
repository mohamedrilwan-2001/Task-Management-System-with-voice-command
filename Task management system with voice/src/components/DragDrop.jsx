// DragDrop.jsx (Drag & Drop Feature)
import React from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

function DragDrop({ tasks, setTasks }) {
  const moveTask = (dragIndex, hoverIndex) => {
    const updatedTasks = [...tasks];
    const [movedTask] = updatedTasks.splice(dragIndex, 1);
    updatedTasks.splice(hoverIndex, 0, movedTask);
    setTasks(updatedTasks);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      {tasks.map((task, index) => (
        <DraggableTask key={task.title} task={task} index={index} moveTask={moveTask} />
      ))}
    </DndProvider>
  );
}

function DraggableTask({ task, index, moveTask }) {
  const ref = React.useRef(null);
  const [, drop] = useDrop({
    accept: "TASK",
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveTask(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: "TASK",
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <div ref={ref} className={`p-2 border ${isDragging ? "opacity-50" : ""}`}>{task.title}</div>
  );
}

export default DragDrop;