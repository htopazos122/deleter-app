'use client';

import { useState } from 'react';
import BossList from '@/components/BossList';
import DeleteScreen from '@/components/DeleteScreen';

export default function Home() {
  const [selectedBoss, setSelectedBoss] = useState<{
    name: string;
    department: string;
    image: string;
  } | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="w-full max-w-[375px] h-[812px] bg-black rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-900 relative">
        {/* Status Bar */}
        <div className="absolute top-0 left-0 right-0 h-11 bg-gray-900 z-10 flex items-center justify-between px-6 text-white text-xs">
          <span>9:41 AM</span>
          <div className="flex gap-1">
            <span>📶</span>
            <span>100%</span>
          </div>
        </div>

        {/* App Content */}
        <div className="h-full pt-11 bg-gray-900">
          {!selectedBoss ? (
            <BossList onSelectBoss={setSelectedBoss} />
          ) : (
            <DeleteScreen
              boss={selectedBoss}
              onBack={() => setSelectedBoss(null)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
