import { useState } from 'react';
import UserProfile from './components/UserProfile';
import HabitCard from './components/HabitCard';
import AddHabitForm from './components/AddHabitForm';

function App() {
  const [profile] = useState({
    level: 1,
    currentXP: 35,
    nextLevelXP: 100,
    totalCompleted: 5
  });

  // Полноценный setHabits, будем добавлять новые данные
  const [habits, setHabits] = useState([
    {
      id: '1',
      title: 'Изучать Алгоритмы и структуры данных',
      difficulty: 'hard',
      history: ['2026-08-16']
    },
    {
      id: '2',
      title: 'Утренняя зарядка 15 минут',
      difficulty: 'easy',
      history: []
    }
  ]);

  // Функция добавления новой привычки, которую передадим в форму
  const handleAddHabit = ({ title, difficulty }) => {
    const newHabit = {
      id: crypto.randomUUID(), // Генератор уникальных ID
      title: title,
      difficulty: difficulty,
      createdAt: new Date().toISOString().split('T')[0], // Записываем сегодняшнюю дату в формате YYYY-MM-DD
      history: [] // Изначально история выполнений пустая
    };

    // Обновляем стейт через иммутабельное копирование (спред-оператор)
    setHabits((prevHabits) => [newHabit, ...prevHabits]);
  };

  return (
    <div className="app-container">
      <UserProfile profile={profile} />
      
      <main className="main-content">
        <h1 className="main-title">Смарт-трекер привычек</h1>
        
        {/* Встраиваем форму и передаем ей функцию добавления */}
        <AddHabitForm onAdd={handleAddHabit} />
        
        <div className="habits-list">
          {habits.map(habit => (
            <HabitCard key={habit.id} habit={habit} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
