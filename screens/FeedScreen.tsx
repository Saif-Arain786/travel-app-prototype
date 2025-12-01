
import React from 'react';

const FeedScreen: React.FC = () => {
    return (
        <div className="p-4 space-y-6">
            <header className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Feed</h1>
            </header>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <img src="https://picsum.photos/400/200?random=1" alt="Travel Destination" className="w-full h-48 object-cover" />
                <div className="p-4">
                    <p className="text-gray-600 dark:text-gray-300 mb-4">Option 1</p>
                    <button className="w-full bg-amber-500 text-white font-bold py-2 rounded-lg hover:bg-amber-600 transition-colors">
                        Button
                    </button>
                </div>
            </div>
             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                <img src="https://picsum.photos/400/200?random=2" alt="Travel Destination" className="w-full h-48 object-cover" />
                <div className="p-4">
                    <p className="text-gray-600 dark:text-gray-300 mb-4">Option 2</p>
                    <button className="w-full bg-amber-500 text-white font-bold py-2 rounded-lg hover:bg-amber-600 transition-colors">
                        Button
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FeedScreen;
