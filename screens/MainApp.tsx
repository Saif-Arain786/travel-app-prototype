
import React, { useState } from 'react';
import { Screen } from '../types';
import BottomNavBar from '../components/BottomNavBar';
import FeedScreen from './FeedScreen';
import MessagesScreen from './MessagesScreen';
import SettingsScreen from './SettingsScreen';
import DestinationScreen from './DestinationScreen';
import OriginScreen from './OriginScreen';
import BookingScreen from './BookingScreen';
import PaymentScreen from './PaymentScreen';


interface MainAppProps {
    onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ onLogout }) => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Feed);
  
  const renderScreen = () => {
    switch (activeScreen) {
      case Screen.Feed:
        return <FeedScreen />;
      case Screen.DestinationSelector:
        return <DestinationScreen onDestinationSelect={() => setActiveScreen(Screen.OriginSelector)} onBack={() => setActiveScreen(Screen.Feed)} />;
      case Screen.OriginSelector:
        return <OriginScreen onOriginSelect={() => setActiveScreen(Screen.DateSelector)} onBack={() => setActiveScreen(Screen.DestinationSelector)} />;
      case Screen.DateSelector:
        return <BookingScreen onDateSelect={() => setActiveScreen(Screen.Payment)} onBack={() => setActiveScreen(Screen.OriginSelector)} />;
      case Screen.Payment:
        return <PaymentScreen onPaymentComplete={() => setActiveScreen(Screen.Feed)} onBack={() => setActiveScreen(Screen.DateSelector)} />;
      case Screen.Messages:
        return <MessagesScreen />;
      case Screen.Settings:
        return <SettingsScreen onLogout={onLogout} />;
      default:
        return <FeedScreen />;
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col bg-gray-50 dark:bg-gray-900 text-black dark:text-white">
      <div className="flex-grow overflow-y-auto pb-20">
        {renderScreen()}
      </div>
      <BottomNavBar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
    </div>
  );
};

export default MainApp;
