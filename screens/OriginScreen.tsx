
import React from 'react';
import { ChevronDownIcon, ChevronLeftIcon } from '../components/Icons';

interface OriginScreenProps {
  onOriginSelect: () => void;
  onBack: () => void;
}

const CountryItem: React.FC<{ name: string, onSelect: () => void }> = ({ name, onSelect }) => (
    <div onClick={onSelect} className="p-4 border-b border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
        {name}
    </div>
);


const OriginScreen: React.FC<OriginScreenProps> = ({ onOriginSelect, onBack }) => {
    const countries = ['Mexico', 'Colombia', 'United States', 'Australia', 'Canada', 'United Kingdom'];

    return (
        <div className="p-4">
            <header className="flex items-center mb-4">
                <button onClick={onBack} className="p-2 mr-2 -ml-2"><ChevronLeftIcon /></button>
                <h1 className="text-2xl font-bold">Origin</h1>
            </header>

            <div className="relative mb-4">
                <input type="text" readOnly value="Select country" className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-lg pl-4 pr-10 py-3 appearance-none cursor-pointer"/>
                <ChevronDownIcon className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                {countries.map(country => (
                    <CountryItem key={country} name={country} onSelect={onOriginSelect}/>
                ))}
            </div>
        </div>
    );
};

export default OriginScreen;
