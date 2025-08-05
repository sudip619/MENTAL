// frontend/src/components/MoodSelector.js
import React from 'react';
import { makeAuthenticatedRequest } from '../services/api';

function MoodSelector({ showAlert }) {
  const moods = [
    { name: 'happy', icon: 'images/mood_icons/happy.png', title: 'Happy / Content' },
    { name: 'calm', icon: 'images/mood_icons/calm.png', title: 'Calm / Peaceful' },
    { name: 'energized', icon: 'images/mood_icons/energized.png', title: 'Energized / Motivated' },
    { name: 'neutral', icon: 'images/mood_icons/neutral.png', title: 'Neutral / Okay' },
    { name: 'anxious', icon: 'images/mood_icons/anxious.png', title: 'Anxious / Worried' },
    { name: 'sad', icon: 'images/mood_icons/sad.png', title: 'Sad / Down' },
    { name: 'frustrated', icon: 'images/mood_icons/frustrated.png', title: 'Frustrated / Irritated' },
    { name: 'overwhelmed', icon: 'images/mood_icons/overwhelmed.png', title: 'Overwhelmed / Stressed' },
    { name: 'angry', icon: 'images/mood_icons/angry.png', title: 'Angry / Annoyed' },
    { name: 'tired', icon: 'images/mood_icons/tired.png', title: 'Tired / Exhausted' },
  ];

  const logSelectedMood = async (moodName, event) => {
    console.log('Selected mood:', moodName);
    try {
      const response = await makeAuthenticatedRequest('/mood', 'POST', { mood: moodName });
      const data = await response.json();

      if (response.ok) {
        showAlert(data.message || `Your mood "${moodName}" has been logged!`, true);
        const clickedButton = event.target;
        clickedButton.classList.add('scale-110', 'shadow-2xl');
        setTimeout(() => {
          clickedButton.classList.remove('scale-110', 'shadow-2xl');
        }, 500);
      } else {
        showAlert(data.message || 'Failed to log mood. Please try again.', false);
      }
    } catch (error) {
      console.error('Error logging mood:', error);
      showAlert('Network error or server unavailable during mood logging.', false);
    }
  };

  return (
    // Adjusted padding and spacing for a more compact, two-row layout
    <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 px-1 py-0.5 w-full"> {/* px and py for outer padding, gap-x for horizontal gap, gap-y for vertical gap */}
      {moods.map((mood) => (
        <button
          key={mood.name}
          onClick={(e) => logSelectedMood(mood.name, e)}
          // Adjusted button padding for smaller overall size
          className="group relative flex flex-col items-center justify-center p-1.5 rounded-md
                     bg-[#16213E] text-[#F0F0F0] hover:bg-[#00ADB5] hover:text-white
                     transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-105
                     shadow-sm hover:shadow-md focus:outline-none focus:ring-1 focus:ring-[#FF69B4]" // Smaller shadow, ring
          title={mood.title}
        >
          <img
            src={mood.icon}
            alt={mood.name}
            className="w-8 h-8 object-contain" // Smaller image size
          />
          {/* Optional: if you want mood name to show on hover, keep this span. Otherwise, remove. */}
          {/* <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {mood.name.charAt(0).toUpperCase() + mood.name.slice(1)}
          </span> */}
        </button>
      ))}
    </div>
  );
}

export default MoodSelector;