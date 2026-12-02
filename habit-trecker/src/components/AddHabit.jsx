import { useState } from "react";
function AddHabit({ onAdd, language }) {
  const [habitName, setHabitName] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = habitName.trim();
    if (!trimmedName) return;
    onAdd(trimmedName);
    setHabitName("");
  }
  return (
    <form className="add-habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={habitName}
        onChange={(event) => setHabitName(event.target.value)}
        placeholder={
          language === "ua" ? "Напиши нову звичку.." : "Enter a new habit"
        }
      />
      <button type="submit">
        {language === "ua" ? "ДОДАТИ + " : "ADD + "}
      </button>
    </form>
  );
}
export default AddHabit;
