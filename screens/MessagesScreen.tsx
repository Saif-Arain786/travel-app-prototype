
import React from 'react';
import { UserIcon, SendIcon } from '../components/Icons';

const MessagesScreen: React.FC = () => {
    return (
        <div className="flex flex-col h-full">
            <header className="p-4 flex items-center border-b border-gray-200 dark:border-gray-800">
                <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center mr-3">
                  <UserIcon className="w-6 h-6 text-black" />
                </div>
                <div>
                    <h1 className="text-lg font-bold">Customer Support</h1>
                    <p className="text-sm text-green-500">Online</p>
                </div>
            </header>
            
            <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                <div className="flex justify-start">
                    <div className="bg-gray-200 dark:bg-gray-700 p-3 rounded-lg max-w-xs">
                        <p>Hi there! How can I help you today with your travel plans?</p>
                    </div>
                </div>
                <div className="flex justify-end">
                    <div className="bg-amber-500 text-white p-3 rounded-lg max-w-xs">
                        <p>I'd like to ask about my booking to Japan.</p>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 flex items-center">
                <input type="text" placeholder="Type a message..." className="flex-grow bg-gray-100 dark:bg-gray-800 border-none rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-amber-500" />
                <button className="ml-3 p-2 text-amber-500">
                    <SendIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};

export default MessagesScreen;
