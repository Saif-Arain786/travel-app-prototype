
import React from 'react';
import { ChevronLeftIcon, SearchIcon } from '../components/Icons';

interface DestinationScreenProps {
  onDestinationSelect: () => void;
  onBack: () => void;
}

const DestinationItem: React.FC<{ name: string, image: string, onSelect: () => void }> = ({ name, image, onSelect }) => (
  <div onClick={onSelect} className="flex items-center p-3 bg-white dark:bg-gray-800 rounded-lg shadow-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
    <img src={image} alt={name} className="w-16 h-16 rounded-md object-cover mr-4" />
    <span className="font-semibold flex-grow">{name}</span>
    <div className="w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full"></div>
  </div>
);


const DestinationScreen: React.FC<DestinationScreenProps> = ({ onDestinationSelect, onBack }) => {
  const destinations = [
    { name: 'Japan', image: 'https://picsum.photos/200/200?random=10' },
    { name: 'Miami', image: 'https://picsum.photos/200/200?random=11' },
    { name: 'Italy', image: 'https://picsum.photos/200/200?random=12' },
    { name: 'Greece', image: 'https://picsum.photos/200/200?random=13' },
  ];

  return (
    <div className="p-4">
      <header className="flex items-center mb-4">
        <button onClick={onBack} className="p-2 mr-2 -ml-2"><ChevronLeftIcon /></button>
        <h1 className="text-2xl font-bold">Destinations</h1>
      </header>
      
      <div className="relative mb-4">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input type="text" placeholder="Find your destination" className="w-full bg-gray-100 dark:bg-gray-800 border-none rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-amber-500 focus:outline-none" />
      </div>

      <div className="mb-6 rounded-lg overflow-hidden shadow-lg">
        <img src="https://picsum.photos/400/200?random=14" alt="Featured Destination" className="w-full h-40 object-cover" />
      </div>

      <div className="space-y-3">
        {destinations.map(dest => (
          <DestinationItem key={dest.name} name={dest.name} image={dest.image} onSelect={onDestinationSelect} />
        ))}
      </div>
    </div>
  );
};

export default DestinationScreen;
