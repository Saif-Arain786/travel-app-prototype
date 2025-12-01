
import React, { useState } from 'react';
import LoginScreen from './screens/LoginScreen';
import MainApp from './screens/MainApp';
import SignUpScreen from './screens/SignUpScreen';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authScreen, setAuthScreen] = useState<'login' | 'signup'>('login');

  const handleLogin = () => {
    setIsLoggedIn(true);
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthScreen('login');
  }

  const renderAuth = () => {
    if (authScreen === 'login') {
      return <LoginScreen onLogin={handleLogin} onSwitchToSignUp={() => setAuthScreen('signup')} />;
    }
    return <SignUpScreen onSignUp={handleLogin} onSwitchToLogin={() => setAuthScreen('login')} />;
  }

  return (
    <div className="bg-gray-900 flex justify-center items-center min-h-screen">
      <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-white dark:bg-black rounded-3xl shadow-2xl overflow-hidden border-4 border-gray-300 dark:border-gray-700">
        {isLoggedIn ? <MainApp onLogout={handleLogout} /> : renderAuth()}
      </div>
    </div>
  );
}

export default App;
