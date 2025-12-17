import { useState, useEffect } from 'react';
import HabitItem from './components/HabitItem';
import { suggestEmoji } from './utils/emojiSuggestions';
import { loadHabits, saveHabits, getTodayDate, getYesterdayDate } from './utils/storage';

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

  // Check for midnight reset periodically
  useEffect(() => {
    const checkMidnightReset = () => {
      const loadedHabits = loadHabits();
      setHabits(loadedHabits);
    };

    // Check every minute
    const interval = setInterval(checkMidnightReset, 60000);
    
    // Also check when window regains focus
    window.addEventListener('focus', checkMidnightReset);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', checkMidnightReset);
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
      completedToday: false,
      streak: 0,
      lastCompletedDate: null,
    };

    setHabits([...habits, newHabit]);
    setInputValue('');
  };

  const handleToggleHabit = (id) => {
    setHabits(habits.map(habit => {
      if (habit.id !== id) return habit;

      const today = getTodayDate();
      const yesterday = getYesterdayDate();
      const wasCompleted = habit.completedToday;
      const isCompleting = !wasCompleted;

      let newStreak = habit.streak;
      let lastCompletedDate = habit.lastCompletedDate;

      if (isCompleting) {
        // Completing the habit today
        if (lastCompletedDate === yesterday) {
          // Completed yesterday, increment streak
          newStreak = habit.streak + 1;
        } else if (lastCompletedDate !== today) {
          // First time completing or streak was broken, start/restart streak
          newStreak = 1;
        }
        // If lastCompletedDate === today, we're already marked as completed, so no change
        lastCompletedDate = today;
      } else {
        // Uncompleting the habit today
        if (lastCompletedDate === today) {
          // If we uncomplete today, we need to adjust the streak
          // Since we can't track all historical dates, we'll reduce by 1 if streak > 0
          // This is a simplification - ideally we'd track all completion dates
          if (newStreak > 0) {
            newStreak = Math.max(0, newStreak - 1);
          }
          lastCompletedDate = null;
        }
      }

      return {
        ...habit,
        completedToday: isCompleting,
        streak: newStreak,
        lastCompletedDate,
      };
    }));
  };

  const handleDeleteHabit = (id) => {
    if (window.confirm('Are you sure you want to delete this habit?')) {
      setHabits(habits.filter(habit => habit.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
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

        {/* Habits List */}
        <div className="space-y-3">
          {habits.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-white/50 backdrop-blur-sm">
              <div className="text-5xl mb-4">🌱</div>
              <p className="text-gray-600 text-lg">
                No habits yet. Start by adding your first habit above!
              </p>
            </div>
          ) : (
            habits.map(habit => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onToggle={handleToggleHabit}
                onDelete={handleDeleteHabit}
              />
            ))
          )}
        </div>

        {/* Footer Stats */}
        {habits.length > 0 && (
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>
              {habits.filter(h => h.completedToday).length} of {habits.length} completed today
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

