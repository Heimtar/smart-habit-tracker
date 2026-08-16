import { useState } from 'react';
import UserProfile from './components/UserProfile';
import HabitCard from './components/HabitCard';

function App() {
  const [profile] = useState({
    level: 1,
    currentXP: 35,
    nextLevelXP: 100,
    totalCompleted: 5
  });

  // Временный массив привычек для проверки UI
  const [habits] = useState([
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
    },
    {
      id: '3',
      title: 'Чтение технической литературы',
      difficulty: 'medium',
      history: ['2026-08-16']
    }
  ]);

  return (
    <div className="app-container">
      <UserProfile profile={profile} />
      
      <main className="main-content">
        <h1 className="main-title">Смарт-трекер привычек</h1>
        
        {/* Список наших карточек */}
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
