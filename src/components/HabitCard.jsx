function HabitCard({ habit, selectedDate, onToggle }) {
  const difficultyLabels = {
    easy: { text: "Легко (+10 XP)", className: "badge-easy" },
    medium: { text: "Средне (+20 XP)", className: "badge-medium" },
    hard: { text: "Сложно (+40 XP)", className: "badge-hard" },
  };

  const badge = difficultyLabels[habit.difficulty] || difficultyLabels.easy;

  // 1. Динамическая проверка: выполнена ли привычка в ВЫБРАННЫЙ на календаре день
  const isCompletedOnSelectedDate = habit.history.includes(selectedDate);

  // 2. Считаем честный стрик (серию) выполненных дней подряд
  const calculateStreak = () => {
    let streak = 0;
    // Сортируем историю дат от самых свежих к старым
    const sortedHistory = [...habit.history].sort(
      (a, b) => new Date(b) - new Date(a),
    );

    // Для полноценного расчета нам понадобятся функции дат,
    // но пока выведем просто общее количество успешных дней как базовый стрик
    return habit.history.length;
  };

  const currentStreak = calculateStreak();

  return (
    <div
      className={`habit-card ${isCompletedOnSelectedDate ? "completed" : ""}`}
    >
      {/* Чекбокс теперь слушает реальное состояние и клик */}
      <label className="habit-checkbox-container">
        <input
          type="checkbox"
          className="habit-checkbox"
          checked={isCompletedOnSelectedDate}
          onChange={() => onToggle(habit.id)}
        />
        <span className="habit-checkmark"></span>
      </label>

      <div className="habit-info">
        {/* Добавим зачеркивание текста, если привычка выполнена */}
        <h3
          className={`habit-title ${isCompletedOnSelectedDate ? "text-crossed" : ""}`}
        >
          {habit.title}
        </h3>
        <span className={`habit-badge ${badge.className}`}>{badge.text}</span>
      </div>

      {/* Отрендерим стрик только если он больше 0 */}
      {currentStreak > 0 && (
        <div className="habit-streak">
          <span className="streak-icon">🔥</span>
          <span className="streak-count">{currentStreak} дн.</span>
        </div>
      )}
    </div>
  );
}

export default HabitCard;
