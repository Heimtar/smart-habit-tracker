function UserProfile({ profile }) {
  // Вычисляем процент заполнения полосы опыта
  const xpPercentage = (profile.currentXP / profile.nextLevelXP) * 100;

  return (
    <aside className="profile-card">
      <div className="profile-header">
        <div className="profile-avatar">Hero</div>
        <div>
          <h2 className="profile-title">Junior Developer</h2>
          <p className="profile-level">Уровень {profile.level}</p>
        </div>
      </div>

      <div className="xp-container">
        <div className="xp-info">
          <span>Опыт (XP)</span>
          <span>{profile.currentXP} / {profile.nextLevelXP} XP</span>
        </div>
        <div className="xp-track">
          <div 
            className="xp-bar" 
            style={{ width: `${xpPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-value">{profile.totalCompleted}</span>
          <span className="stat-label">Всего выполнено</span>
        </div>
      </div>
    </aside>
  );
}

export default UserProfile;
