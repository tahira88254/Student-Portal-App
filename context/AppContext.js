import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const [student, setStudent] = useState({
    name: 'Kausar',
    sapId: '123',
    semester: '4th',
    gpa: '3.8',
    cgpa: '3.7',
    profilePic: 'https://via.placeholder.com/150'
  });

  // Load Theme from Storage on Start 
  useEffect(() => {
    const loadTheme = async () => {
      const savedTheme = await AsyncStorage.getItem('theme');
      if (savedTheme) setIsDark(JSON.parse(savedTheme));
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    await AsyncStorage.setItem('theme', JSON.stringify(newTheme));
  };

  return (
    <AppContext.Provider value={{ isDark, toggleTheme, student, setStudent }}>
      {children}
    </AppContext.Provider>
  );
};