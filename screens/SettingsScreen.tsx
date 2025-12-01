
import React from 'react';
import { ChevronDownIcon } from '../components/Icons';

interface SettingsScreenProps {
  onLogout: () => void;
}

const SettingItem: React.FC<{ label: string, hasChevron?: boolean }> = ({ label, hasChevron = false }) => (
    <div className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm cursor-pointer">
        <span className="font-semibold">{label}</span>
        {hasChevron && <ChevronDownIcon className="w-5 h-5 text-gray-400" />}
    </div>
);

const SettingsScreen: React.FC<SettingsScreenProps> = ({ onLogout }) => {
    return (
        <div className="p-4 space-y-4">
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Settings</h1>
            </header>
            <div className="space-y-3">
                <SettingItem label="Account Settings" hasChevron />
                <SettingItem label="Personal Information" />
                <SettingItem label="Payments and payouts" />
                <SettingItem label="Referrals & Credits" hasChevron />
                <SettingItem label="Gift cards" />
                <SettingItem label="Refer to someone" />
            </div>

             <button 
                onClick={onLogout}
                className="mt-6 w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors"
                >
                Log Out
            </button>
        </div>
    );
};

export default SettingsScreen;
