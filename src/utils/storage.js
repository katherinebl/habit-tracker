const STORAGE_KEY = 'habit-tracker-data';

/**
 * Get the current date as YYYY-MM-DD string (using local timezone)
 */
export function getTodayDate() {
  const today = new Date();
  return dateToLocalString(today);
}

/**
 * Get yesterday's date as YYYY-MM-DD string (using local timezone)
 */
export function getYesterdayDate() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateToLocalString(yesterday);
}

/**
 * Calculate streak from completions object
 */
export function calculateStreak(completions, today) {
  if (!completions || Object.keys(completions).length === 0) {
    return 0;
  }
  
  // Parse today's date
  const [year, month, day] = today.split('-').map(Number);
  const todayDate = new Date(year, month - 1, day);
  
  let streak = 0;
  
  // Check backwards from today
  for (let i = 0; i < 365; i++) { // Max 1 year lookback
    const checkDate = new Date(todayDate);
    checkDate.setDate(checkDate.getDate() - i);
    const dateString = dateToLocalString(checkDate);
    
    if (completions[dateString]) {
      streak++;
    } else {
      // If we're checking today and it's not completed, don't break streak yet
      // Only break if we find a gap in the past
      if (i > 0) {
        break;
      }
    }
  }
  
  return streak;
}

/**
 * Format date to YYYY-MM-DD string using local timezone
 */
function formatDateLocal(year, month, day) {
  const monthStr = String(month + 1).padStart(2, '0');
  const dayStr = String(day).padStart(2, '0');
  return `${year}-${monthStr}-${dayStr}`;
}

/**
 * Convert a Date object to YYYY-MM-DD string using local timezone
 */
function dateToLocalString(date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  return formatDateLocal(year, month, day);
}

/**
 * Get all dates for the current month
 */
export function getCurrentMonthDates() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  
  // Get last day of the month (day 0 of next month gives last day of current month)
  const lastDay = new Date(year, month + 1, 0).getDate();
  
  const dates = [];
  for (let day = 1; day <= lastDay; day++) {
    dates.push(formatDateLocal(year, month, day));
  }
  
  return dates;
}

/**
 * Format date for display in grid (day number)
 */
export function formatDayNumber(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  return date.getDate();
}

/**
 * Format date for display (e.g., "Mon" or "Today")
 */
export function formatDateLabel(dateString, today) {
  const date = new Date(dateString + 'T00:00:00');
  const todayDate = new Date(today + 'T00:00:00');
  
  if (dateString === today) {
    return 'Today';
  }
  
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
  return dayName;
}

/**
 * Get month name for display
 */
export function getMonthName() {
  const today = new Date();
  return today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/**
 * Load habits from localStorage
 */
export function loadHabits() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const habits = JSON.parse(data);
    
    // Migrate old format to new format if needed
    return habits.map(habit => {
      // If habit has old format (completedToday, lastCompletedDate), migrate it
      if (habit.completedToday !== undefined && !habit.completions) {
        const completions = {};
        if (habit.lastCompletedDate) {
          completions[habit.lastCompletedDate] = true;
        }
        if (habit.completedToday && getTodayDate() === habit.lastCompletedDate) {
          completions[getTodayDate()] = true;
        }
        
        return {
          ...habit,
          completions,
          streak: calculateStreak(completions, getTodayDate()),
        };
      }
      
      // Recalculate streak for existing habits
      return {
        ...habit,
        streak: calculateStreak(habit.completions || {}, getTodayDate()),
      };
    });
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

