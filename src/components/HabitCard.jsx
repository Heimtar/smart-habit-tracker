import { subDays, format } from "date-fns";

function HabitCard({ habit, selectedDate, onToggle, onDelete }) {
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
    if (habit.history.length === 0) return 0;

    // Получаем строковые даты для "Сегодня" и "Вчера" в системном формате
    const todayStr = format(new Date(), "yyyy-MM-dd");
    const yesterdayStr = format(subDays(new Date(), 1), "yyyy-MM-dd");

    // Если привычка не отмечена ни сегодня, ни вчера — значит, серия прервалась (стрик 0)
    if (
      !habit.history.includes(todayStr) &&
      !habit.history.includes(yesterdayStr)
    ) {
      return 0;
    }

    // Сортируем историю от новых дат к старым, чтобы идти по порядку
    const sortedHistory = [...habit.history].sort(
      (a, b) => new Date(b) - new Date(a),
    );

    let streak = 0;
    // Начинаем проверку с самого свежего выполненного дня в истории
    let currentDateToCheck = new Date(sortedHistory[0]);

    // Бесконечный цикл, который мы прервем вручную, когда серия закончится
    while (true) {
      const dateStr = format(currentDateToCheck, "yyyy-MM-dd");

      // Если эта дата есть в истории выполнений — серия продолжается
      if (habit.history.includes(dateStr)) {
        streak++;
        // Шагаем на 1 день назад для следующей проверки
        currentDateToCheck = subDays(currentDateToCheck, 1);
      } else {
        // Как только даты нет в истории — серия прервалась, выходим из цикла
        break;
      }
    }

    return streak;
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
      {/* КНОПКА УДАЛЕНИЯ ПРИВЫЧКИ */}
      <button
        className="habit-delete-btn"
        onClick={(e) => {
          e.stopPropagation(); // Защита: предотвращает случайный клик по самой карточке
          onDelete(habit.id);
        }}
        title="Удалить привычку"
      >
        &times; {/* Текстовый крестик, который мы красиво стилизуем */}
      </button>
    </div>
  );
}

export default HabitCard;
