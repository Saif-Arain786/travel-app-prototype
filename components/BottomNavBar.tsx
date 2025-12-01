
import React from 'react';
import { Screen } from '../types';
import { HomeIcon, MessageSquareIcon, PlaneIcon, SettingsIcon } from './Icons';

interface BottomNavBarProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button onClick={onClick} className="flex flex-col items-center justify-center w-1/4 transition-colors duration-200">
    <div className={`transition-all duration-300 ${isActive ? 'text-amber-500' : 'text-gray-400'}`}>
      {icon}
    </div>
    <span className={`text-xs mt-1 ${isActive ? 'text-black dark:text-white font-semibold' : 'text-gray-500 dark:text-gray-400'}`}>
      {label}
    </span>
  </button>
);

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeScreen, setActiveScreen }) => {
  const navItems = [
    { screen: Screen.Feed, label: 'Feed', icon: <HomeIcon /> },
    { screen: Screen.Booking, label: 'Booking', icon: <PlaneIcon /> },
    { screen: Screen.Messages, label: 'Messages', icon: <MessageSquareIcon /> },
    { screen: Screen.Settings, label: 'Settings', icon: <SettingsIcon /> },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 flex justify-around items-center">
      {navItems.map((item) => (
        <NavItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          isActive={activeScreen === item.screen}
          onClick={() => {
            if (item.screen === Screen.Booking) {
                setActiveScreen(Screen.DestinationSelector);
            } else {
                setActiveScreen(item.screen)
            }
          }}
        />
      ))}
    </div>
  );
};

export default BottomNavBar;
