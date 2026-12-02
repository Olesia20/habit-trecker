import HabitItem from "./HabitItem";

function HabitList({ habits, onToggle, language }) {
  return (
    <section className="habits-section">
      <div className="habits-heading">
        <span className="habits-lable">
          {language === "ua" ? "МОЇ ЗВИЧКИ" : "MY HABITS"}
        </span>
      </div>
      <div className="habits-list">
        {habits.map((habit) => (
          <HabitItem
            key={habit.id}
            habit={habit}
            onToggle={onToggle}
            language={language}
          />
        ))}
      </div>
    </section>
  );
}
export default HabitList;
