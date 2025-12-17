import { useState, useEffect } from 'react';
import MonthlyGrid from './components/MonthlyGrid';
import { suggestEmoji } from './utils/emojiSuggestions';
import { loadHabits, saveHabits, getTodayDate, calculateStreak } from './utils/storage';

function App() {
  const [habits, setHabits] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Track if we've loaded initial data to avoid saving empty array on first render
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load habits on mount
  useEffect(() => {
    const loadedHabits = loadHabits();
    setHabits(loadedHabits);
    setHasLoaded(true);
  }, []);

  // Save habits whenever they change (after initial load)
  useEffect(() => {
    if (hasLoaded) {
      saveHabits(habits);
    }
  }, [habits, hasLoaded]);

  // Recalculate streaks when date changes (no reset, just update streaks)
  useEffect(() => {
    const updateStreaks = () => {
      setHabits(prevHabits => 
        prevHabits.map(habit => ({
          ...habit,
          streak: calculateStreak(habit.completions || {}, getTodayDate()),
        }))
      );
    };

    // Check every minute to update streaks if needed
    const interval = setInterval(updateStreaks, 60000);
    
    // Also check when window regains focus
    window.addEventListener('focus', updateStreaks);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', updateStreaks);
    };
  }, []);

  const handleAddHabit = (e) => {
    e.preventDefault();
    
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;

    const newHabit = {
      id: Date.now().toString(),
      name: trimmedValue,
      emoji: suggestEmoji(trimmedValue),
      completions: {}, // Object with dates as keys: { "2024-01-15": true, ... }
      streak: 0,
    };

    setHabits([...habits, newHabit]);
    setInputValue('');
  };

  const handleToggleHabit = (id, date = null) => {
    // If no date provided, default to today (for backward compatibility)
    const targetDate = date || getTodayDate();
    
    setHabits(habits.map(habit => {
      if (habit.id !== id) return habit;

      const completions = { ...(habit.completions || {}) };
      const wasCompleted = completions[targetDate] || false;
      const isCompleting = !wasCompleted;

      // Toggle completion for the specific date
      if (isCompleting) {
        completions[targetDate] = true;
      } else {
        delete completions[targetDate];
      }

      // Recalculate streak based on all completions
      const newStreak = calculateStreak(completions, getTodayDate());

      return {
        ...habit,
        completions,
        streak: newStreak,
      };
    }));
  };

  const handleDeleteHabit = (id) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      setHabits(habits.filter(habit => habit.id !== id));
    }
  };

  const handleEditHabit = (id, newName) => {
    const trimmedName = newName.trim();
    if (!trimmedName) return; // Don't allow empty names
    
    setHabits(habits.map(habit => {
      if (habit.id !== id) return habit;
      
      return {
        ...habit,
        name: trimmedName,
        emoji: suggestEmoji(trimmedName), // Update emoji based on new name
      };
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Habit Tracker
          </h1>
          <p className="text-gray-600">
            Build consistency, one day at a time
          </p>
        </header>

        {/* Add Habit Form */}
        <form onSubmit={handleAddHabit} className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Add a new habit..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200
                       focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200
                       outline-none transition-all duration-200
                       bg-white/80 backdrop-blur-sm
                       text-gray-800 placeholder-gray-400"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-medium
                       hover:bg-indigo-600 active:bg-indigo-700
                       focus:ring-2 focus:ring-indigo-300 focus:ring-offset-2
                       transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Add
            </button>
          </div>
        </form>

        {/* Monthly Grid View */}
        <MonthlyGrid
          habits={habits}
          onToggle={handleToggleHabit}
          onDelete={handleDeleteHabit}
          onEdit={handleEditHabit}
        />

        {/* Footer Stats */}
        {habits.length > 0 && (
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>
              {habits.filter(h => h.completions?.[getTodayDate()]).length} of {habits.length} completed today
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

