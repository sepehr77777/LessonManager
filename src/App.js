import React, { useState } from "react";
import LessonItem from "./LessonItem";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [lessons, setLessons] = useState([]);

  // اضافه کردن درس جدید
  const addLesson = () => {
    if (!inputValue.trim()) {
      alert("لطفا یک مقدار وارد کنید");
      return;
    }
    setLessons([
      ...lessons,
      { id: Date.now(), name: inputValue, passed: false }
    ]);
    setInputValue("");
  };

  // حذف درس
  const deleteLesson = (id) => {
    setLessons(lessons.filter(lesson => lesson.id !== id));
  };

  // پاس کردن درس (سبز کردن دیو)
 const passLesson = (id) => {
  setLessons(
    lessons.map(lesson =>
      lesson.id === id ? { ...lesson, passed: !lesson.passed } : lesson
    )
  );
};


  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <input
        type="text"
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        placeholder="نام درس را وارد کنید"
      />
      <button onClick={addLesson}>اضافه کن</button>

      {lessons.map(lesson => (
        <LessonItem
          key={lesson.id}
          lesson={lesson}
          onDelete={deleteLesson}
          onPass={passLesson}
        />
      ))}
    </div>
  );
}

export default App;
