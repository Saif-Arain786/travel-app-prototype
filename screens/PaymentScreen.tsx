
import React from 'react';
import { ChevronLeftIcon } from '../components/Icons';

interface PaymentScreenProps {
  onPaymentComplete: () => void;
  onBack: () => void;
}

const PaymentScreen: React.FC<PaymentScreenProps> = ({ onPaymentComplete, onBack }) => {
  return (
    <div className="p-4">
      <header className="flex items-center mb-4">
        <button onClick={onBack} className="p-2 mr-2 -ml-2"><ChevronLeftIcon /></button>
        <h1 className="text-2xl font-bold">Payment</h1>
      </header>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm space-y-4">
        <div>
          <label className="text-sm text-gray-500 dark:text-gray-400">Card Number</label>
          <input type="text" placeholder="Enter your card number" className="mt-1 w-full p-3 bg-gray-100 dark:bg-gray-700 border-none rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
        </div>
        <div className="flex space-x-4">
          <div className="flex-1">
            <label className="text-sm text-gray-500 dark:text-gray-400">Exp Date</label>
            <input type="text" placeholder="MM/YY" className="mt-1 w-full p-3 bg-gray-100 dark:bg-gray-700 border-none rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
          </div>
          <div className="flex-1">
            <label className="text-sm text-gray-500 dark:text-gray-400">CCV</label>
            <input type="text" placeholder="123" className="mt-1 w-full p-3 bg-gray-100 dark:bg-gray-700 border-none rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
          </div>
        </div>
        <div>
          <label className="text-sm text-gray-500 dark:text-gray-400">Country</label>
          <input type="text" placeholder="Country" className="mt-1 w-full p-3 bg-gray-100 dark:bg-gray-700 border-none rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none" />
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Saved Cards</h3>
        <div className="space-y-2">
            <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-between">
                <span>**** **** **** 1234</span>
                <div className="w-5 h-5 border-2 border-amber-500 bg-amber-500 rounded-full"></div>
            </div>
             <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-between">
                <span>**** **** **** 5678</span>
                <div className="w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded-full"></div>
            </div>
        </div>
      </div>

       <button 
        onClick={onPaymentComplete}
        className="mt-6 w-full bg-amber-500 text-white font-bold py-3 rounded-lg hover:bg-amber-600 transition-colors"
        >
        Complete Payment
      </button>
    </div>
  );
};

export default PaymentScreen;
