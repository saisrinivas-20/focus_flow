import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState({
    name: 'Sai Sravan',
    role: 'Pro Member',
    avatar: 'S'
  });

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Welcome!', message: 'Explore your new FocusFlow dashboard.', time: '2h ago', read: false },
    { id: 2, title: 'Task Completed', message: 'You finished "Review Roadmap"!', time: '4h ago', read: true },
  ]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <AppContext.Provider value={{
      darkMode, setDarkMode,
      tasks, setTasks,
      user, setUser,
      notifications, setNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
