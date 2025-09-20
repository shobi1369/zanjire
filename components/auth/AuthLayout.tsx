import React, { useState } from 'react';
import LoginScreen from './LoginScreen';
import RegisterScreen from './RegisterScreen';
import { useAuth } from '../../context/AuthContext';

const AuthLayout: React.FC = () => {
    const [showLogin, setShowLogin] = useState(true);
    const { loginAsGuest } = useAuth();

    return (
        <div className="w-full max-w-md mx-auto p-6 bg-gray-800/50 rounded-lg shadow-xl my-auto">
            {showLogin ? (
                <LoginScreen onSwitchToRegister={() => setShowLogin(false)} />
            ) : (
                <RegisterScreen onSwitchToLogin={() => setShowLogin(true)} />
            )}
             <div className="mt-4 pt-4 border-t border-gray-700 text-center">
                <button 
                    onClick={loginAsGuest}
                    className="text-sm text-gray-400 hover:text-white hover:underline"
                >
                    یا به عنوان مهمان ادامه بده
                </button>
            </div>
        </div>
    );
};

export default AuthLayout;
