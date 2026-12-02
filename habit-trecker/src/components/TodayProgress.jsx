function TodayProgress({ language, completed, total }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  return (
    <section className="today-progress">
      <div className="progress-header">
        <span className="progress-lable">
          {language === "ua" ? "ПРОГРЕС ЗА СЬОГОДНІ" : "TODAYS PROGRESS"}
        </span>
        <span className="progress-count">
          {completed} / {total}
        </span>
      </div>
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="progress-footer">
        <span>
          {language === "ua" ? "Виконано звичок" : "Habits completed"}
        </span>
        <span>{percentage}%</span>
      </div>
    </section>
  );
}
export default TodayProgress;
