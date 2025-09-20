import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

interface RegisterScreenProps {
    onSwitchToLogin: () => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onSwitchToLogin }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register, isLoading } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (password.length < 8) {
            setError('رمز عبور باید حداقل ۸ کاراکتر باشد.');
            return;
        }
        try {
            await register(email, password, name);
        } catch (err: any) {
            setError(err.message || 'خطا در ثبت‌نام. لطفا دوباره تلاش کنید.');
        }
    };

    return (
        <div className="flex flex-col gap-4 animate-fade-in-up">
            <h2 className="text-2xl font-bold text-center text-cyan-300">ایجاد حساب کاربری</h2>
            {error && <p className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</p>}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                 <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="نام نمایشی"
                    className="w-full text-center p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                />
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
                    placeholder="رمز عبور (حداقل ۸ کاراکتر)"
                    className="w-full text-center p-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    required
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:scale-105 transition-transform duration-300 disabled:opacity-50"
                >
                    {isLoading ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
                </button>
            </form>
            <p className="text-center text-sm text-gray-400">
                قبلا ثبت‌نام کرده‌اید؟{' '}
                <button onClick={onSwitchToLogin} className="font-bold text-cyan-400 hover:underline">
                    وارد شوید
                </button>
            </p>
        </div>
    );
};

export default RegisterScreen;
