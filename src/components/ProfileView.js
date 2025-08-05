// frontend/src/components/ProfileView.js
import React, { useState, useEffect } from 'react';
import { makeAuthenticatedRequest } from '../services/api';

function ProfileView({ username, showAlert }) {
  const [mainConcern, setMainConcern] = useState('');
  const [copingStrategies, setCopingStrategies] = useState([]);

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const response = await makeAuthenticatedRequest('/profile', 'GET');
        const data = await response.json();

        if (response.ok) {
          const preferences = data.preferences;
          setMainConcern(preferences.main_concern || '');
          setCopingStrategies(preferences.coping_strategies || []);
          showAlert('Profile loaded successfully.', true);
        } else {
          showAlert(data.message || 'Failed to load profile.', false);
        }
      } catch (error) {
        console.error('Error loading profile:', error);
        showAlert('Network error or failed to load profile.', false);
      }
    };

    loadUserProfile();
  }, [showAlert]);

  const handleCopingStrategyChange = (e) => {
    const value = e.target.value;
    setCopingStrategies((prevStrategies) =>
      prevStrategies.includes(value)
        ? prevStrategies.filter((s) => s !== value)
        : [...prevStrategies, value]
    );
  };

  const handleSavePreferences = async (event) => {
    event.preventDefault();

    const preferences = {
      main_concern: mainConcern,
      coping_strategies: copingStrategies,
    };

    try {
      const response = await makeAuthenticatedRequest('/profile', 'POST', { preferences });
      const data = await response.json();

      if (response.ok) {
        showAlert('Profile preferences saved successfully!', true);
      } else {
        showAlert(data.message || 'Failed to save profile preferences.', false);
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      showAlert('Network error or failed to save profile.', false);
    }
  };

  return (
    <div className="w-full max-w-md bg-[#16213E] p-8 rounded-lg shadow-xl border border-[#00ADB5]/20">
      <h2 className="text-3xl font-bold text-center text-[#00ADB5] mb-8">Your Profile</h2>
      <p className="text-center text-xl font-semibold mb-6 text-[#F0F0F0]">Welcome, {username}!</p>

      <h3 className="text-2xl font-semibold text-center text-[#E0E0E0] mb-6">Your Preferences & Goals</h3>
      <form onSubmit={handleSavePreferences} className="flex flex-col gap-6">
        <div>
          <label htmlFor="main-concern" className="block text-[#E0E0E0] text-lg font-medium mb-2">My primary concern is:</label>
          <select
            id="main-concern"
            name="main_concern"
            value={mainConcern}
            onChange={(e) => setMainConcern(e.target.value)}
            className="w-full p-3 bg-[#1A1A2E] text-[#E0E0E0] border border-[#888888] rounded-md
                       focus:outline-none focus:ring-2 focus:ring-[#FF69B4] focus:border-[#FF69B4] transition duration-300"
          >
            <option value="">Select...</option>
            <option value="stress">Stress</option>
            <option value="anxiety">Anxiety</option>
            <option value="motivation">Motivation</option>
            <option value="relationships">Relationships</option>
            <option value="sleep">Sleep</option>
            <option value="grief">Grief</option>
          </select>
        </div>

        <div>
          <label className="block text-[#E0E0E0] text-lg font-medium mb-3">I prefer coping strategies like:</label>
          <div id="coping-strategies" className="space-y-3">
            {[
              { value: 'mindfulness', label: 'Mindfulness' },
              { value: 'breathing', label: 'Breathing Exercises' },
              { value: 'journaling', label: 'Journaling Prompts' },
              { value: 'distraction', label: 'Distraction Techniques' },
            ].map((strategy) => (
              <div key={strategy.value} className="flex items-center">
                <input
                  type="checkbox"
                  id={strategy.value}
                  name="coping_strategies"
                  value={strategy.value}
                  checked={copingStrategies.includes(strategy.value)}
                  onChange={handleCopingStrategyChange}
                  className="form-checkbox h-5 w-5 text-[#00ADB5] bg-[#1A1A2E] border-gray-600 rounded focus:ring-[#FF69B4] transition duration-200"
                />
                <label htmlFor={strategy.value} className="ml-3 text-[#E0E0E0] text-base cursor-pointer">{strategy.label}</label>
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="bg-[#00ADB5] text-[#F0F0F0] py-3 rounded-md font-semibold mt-6
                     hover:bg-[#FF69B4] transition-all duration-300 ease-in-out
                     transform hover:scale-105 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FF69B4]"
        >
          Save Preferences
        </button>
      </form>
    </div>
  );
}

export default ProfileView;