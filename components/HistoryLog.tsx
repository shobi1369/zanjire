import React, { useState } from 'react';
import type { Move } from '../types';
// FIX: Corrected import path for icon
import { ChevronDownIcon } from './icons/Icons';

interface HistoryLogProps {
  chain: Move[];
  defaultOpen?: boolean;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ chain, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  if (chain.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 bg-gray-900/50 p-4 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left text-gray-300 hover:text-white transition-colors"
      >
        <span className="font-bold">تاریخچه بازی</span>
        <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="mt-4 animate-fade-in-up overflow-hidden">
          <ul className="space-y-3">
            {chain.map((move, index) => (
              <li key={index} className="flex justify-between items-center text-sm p-2 bg-gray-800 rounded-md">
                <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-5 h-5 text-xs font-bold text-gray-900 bg-purple-400 rounded-full">{index + 1}</span>
                    <span className="text-gray-400">{move.target}</span>
                    <span className="text-gray-500">→</span>
                    <span className="font-bold text-white">{move.answer}</span>
                </div>
                <span className="font-mono text-xs text-yellow-400">+{move.score.toLocaleString()}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default HistoryLog;
