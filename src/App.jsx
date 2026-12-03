import { useState, useEffect } from "react";
import Header from "./components/Header";
import Welcome from "./components/Welcome";
import TodayProgress from "./components/TodayProgress";
import HabitList from "./components/HabitList";
import AddHabit from "./components/AddHabit";

function App() {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("habit-language") || "ua",
  );
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habit-list");
    if (savedHabits) {
      return JSON.parse(savedHabits);
    }
    return [
      {
        id: 1,
        nameUa: "Ранкова зарядка",
        nameEn: "Morning exercise",
        completed: false,
      },
      {
        id: 2,
        nameUa: "Випити 2л води",
        nameEn: "Drink 2L water",
        completed: false,
      },
      {
        id: 3,
        nameUa: "Читати 20 хвилин",
        nameEn: "Read for 20 minutes",
        completed: false,
      },
    ];
  });
  useEffect(() => {
    localStorage.setItem("habit-list", JSON.stringify(habits));
  }, [habits]);
  function toggleHabit(id) {
    setHabits((previousHabits) =>
      previousHabits.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit,
      ),
    );
  }
  function addHabit(name) {
    const newHabit = {
      id: Date.now(),
      nameUa: name,
      nameEn: name,
      completed: false,
    };
    setHabits((previousHabits) => [...previousHabits, newHabit]);
  }
  const completedHabits = habits.filter((habit) => habit.completed).length;
  return (
    <div className="app">
      <Header language={language} onLanguageChange={setLanguage} />
      <Welcome language={language} />
      <TodayProgress
        language={language}
        completed={completedHabits}
        total={habits.length}
      />
      <AddHabit onAdd={addHabit} language={language} />
      <HabitList habits={habits} onToggle={toggleHabit} language={language} />
    </div>
  );
}
export default App;
