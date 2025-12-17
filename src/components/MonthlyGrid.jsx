import { useState } from 'react';
import { getTodayDate, getCurrentMonthDates, formatDayNumber, formatDateLabel, getMonthName } from '../utils/storage';

export default function MonthlyGrid({ habits, onToggle, onDelete, onEdit }) {
  const [isCelebrating, setIsCelebrating] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const today = getTodayDate();
  const monthDates = getCurrentMonthDates();
  const monthName = getMonthName();

  const handleToggle = (habitId, date) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;
    
    const wasCompleted = habit.completions?.[date] || false;
    onToggle(habitId, date);
    
    // Show celebration animation if completing today
    if (!wasCompleted && date === today) {
      setIsCelebrating(habitId);
      setTimeout(() => setIsCelebrating(null), 600);
    }
  };

  const handleStartEdit = (habit) => {
    setEditingId(habit.id);
    setEditValue(habit.name);
  };

  const handleSaveEdit = (habitId) => {
    if (editValue.trim()) {
      onEdit(habitId, editValue);
    }
    setEditingId(null);
    setEditValue('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleKeyDown = (e, habitId) => {
    if (e.key === 'Enter') {
      handleSaveEdit(habitId);
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  if (habits.length === 0) {
    return (
      <div className="text-center py-12 px-4 rounded-2xl bg-white/50 backdrop-blur-sm">
        <div className="text-5xl mb-4">🌱</div>
        <p className="text-gray-600 text-lg">
          No habits yet. Start by adding your first habit above!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-gray-200/50 overflow-x-auto">
      <h2 className="text-xl font-bold text-gray-800 mb-4 text-center">
        {monthName}
      </h2>
      
      <div className="inline-block min-w-full">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-4 py-3 text-left font-semibold text-gray-700 border-b-2 border-gray-200">
                Habit
              </th>
              {monthDates.map((date) => (
                <th
                  key={date}
                  className={`
                    min-w-[50px] px-2 py-3 text-center text-xs font-medium
                    border-b-2 border-gray-200
                    ${date === today 
                      ? 'bg-indigo-100 text-indigo-700 font-bold' 
                      : 'text-gray-600 bg-white/50'
                    }
                  `}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-[10px] text-gray-500">
                      {formatDateLabel(date, today)}
                    </span>
                    <span className="text-sm font-semibold">
                      {formatDayNumber(date)}
                    </span>
                    {date === today && (
                      <span className="text-[10px] text-indigo-500">●</span>
                    )}
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-center font-semibold text-gray-700 border-b-2 border-gray-200">
                🔥
              </th>
              <th className="px-4 py-3 text-center font-semibold text-gray-700 border-b-2 border-gray-200">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {habits.map((habit) => (
              <tr
                key={habit.id}
                className={`
                  border-b border-gray-100 hover:bg-white/50 transition-colors
                  ${isCelebrating === habit.id ? 'bg-green-50' : ''}
                `}
              >
                {/* Habit name column (sticky) */}
                <td className="sticky left-0 z-10 bg-white/90 backdrop-blur-sm px-4 py-3 border-r border-gray-200">
                  {editingId === habit.id ? (
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{habit.emoji}</span>
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={() => handleSaveEdit(habit.id)}
                        onKeyDown={(e) => handleKeyDown(e, habit.id)}
                        autoFocus
                        className="flex-1 px-2 py-1 rounded border-2 border-indigo-400
                                 focus:ring-2 focus:ring-indigo-300 focus:outline-none
                                 text-sm font-medium text-gray-800"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{habit.emoji}</span>
                      <span className="font-medium text-gray-800">{habit.name}</span>
                    </div>
                  )}
                </td>

                {/* Day columns */}
                {monthDates.map((date) => {
                  const isCompleted = habit.completions?.[date] || false;
                  const isToday = date === today;
                  
                  return (
                    <td
                      key={date}
                      className={`
                        min-w-[50px] px-2 py-3 text-center border-r border-gray-100
                        ${isToday ? 'bg-indigo-50/50' : ''}
                      `}
                    >
                      <label className="cursor-pointer inline-block">
                        <input
                          type="checkbox"
                          checked={isCompleted}
                          onChange={() => handleToggle(habit.id, date)}
                          className="w-5 h-5 rounded border-2 border-gray-300
                                   checked:bg-green-500 checked:border-green-500
                                   focus:ring-2 focus:ring-green-300 focus:ring-offset-1
                                   transition-all duration-200 cursor-pointer"
                        />
                      </label>
                    </td>
                  );
                })}

                {/* Streak column */}
                <td className="px-4 py-3 text-center text-sm font-medium text-gray-700">
                  {habit.streak}
                </td>

                {/* Actions column */}
                <td className="px-4 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    {/* Edit button */}
                    <button
                      onClick={() => handleStartEdit(habit)}
                      className="p-2 rounded-lg text-gray-400 hover:text-blue-500
                               hover:bg-blue-50 transition-colors duration-200"
                      aria-label="Edit habit"
                      disabled={editingId === habit.id}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    
                    {/* Delete button */}
                    <button
                      onClick={() => onDelete(habit.id)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-500
                               hover:bg-red-50 transition-colors duration-200"
                      aria-label="Delete habit"
                      disabled={editingId === habit.id}
                    >
                      <svg
                        className="w-4 h-4"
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

