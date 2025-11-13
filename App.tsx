import React, { useEffect, useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import AppNavigator from './src/navigation/Appnavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAuthStore } from './src/store';

const App = () => {
  const isDarkMode = useColorScheme() === 'dark';
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Initialize hydration
    const initializeApp = async () => {
      // Simulate app startup delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsReady(true);
    };

    initializeApp();
  }, []);

  if (!isReady) {
    return null; // Show splash screen while hydrating
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppNavigator />
    </SafeAreaProvider>
  );
};

export default App;
