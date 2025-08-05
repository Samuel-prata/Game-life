import React, { useState, useEffect } from 'react';
import { auth } from '../firebase';

const Dashboard = ({ user }) => {
  // Dados mockados do usuário para desenvolvimento
  const mockUser = {
    displayName: "Usuário Teste",
    email: "usuario@teste.com",
    photoURL: null
  };
  
  // Use o usuário real se disponível, caso contrário use o mock
  const activeUser = user || mockUser;
  const [userStats, setUserStats] = useState({
    level: 12,
    xp: 2450,
    xpToNextLevel: 500,
    streak: 7,
    totalGoals: 15,
    completedGoals: 8,
    weeklyProgress: 85
  });

  const [achievements] = useState([
    { id: 1, name: 'First Steps', description: 'Complete your first goal', icon: '🎯', unlocked: true, date: '2024-01-15' },
    { id: 2, name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥', unlocked: true, date: '2024-01-20' },
    { id: 3, name: 'Goal Crusher', description: 'Complete 10 goals', icon: '💪', unlocked: false, progress: 8, target: 10 },
    { id: 4, name: 'Consistency King', description: 'Maintain a 30-day streak', icon: '👑', unlocked: false, progress: 7, target: 30 },
    { id: 5, name: 'Level Master', description: 'Reach level 15', icon: '⭐', unlocked: false, progress: 12, target: 15 },
    { id: 6, name: 'Perfectionist', description: 'Complete 100% weekly goals for a month', icon: '💎', unlocked: false, progress: 1, target: 4 }
  ]);

  const [recentGoals] = useState([
    { id: 1, title: 'Read 30 minutes daily', category: 'Learning', progress: 85, target: 100, color: '#4CAF50' },
    { id: 2, title: 'Exercise 4x per week', category: 'Health', progress: 75, target: 100, color: '#FF9800' },
    { id: 3, title: 'Meditate daily', category: 'Mindfulness', progress: 60, target: 100, color: '#9C27B0' },
    { id: 4, title: 'Learn Spanish', category: 'Language', progress: 40, target: 100, color: '#2196F3' }
  ]);

  const calculateLevelProgress = () => {
    return (userStats.xp % 1000) / 10; // Assuming 1000 XP per level
  };

  // Não precisamos mais verificar se o usuário existe, pois sempre teremos o mockUser como fallback

  return (
    <div className="dashboard">
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="user-info">
          <div className="avatar">
            {activeUser.photoURL ? (
              <img src={activeUser.photoURL} alt="Profile" />
            ) : (
              <div className="avatar-placeholder">
                {(activeUser.displayName || activeUser.email).charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <div className="user-details">
            <h2>Welcome back, {activeUser.displayName || activeUser.email.split('@')[0]}!</h2>
            <p>Level {userStats.level} • {userStats.xp} XP</p>
          </div>
        </div>
        <div className="streak-counter">
          <div className="streak-flame">🔥</div>
          <div className="streak-info">
            <span className="streak-number">{userStats.streak}</span>
            <span className="streak-label">day streak</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="level-progress">
        <div className="progress-info">
          <span>Level {userStats.level}</span>
          <span>{userStats.xpToNextLevel} XP to next level</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${calculateLevelProgress()}%` }}
          ></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>{userStats.weeklyProgress}%</h3>
            <p>Weekly Progress</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>{userStats.completedGoals}/{userStats.totalGoals}</h3>
            <p>Goals Completed</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-content">
            <h3>{userStats.xp}</h3>
            <p>Total XP</p>
          </div>
        </div>
      </div>

      {/* Current Goals */}
      <div className="section">
        <h3 className="section-title">Current Goals</h3>
        <div className="goals-list">
          {recentGoals.map(goal => (
            <div key={goal.id} className="goal-card">
              <div className="goal-header">
                <h4>{goal.title}</h4>
                <span className="goal-category" style={{ backgroundColor: goal.color }}>
                  {goal.category}
                </span>
              </div>
              <div className="goal-progress">
                <div className="progress-bar-small">
                  <div 
                    className="progress-fill-small" 
                    style={{ 
                      width: `${goal.progress}%`,
                      backgroundColor: goal.color
                    }}
                  ></div>
                </div>
                <span className="progress-text">{goal.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="section">
        <h3 className="section-title">Achievements</h3>
        <div className="achievements-grid">
          {achievements.map(achievement => (
            <div 
              key={achievement.id} 
              className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
            >
              <div className="achievement-icon">
                {achievement.unlocked ? achievement.icon : '🔒'}
              </div>
              <div className="achievement-content">
                <h4>{achievement.name}</h4>
                <p>{achievement.description}</p>
                {achievement.unlocked ? (
                  <span className="achievement-date">Unlocked {achievement.date}</span>
                ) : (
                  <div className="achievement-progress">
                    <div className="mini-progress-bar">
                      <div 
                        className="mini-progress-fill"
                        style={{ width: `${(achievement.progress / achievement.target) * 100}%` }}
                      ></div>
                    </div>
                    <span className="progress-fraction">
                      {achievement.progress}/{achievement.target}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-actions">
          <button className="action-btn primary">
            <span className="action-icon">➕</span>
            Add New Goal
          </button>
          <button className="action-btn secondary">
            <span className="action-icon">📈</span>
            View Analytics
          </button>
          <button className="action-btn secondary">
            <span className="action-icon">⚙️</span>
            Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;