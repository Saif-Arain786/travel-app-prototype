
import React from 'react';
import { UserIcon } from '../components/Icons';

interface LoginScreenProps {
  onLogin: () => void;
  onSwitchToSignUp: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onSwitchToSignUp }) => {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-black text-black dark:text-white p-6">
      <div className="flex-grow flex flex-col justify-center items-center text-center">
        <h1 className="text-2xl font-bold">Travel app</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">ONE THEME AWAY</p>
        
        <div className="w-24 h-24 bg-amber-400 rounded-full flex items-center justify-center mb-8">
          <UserIcon className="w-12 h-12 text-black" />
        </div>

        <h2 className="text-3xl font-bold mb-6">Log In</h2>
        
        <form className="w-full max-w-xs space-y-4">
          <input
            type="email"
            placeholder="Email"
            defaultValue="johndoe@example.com"
            className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            type="password"
            placeholder="Password"
            defaultValue="••••••••"
            className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <button
            type="button"
            onClick={onLogin}
            className="w-full bg-amber-500 text-white font-bold py-3 rounded-lg hover:bg-amber-600 transition-colors"
          >
            Log in
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
          Not registered yet?{' '}
          <button onClick={onSwitchToSignUp} className="font-semibold text-amber-500 hover:underline focus:outline-none bg-transparent border-none cursor-pointer">
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
