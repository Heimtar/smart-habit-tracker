import { useState } from "react";

function AddHabitForm({ onAdd }) {
  // Управляемые стейты для полей формы
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("easy");
  const [error, setError] = useState("");

  // Обработчик отправки формы
  const handleSubmit = (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы браузером

    // Валидация: проверяем на пустую строку (с обрезкой пробелов)
    if (!title.trim()) {
      setError("Название привычки не может быть пустым");
      return;
    }

    // Если всё хорошо, передаем данные наверх в App.jsx
    onAdd({ title, difficulty });

    // Очищаем форму для следующего ввода
    setTitle("");
    setDifficulty("easy");
    setError("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="form-row">
        {/* Поле ввода названия */}
        <div className="input-group">
          <input
            type="text"
            className={`form-input ${error ? "input-error" : ""}`}
            placeholder="Новая привычка (например: Пить воду...)"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError(""); // Сбрасываем ошибку при начале ввода
            }}
          />
        </div>

        {/* Выпадающий список сложности */}
        <div className="select-group">
          <select
            className="form-select"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="easy">Легко (+10 XP)</option>
            <option value="medium">Средне (+20 XP)</option>
            <option value="hard">Сложно (+40 XP)</option>
          </select>
        </div>

        {/* Кнопка отправки */}
        <button type="submit" className="form-submit-btn">
          Добавить
        </button>
      </div>

      {/* Вывод ошибки валидации */}
      {error && <p className="form-error-text">{error}</p>}
    </form>
  );
}

export default AddHabitForm;
