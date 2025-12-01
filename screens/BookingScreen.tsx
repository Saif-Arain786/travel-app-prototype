
import React, { useState } from 'react';
import { ChevronLeftIcon } from '../components/Icons';

interface BookingScreenProps {
  onDateSelect: () => void;
  onBack: () => void;
}

const BookingScreen: React.FC<BookingScreenProps> = ({ onDateSelect, onBack }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2021, 0, 15));
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2021, 0, 15));

  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  const renderCalendar = () => {
    const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => <div key={`blank-${i}`} className="w-10 h-10"></div>);
    const days = Array.from({ length: daysInMonth }, (_, i) => {
        const day = i + 1;
        const isSelected = selectedDate && selectedDate.getDate() === day && selectedDate.getMonth() === month && selectedDate.getFullYear() === year;
        return (
            <div key={`day-${i}`} className="w-10 h-10 flex items-center justify-center">
                <button 
                    onClick={() => setSelectedDate(new Date(year, month, day))}
                    className={`w-9 h-9 rounded-full transition-colors ${isSelected ? 'bg-amber-500 text-white' : 'hover:bg-amber-100 dark:hover:bg-amber-900'}`}
                >
                    {day}
                </button>
            </div>
        );
    });
    return [...blanks, ...days];
  };

  return (
    <div className="p-4">
      <header className="flex items-center mb-4">
        <button onClick={onBack} className="p-2 mr-2 -ml-2"><ChevronLeftIcon /></button>
        <h1 className="text-2xl font-bold">Booking</h1>
      </header>

      <div className="mb-4">
        <label className="text-sm text-gray-500 dark:text-gray-400">Choose a date</label>
        <div className="mt-1 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg font-semibold">
          {selectedDate ? selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Select a date'}
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
        <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold">{monthName} {year}</h2>
        </div>
        <div className="grid grid-cols-7 text-center text-sm text-gray-500 dark:text-gray-400 mb-2">
            {daysOfWeek.map(day => <div key={day} className="w-10 h-10 flex items-center justify-center font-bold">{day}</div>)}
        </div>
        <div className="grid grid-cols-7 text-center">
            {renderCalendar()}
        </div>
      </div>
      <button 
        onClick={onDateSelect}
        className="mt-6 w-full bg-amber-500 text-white font-bold py-3 rounded-lg hover:bg-amber-600 transition-colors"
        >
        Confirm Date
      </button>
    </div>
  );
};

export default BookingScreen;
