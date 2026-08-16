import { useState, useEffect } from "react";
import UserProfile from "./components/UserProfile";
import HabitCard from "./components/HabitCard";
import AddHabitForm from "./components/AddHabitForm";
import { startOfWeek, addDays, format } from "date-fns";
import { ru } from "date-fns/locale"; // Для русских названий дней

function App() {
  const [profile] = useState({
    level: 1,
    currentXP: 35,
    nextLevelXP: 100,
    totalCompleted: 5,
  });

  // Инициализируем стейт через функцию (Lazy State Initialization)
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("smart-habits");
    // Если в хранилище что-то есть — парсим JSON, если пусто — возвращаем дефолтный массив
    return savedHabits
      ? JSON.parse(savedHabits)
      : [
          {
            id: "1",
            title: "Изучать Алгоритмы и структуры данных",
            difficulty: "hard",
            history: ["2026-08-16"],
          },
          {
            id: "2",
            title: "Утренняя зарядка 15 минут",
            difficulty: "easy",
            history: [],
          },
        ];
  });
  // Синхронизация стейта привычек с LocalStorage
  useEffect(() => {
    localStorage.setItem("smart-habits", JSON.stringify(habits));
  }, [habits]); // Хук будет срабатывать КАЖДЫЙ РАЗ, когда меняется массив habits

  // Функция добавления новой привычки, которую передадим в форму
  const handleAddHabit = ({ title, difficulty }) => {
    const newHabit = {
      id: crypto.randomUUID(), // Генератор уникальных ID
      title: title,
      difficulty: difficulty,
      createdAt: new Date().toISOString().split("T")[0], // Записываем сегодняшнюю дату в формате YYYY-MM-DD
      history: [], // Изначально история выполнений пустая
    };

    // Обновляем стейт через иммутабельное копирование (спред-оператор)
    setHabits((prevHabits) => [newHabit, ...prevHabits]);
  };
  const handleToggleHabit = (habitId) => {
    setHabits((prevHabits) =>
      prevHabits.map((habit) => {
        if (habit.id !== habitId) return habit;

        // Проверяем, отмечена ли уже привычка на ВЫБРАННУЮ в календаре дату
        const isCompletedToday = habit.history.includes(selectedDate);

        // Иммутабельно обновляем историю выполнений
        const updatedHistory = isCompletedToday
          ? habit.history.filter((date) => date !== selectedDate) // Удаляем дату (сняли галочку)
          : [...habit.history, selectedDate]; // Добавляем дату (поставили галочку)

        return {
          ...habit,
          history: updatedHistory,
        };
      }),
    );
  };

  // Переменная со стейтом для выбранного пользователем дня (по умолчанию — сегодня)
  const [selectedDate, setSelectedDate] = useState(
    format(new Date(), "yyyy-MM-dd"),
  );

  // Генерируем массив из 7 дней текущей недели
  const currentDays = Array.from({ length: 7 }).map((_, index) => {
    // Находим понедельник текущей недели
    const monday = startOfWeek(new Date(), { weekStartsOn: 1 }); // 1 означает Понедельник
    // Прибавляем индекс (0, 1, 2...), чтобы получить каждый день недели
    const dayDate = addDays(monday, index);

    return {
      dayName: format(dayDate, "EEEEEE", { locale: ru }), // Получим "Пн", "Вт", "Ср"...
      dayNumber: format(dayDate, "d"), // Получим "16", "17"...
      fullIsoStr: format(dayDate, "yyyy-MM-dd"), // Строка формата "2026-08-16" для базы
    };
  });

  return (
    <div className="app-container">
      <UserProfile profile={profile} />

      <main className="main-content">
        <h1 className="main-title">Смарт-трекер привычек</h1>
        <div className="week-calendar">
          {currentDays.map((day) => {
            const isSelected = day.fullIsoStr === selectedDate;
            return (
              <button
                key={day.fullIsoStr}
                className={`calendar-day-btn ${isSelected ? "active" : ""}`}
                onClick={() => setSelectedDate(day.fullIsoStr)}
              >
                <span className="day-name">{day.dayName}</span>
                <span className="day-number">{day.dayNumber}</span>
              </button>
            );
          })}
        </div>
        {/* Встраиваем форму и передаем ей функцию добавления */}
        <AddHabitForm onAdd={handleAddHabit} />

        {/*Передаем функцию клика и выбранную дату */}
        <div className="habits-list">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              selectedDate={selectedDate}
              onToggle={handleToggleHabit}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
