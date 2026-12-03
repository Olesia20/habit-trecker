function HabitItem({ habit, onToggle, language }) {
  return (
    <label className="habit-item">
      <input
        type="checkbox"
        checked={habit.completed}
        onChange={() => onToggle(habit.id)}
      />
      <span>{language === "ua" ? habit.nameUa : habit.nameEn}</span>
    </label>
  );
}
export default HabitItem;
