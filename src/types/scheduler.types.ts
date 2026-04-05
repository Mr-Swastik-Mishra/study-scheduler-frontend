export interface TimeBlock {
  start: Date;
  end: Date;
}

export interface UserSchedule {
  id: string;
  name: string;
  hardConstraints: TimeBlock[]; // Classes, Work (Cannot skip)
  softPreferences: {
    weight: number; // 1 to 10
    preferredWindow: 'morning' | 'afternoon' | 'night';
  };
}

export interface ScheduleResult {
  optimalSlot: TimeBlock;
  score: number;
  isConflictFree: boolean;
  suggestions?: string[];
}