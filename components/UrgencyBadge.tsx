
import React from 'react';
import { UrgencyLevel } from '../types';

interface UrgencyBadgeProps {
  level: UrgencyLevel;
}

export const UrgencyBadge: React.FC<UrgencyBadgeProps> = ({ level }) => {
  const configs = {
    [UrgencyLevel.GREEN]: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      dot: 'bg-green-500',
      label: 'Guma mu rugo ugenzure ibimenyetso'
    },
    [UrgencyLevel.YELLOW]: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-800',
      dot: 'bg-yellow-500',
      label: 'Jya ku kigo nderabuzima niba bitinze'
    },
    [UrgencyLevel.RED]: {
      bg: 'bg-red-100',
      text: 'text-red-800',
      dot: 'bg-red-500',
      label: 'Jya mu bitaro ako kanya'
    }
  };

  const config = configs[level];

  return (
    <div className={`inline-flex items-center px-4 py-2 rounded-full font-semibold text-sm ${config.bg} ${config.text} border border-current/20 shadow-sm`}>
      <span className={`w-3 h-3 rounded-full mr-2 ${config.dot} animate-pulse`}></span>
      {config.label}
    </div>
  );
};
