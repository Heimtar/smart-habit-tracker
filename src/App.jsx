import { useState } from "react";
import UserProfile from "./components/UserProfile";

function App() {
  // Временный стейт профиля для проверки UI
  const [profile] = useState({
    level: 1,
    currentXP: 35,
    nextLevelXP: 100,
    totalCompleted: 5,
  });

  return (
    <div className="app-container">
      {/* Левая колонка — Профиль */}
      <UserProfile profile={profile} />

      {/* Правая колонка — Основной контент менеджера привычек */}
      <main className="main-content">
        <h1 className="main-title">Смарт-трекер привычек</h1>
        <p style={{ color: "var(--text-muted)" }}>
          Здесь будет список задач и календарь...
        </p>
      </main>
    </div>
  );
}

export default App;
