'use client';

import { useState } from 'react';

interface Boss {
  name: string;
  department: string;
  image: string;
}

interface BossListProps {
  onSelectBoss: (boss: Boss) => void;
}

const departments = [
  { name: '金融1部', color: 'bg-blue-600' },
  { name: '金融2部', color: 'bg-blue-700' },
  { name: '製造1部', color: 'bg-purple-600' },
  { name: '製造2部', color: 'bg-purple-700' },
  { name: '企画部', color: 'bg-cyan-600' },
  { name: '営業部', color: 'bg-green-600' },
];

const bosses = [
  { name: '加藤 太郎', department: '金融1部', image: '👔' },
  { name: '佐藤 次郎', department: '金融2部', image: '👨‍💼' },
  { name: '鈴木 三郎', department: '製造1部', image: '👨‍🏭' },
  { name: '田中 四郎', department: '製造2部', image: '🧑‍💼' },
  { name: '伊藤 五郎', department: '企画部', image: '👨‍💻' },
  { name: '渡辺 六郎', department: '営業部', image: '👨‍🦱' },
  { name: '山本 七郎', department: '金融1部', image: '👨' },
  { name: '中村 八郎', department: '金融2部', image: '🧑' },
];

export default function BossList({ onSelectBoss }: BossListProps) {
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBosses = bosses.filter((boss) => {
    const matchesDept = !selectedDept || boss.department === selectedDept;
    const matchesSearch =
      !searchQuery ||
      boss.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 px-4 py-3 border-b border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <button className="text-white text-2xl">☰</button>
          <h1 className="text-white text-xl font-bold">Deleter</h1>
          <button className="text-white text-2xl">✓</button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-700 text-white px-4 py-2 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
        </div>
      </div>

      {/* Department Sidebar & Boss List */}
      <div className="flex flex-1 overflow-hidden">
        {/* Department Sidebar */}
        <div className="w-24 bg-gray-800 border-r border-gray-700 overflow-y-auto">
          {departments.map((dept) => (
            <button
              key={dept.name}
              onClick={() =>
                setSelectedDept(selectedDept === dept.name ? null : dept.name)
              }
              className={`w-full py-4 text-xs text-white font-medium border-b border-gray-700 hover:bg-gray-700 transition-colors ${
                selectedDept === dept.name ? dept.color : ''
              }`}
            >
              {dept.name}
            </button>
          ))}
        </div>

        {/* Boss List */}
        <div className="flex-1 overflow-y-auto">
          {filteredBosses.map((boss, index) => (
            <button
              key={index}
              onClick={() => onSelectBoss(boss)}
              className="w-full flex items-center gap-3 px-4 py-3 border-b border-gray-700 hover:bg-gray-800 transition-colors"
            >
              <div className="text-4xl">{boss.image}</div>
              <div className="flex-1 text-left">
                <div className="text-white font-medium">{boss.name}</div>
                <div className="text-gray-400 text-sm">{boss.department}</div>
              </div>
              <div className="text-gray-500">›</div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-gray-800 border-t border-gray-700 flex justify-around py-2">
        <button className="flex flex-col items-center gap-1 px-4 py-2 text-blue-500">
          <span className="text-xl">👥</span>
          <span className="text-xs">組織図</span>
        </button>
        <button className="flex flex-col items-center gap-1 px-4 py-2 text-gray-400">
          <span className="text-xl">⌨️</span>
          <span className="text-xs">キーパッド</span>
        </button>
        <button className="flex flex-col items-center gap-1 px-4 py-2 text-gray-400">
          <span className="text-xl">⭐</span>
          <span className="text-xs">よく使う</span>
        </button>
        <button className="flex flex-col items-center gap-1 px-4 py-2 text-gray-400">
          <span className="text-xl">⚙️</span>
          <span className="text-xs">設定</span>
        </button>
      </div>
    </div>
  );
}
