import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

interface LoginScreenProps {
    onSwitchToRegister: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSwitchToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, isLoading } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
        } catch (err: any) {
            setError(err.message || 'خطا در ورود. لطفا دوباره تلاش کنید.');
        }
    };

    return (
        <div className="flex flex-col gap-4 animate-fade-in-up">
            <h2 className="text-2xl font-bold text-center text-cyan-300">ورود به زنجیرشکن</h2>
            {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</p>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ایمیل"
                    className="w-full text-center p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                />
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="رمز عبور"
                    className="w-full text-center p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:scale-105 transition-transform duration-300 disabled:opacity-50"
                >
                    {isLoading ? 'در حال ورود...' : 'ورود'}
                </button>
            </form>
            <p className="text-center text-sm text-gray-400">
                حساب کاربری ندارید؟{' '}
                <button onClick={onSwitchToRegister} className="font-bold text-cyan-400 hover:underline">
                    ثبت‌نام کنید
                </button>
            </p>
        </div>
    );
};

export default LoginScreen;
