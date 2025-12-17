// Emoji suggestions based on habit keywords
const emojiMap = {
  // Exercise & Fitness
  'run': '🏃',
  'running': '🏃',
  'jog': '🏃',
  'gym': '💪',
  'workout': '💪',
  'exercise': '💪',
  'yoga': '🧘',
  'meditate': '🧘',
  'meditation': '🧘',
  'swim': '🏊',
  'swimming': '🏊',
  'bike': '🚴',
  'cycling': '🚴',
  'walk': '🚶',
  'walking': '🚶',
  
  // Health & Wellness
  'water': '💧',
  'drink': '💧',
  'sleep': '😴',
  'bed': '😴',
  'vitamin': '💊',
  'medicine': '💊',
  'pill': '💊',
  
  // Learning & Development
  'read': '📚',
  'reading': '📚',
  'book': '📚',
  'study': '📖',
  'learn': '📖',
  'code': '💻',
  'coding': '💻',
  'programming': '💻',
  'practice': '🎯',
  
  // Creative
  'write': '✍️',
  'writing': '✍️',
  'journal': '📝',
  'draw': '🎨',
  'drawing': '🎨',
  'paint': '🎨',
  'music': '🎵',
  'guitar': '🎸',
  'piano': '🎹',
  
  // Productivity
  'clean': '🧹',
  'cleaning': '🧹',
  'organize': '📦',
  'plan': '📋',
  'todo': '✅',
  'task': '✅',
  
  // Social & Relationships
  'call': '📞',
  'phone': '📞',
  'friend': '👫',
  'family': '👨‍👩‍👧‍👦',
  
  // Food & Cooking
  'cook': '👨‍🍳',
  'cooking': '👨‍🍳',
  'eat': '🍽️',
  'meal': '🍽️',
  'breakfast': '🥐',
  'lunch': '🥗',
  'dinner': '🍲',
  
  // Mindfulness
  'gratitude': '🙏',
  'thankful': '🙏',
  'breathe': '🫁',
  'breathing': '🫁',
};

/**
 * Suggests an emoji based on habit name
 * @param {string} habitName - The name of the habit
 * @returns {string} An emoji suggestion
 */
export function suggestEmoji(habitName) {
  if (!habitName) return '✨';
  
  const lowerName = habitName.toLowerCase().trim();
  
  // Check for exact matches first
  if (emojiMap[lowerName]) {
    return emojiMap[lowerName];
  }
  
  // Check for partial matches
  for (const [keyword, emoji] of Object.entries(emojiMap)) {
    if (lowerName.includes(keyword)) {
      return emoji;
    }
  }
  
  // Default emoji if no match found
  return '✨';
}

