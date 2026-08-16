function HabitCard({ habit }) {
  // Маппинг пастельных стилей для разных уровней сложности
  const difficultyLabels = {
    easy: { text: "Легко (+10 XP)", className: "badge-easy" },
    medium: { text: "Средне (+20 XP)", className: "badge-medium" },
    hard: { text: "Сложно (+40 XP)", className: "badge-hard" },
  };

  const badge = difficultyLabels[habit.difficulty] || difficultyLabels.easy;

  return (
    <div className="habit-card">
      {/* Левая часть: Чекбокс для отметки выполнения */}
      <label className="habit-checkbox-container">
        <input
          type="checkbox"
          className="habit-checkbox"
          // Пока захардкодим проверку для наглядности скелета
          checked={habit.history.length > 0}
          onChange={() => {}}
        />
        <span className="habit-checkmark"></span>
      </label>

      {/* Центральная часть: Название и сложность */}
      <div className="habit-info">
        <h3 className="habit-title">{habit.title}</h3>
        <span className={`habit-badge ${badge.className}`}>{badge.text}</span>
      </div>

      {/* Правая часть: Счетчик дней подряд (Стрик) */}
      <div className="habit-streak">
        <span className="streak-icon">🔥</span>
        <span className="streak-count">3 дня</span>
      </div>
    </div>
  );
}

export default HabitCard;
