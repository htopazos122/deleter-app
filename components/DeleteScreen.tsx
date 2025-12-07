'use client';

import { useState } from 'react';

interface Boss {
  name: string;
  department: string;
  image: string;
}

interface DeleteScreenProps {
  boss: Boss;
  onBack: () => void;
}

export default function DeleteScreen({ boss, onBack }: DeleteScreenProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setIsDeleted(true);
      setTimeout(() => {
        onBack();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 px-4 py-3 border-b border-gray-700 flex items-center justify-between">
        <button onClick={onBack} className="text-white text-2xl">
          ←
        </button>
        <h1 className="text-white text-xl font-bold">Deleter</h1>
        <button className="text-white text-2xl">✓</button>
      </div>

      {/* Delete Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        {/* Boss Avatar */}
        <div
          className={`text-9xl mb-6 transition-all duration-500 ${
            isDeleting ? 'scale-75 opacity-50' : 'scale-100 opacity-100'
          } ${isDeleted ? 'scale-0 opacity-0' : ''}`}
        >
          {boss.image}
        </div>

        {/* Boss Name */}
        <h2
          className={`text-white text-3xl font-bold mb-2 transition-opacity duration-500 ${
            isDeleted ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {boss.name}
        </h2>

        {/* Department */}
        <p
          className={`text-gray-400 text-lg mb-8 transition-opacity duration-500 ${
            isDeleted ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {boss.department}
        </p>

        {/* Success Message */}
        {isDeleted && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-90 animate-fade-in">
            <div className="text-center">
              <div className="text-8xl mb-4 animate-bounce">✅</div>
              <p className="text-white text-2xl font-bold">削除しました</p>
              <p className="text-gray-400 text-sm mt-2">
                声にならない叫びを受け取りました
              </p>
            </div>
          </div>
        )}

        {/* Delete Button */}
        {!isDeleted && (
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className={`
              relative overflow-hidden
              bg-gray-800 hover:bg-red-600
              text-white font-bold text-lg
              px-12 py-4 rounded-2xl
              border-2 border-red-500
              shadow-lg shadow-red-500/50
              transition-all duration-300
              disabled:opacity-50 disabled:cursor-not-allowed
              ${isDeleting ? 'scale-95' : 'scale-100 hover:scale-105'}
            `}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">💀</span>
              <span className="text-2xl font-black tracking-wider">
                {isDeleting ? 'DELETING...' : 'DELETE'}
              </span>
            </div>

            {/* Pulsing effect */}
            {isDeleting && (
              <div className="absolute inset-0 bg-red-500 animate-pulse opacity-30"></div>
            )}
          </button>
        )}

        {/* Info Text */}
        {!isDeleted && (
          <p className="text-gray-500 text-sm mt-8 text-center px-4 max-w-sm">
            このボタンを押すと、匿名で上司の問題行動を人事部に報告します。
            <br />
            あなたの声にならない叫びを届けます。
          </p>
        )}
      </div>
    </div>
  );
}
