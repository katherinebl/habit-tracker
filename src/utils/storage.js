const STORAGE_KEY = 'habit-tracker-data';
const LAST_RESET_KEY = 'habit-tracker-last-reset';

/**
 * Get the current date as YYYY-MM-DD string
 */
export function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Get yesterday's date as YYYY-MM-DD string
 */
export function getYesterdayDate() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split('T')[0];
}

/**
 * Check if we need to reset daily checkboxes (new day)
 */
export function shouldResetDaily() {
  const lastReset = localStorage.getItem(LAST_RESET_KEY);
  const today = getTodayDate();
  
  if (lastReset !== today) {
    localStorage.setItem(LAST_RESET_KEY, today);
    return true;
  }
  
  return false;
}

/**
 * Load habits from localStorage
 */
export function loadHabits() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const habits = JSON.parse(data);
    
    // Reset daily checkboxes if it's a new day
    if (shouldResetDaily()) {
      return habits.map(habit => ({
        ...habit,
        completedToday: false,
      }));
    }
    
    return habits;
  } catch (error) {
    console.error('Error loading habits:', error);
    return [];
  }
}

/**
 * Save habits to localStorage
 */
export function saveHabits(habits) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    console.error('Error saving habits:', error);
  }
}

