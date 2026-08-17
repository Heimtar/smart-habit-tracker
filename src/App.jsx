import { useState, useEffect } from "react";
import UserProfile from "./components/UserProfile";
import HabitCard from "./components/HabitCard";
import AddHabitForm from "./components/AddHabitForm";
import { startOfWeek, addDays, format } from "date-fns";
import { ru } from "date-fns/locale"; // Для русских названий дней
import confetti from "canvas-confetti";

function App() {
  // Инициализируем профиль из localStorage, либо даем дефолтные значения
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem("smart-profile");
    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          level: 1,
          currentXP: 0,
          nextLevelXP: 100,
          totalCompleted: 0,
        };
  });
  // Стейт для управления модальным окном Level Up
  const [levelUpModal, setLevelUpModal] = useState({
    isOpen: false,
    newLevel: 1,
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
  // Синхронизация профиля с LocalStorage
  useEffect(() => {
    localStorage.setItem("smart-profile", JSON.stringify(profile));
  }, [profile]); // Срабатывает каждый раз, когда меняется объект profile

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
    // Сначала находим привычку, по которой кликнули, чтобы узнать её сложность
    const targetHabit = habits.find((h) => h.id === habitId);
    if (!targetHabit) return;

    // Определяем, сколько XP дает эта привычка
    const xpValues = { easy: 10, medium: 20, hard: 40 };
    const xpReward = xpValues[targetHabit.difficulty] || 10;

    // Проверяем, была ли она уже выполнена на выбранную дату
    const isCompletedOnDate = targetHabit.history.includes(selectedDate);

    // 1. ОБНОВЛЯЕМ ПРОФИЛЬ (ГЕЙМИФИКАЦИЯ)
    setProfile((prevProfile) => {
      // Если привычка была выполнена — мы её отменяем (вычитаем XP), иначе — добавляем XP
      const xpChange = isCompletedOnDate ? -xpReward : xpReward;
      const completedChange = isCompletedOnDate ? -1 : 1;

      let newXP = prevProfile.currentXP + xpChange;
      let newLevel = prevProfile.level;
      let newNextLevelXP = prevProfile.nextLevelXP;

      // ЛОГИКА LEVEL UP (Повышение уровня)
      if (newXP >= newNextLevelXP) {
        newXP = newXP - newNextLevelXP; // Переносим остаток опыта на следующий уровень
        newLevel += 1;
        newNextLevelXP = newLevel * 100; // Формула прогрессии сложности
        // Включаем модальное окно и передаем туда свежий уровень
        setLevelUpModal({ isOpen: true, newLevel: newLevel });
        // Запускаем конфетти
        confetti({
          particleCount: 120, // Оптимальное количество для кругового взрыва
          spread: 360, // Полный круг в 360 градусов (радиальный разлет)
          startVelocity: 45, // Мощность толчка, чтобы частицы летели дальше в стороны
          ticks: 150, // Время жизни частиц на экране
          origin: { x: 0.5, y: 0.5 }, // Четко по центру экрана (X: 50%, Y: 50%)
          colors: ["#4f46e5", "#a78bfa", "#34d399", "#fbbf24"], // Фирменные цвета
        });
      }
      // ЛОГИКА LEVEL DOWN (Защита от ухода опыта в минус при снятии галочки)
      else if (newXP < 0) {
        if (newLevel > 1) {
          newLevel -= 1;
          newNextLevelXP = newLevel * 100;
          newXP = newNextLevelXP + newXP; // Восстанавливаем шкалу с конца предыдущего уровня
        } else {
          newXP = 0; // На 1 уровне опыт не может упасть ниже нуля
        }
      }

      return {
        ...prevProfile,
        level: newLevel,
        currentXP: newXP,
        nextLevelXP: newNextLevelXP,
        totalCompleted: Math.max(
          0,
          prevProfile.totalCompleted + completedChange,
        ),
      };
    });

    // 2. ОБНОВЛЯЕМ ПРИВЫЧКИ
    setHabits((prevHabits) =>
      prevHabits.map((habit) => {
        if (habit.id !== habitId) return habit;
        const updatedHistory = isCompletedOnDate
          ? habit.history.filter((date) => date !== selectedDate)
          : [...habit.history, selectedDate];

        return { ...habit, history: updatedHistory };
      }),
    );
  };
  const handleDeleteHabit = (habitId) => {
    // Фильтруем массив: оставляем только те привычки, у которых ID не равен удаляемому
    setHabits((prevHabits) =>
      prevHabits.filter((habit) => habit.id !== habitId),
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
              onDelete={handleDeleteHabit}
            />
          ))}
        </div>
      </main>
      {/* МОДАЛЬНОЕ ОКНО ПОВЫШЕНИЯ УРОВНЯ */}
      {levelUpModal.isOpen && (
        <div className="modal-overlay">
          <div className="modal-content-box">
            <span className="modal-badge-icon">👑</span>
            <h2 className="modal-title-text">Новый уровень!</h2>
            <p className="modal-descr-text">
              Поздравляем! Вы достигли{" "}
              <strong>{levelUpModal.newLevel} уровня</strong> в прокачке своих
              привычек.
            </p>
            <button
              className="modal-close-btn"
              onClick={() => setLevelUpModal({ isOpen: false, newLevel: 1 })}
            >
              Продолжить путь
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
