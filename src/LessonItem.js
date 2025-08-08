import React from "react";

function LessonItem({ lesson, onDelete, onPass }) {
  return (
    <div style={{ backgroundColor: lesson.passed ? "lightgreen" : "white", padding: "10px", margin: "10px 0" }}>
      <h2>{lesson.name}</h2>
      <button onClick={() => onDelete(lesson.id)}>حذف</button>
      <button onClick={() => onPass(lesson.id)}>پاس کردن</button>
    </div>
  );
}

export default LessonItem;
