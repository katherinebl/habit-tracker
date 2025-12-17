import { useState } from 'react';

export default function HabitItem({ habit, onToggle, onDelete }) {
  const [isCelebrating, setIsCelebrating] = useState(false);

  const handleToggle = () => {
    const wasCompleted = habit.completedToday;
    onToggle(habit.id);
    
    // Show celebration animation if completing (not uncompleting)
    if (!wasCompleted) {
      setIsCelebrating(true);
      setTimeout(() => setIsCelebrating(false), 600);
    }
  };

  return (
    <div
      className={`
        relative flex items-center gap-4 p-4 rounded-2xl
        bg-white/80 backdrop-blur-sm
        border border-gray-200/50
        shadow-sm hover:shadow-md
        transition-all duration-300
        ${isCelebrating ? 'scale-105 ring-4 ring-green-300' : ''}
      `}
    >
      {/* Celebration animation overlay */}
      {isCelebrating && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-4xl animate-bounce">🎉</div>
        </div>
      )}

      {/* Emoji */}
      <div className="text-3xl flex-shrink-0">
        {habit.emoji}
      </div>

      {/* Habit name and streak */}
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-medium text-gray-800 truncate">
          {habit.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm text-gray-500">
            🔥 {habit.streak} day{habit.streak !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Checkbox */}
      <label className="flex-shrink-0 cursor-pointer">
        <input
          type="checkbox"
          checked={habit.completedToday}
          onChange={handleToggle}
          className="w-6 h-6 rounded-lg border-2 border-gray-300
                     checked:bg-green-500 checked:border-green-500
                     focus:ring-2 focus:ring-green-300 focus:ring-offset-2
                     transition-all duration-200
                     cursor-pointer"
        />
      </label>

      {/* Delete button */}
      <button
        onClick={() => onDelete(habit.id)}
        className="flex-shrink-0 p-2 rounded-lg
                   text-gray-400 hover:text-red-500
                   hover:bg-red-50
                   transition-colors duration-200"
        aria-label="Delete habit"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
}

