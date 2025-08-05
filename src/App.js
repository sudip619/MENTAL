import React, { useState, useEffect } from 'react';
import './App.css';
import AuthForm from './components/AuthForm';
import ProfileView from './components/ProfileView';
import MoodTrendsView from './components/MoodTrendsView';
import ChatView from './components/ChatView'; // NEW: Import ChatView component

const showAlert = (message, isSuccess) => {
  alert(message);
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUsername, setCurrentUsername] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null); // ADDED ESLINT IGNORE
  const [currentView, setCurrentView] = useState('auth');

  // Debugging: Log initial state and state changes
  useEffect(() => {
    console.log('App component mounted or state changed:', { isLoggedIn, currentUsername, currentView });
  }); // No dependency array here, runs on every render for broad logging

  // Check login status on load
  useEffect(() => {
    console.log('--- Checking login status on initial load ---');
    const token = localStorage.getItem('authToken');
    const username = localStorage.getItem('username');
    const userId = localStorage.getItem('userId');

    if (token && username && userId) {
      setIsLoggedIn(true);
      setCurrentUsername(username);
      setCurrentUserId(userId);
      setCurrentView('chat'); // Go to chat if already logged in
      showAlert(`Welcome back, ${username}!`, true);
      console.log('Initial load: Logged in and set to chat view.');
    } else {
      setIsLoggedIn(false);
      setCurrentView('auth');
      console.log('Initial load: Not logged in, set to auth view.');
    }
  }, []); // Run only once on component mount

  const handleLoginSuccess = (username, userId) => {
    console.log('handleLoginSuccess triggered:', { username, userId });
    setIsLoggedIn(true);
    setCurrentUsername(username);
    setCurrentUserId(userId);
    setCurrentView('chat'); // Switch to chat view after successful login
    console.log('Login success: State updated, navigating to chat view.');
  };

  const handleLogout = () => {
    console.log('handleLogout triggered.');
    setIsLoggedIn(false);
    setCurrentUsername(null);
    setCurrentUserId(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    showAlert('You have been logged out.', true);
    setCurrentView('auth'); // Go back to auth view
    console.log('Logout: State reset, navigating to auth view.');
  };

  const handleNavClick = (view) => {
    console.log(`Navigation click: Trying to go to ${view} view.`);
    if (!isLoggedIn && view !== 'auth') {
      showAlert('Please log in to access this feature.', false);
      setCurrentView('auth'); // Force to auth view if not logged in
      console.log('Nav click: Not logged in, forced to auth view.');
    } else {
      setCurrentView(view);
      console.log(`Nav click: Changed view to ${view}.`);
    }
  };


  const renderView = () => {
    // Removed cardClasses, headingClasses, paragraphClasses, buttonClasses
    // as they are now defined within the specific components or are not needed in this App.js context.
    switch (currentView) {
      case 'auth':
        return <AuthForm onLoginSuccess={handleLoginSuccess} showAlert={showAlert} />;
      case 'chat':
        // FIX: Render the ChatView component directly here
        return <ChatView showAlert={showAlert} />;
      case 'profile':
        return <ProfileView username={currentUsername} showAlert={showAlert} />;
      case 'moodTrends':
        return (
          <div className="w-full flex justify-center">
              <MoodTrendsView showAlert={showAlert} />
          </div>
        );
      default:
        return <AuthForm onLoginSuccess={handleLoginSuccess} showAlert={showAlert} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#1A1A2E] text-[#E0E0E0]">
      {/* Header */}
      <header className="bg-[#16213E] text-[#F0F0F0] p-4 text-center shadow-lg">
        <h1 className="text-3xl font-semibold mb-2 text-[#00ADB5]">My AI Therapist</h1>
        <nav className="flex justify-center gap-6">
          {isLoggedIn ? (
            <>
              <button onClick={() => handleNavClick('chat')} className="text-[#E0E0E0] hover:text-[#FF69B4] hover:bg-[#1A1A2E] px-3 py-1 rounded transition-all duration-300 font-medium transform hover:scale-105">Chat</button>
              <button onClick={() => handleNavClick('profile')} className="text-[#E0E0E0] hover:text-[#FF69B4] hover:bg-[#1A1A2E] px-3 py-1 rounded transition-all duration-300 font-medium transform hover:scale-105">Profile</button>
              <button onClick={() => handleNavClick('moodTrends')} className="text-[#E0E0E0] hover:text-[#FF69B4] hover:bg-[#1A1A2E] px-3 py-1 rounded transition-all duration-300 font-medium transform hover:scale-105">Mood Trends</button>
              <button onClick={handleLogout} className="text-[#FF69B4] hover:text-[#F0F0F0] hover:bg-[#1A1A2E] px-3 py-1 rounded transition-all duration-300 font-medium transform hover:scale-105">Logout</button>
            </>
          ) : (
            <button onClick={() => handleNavClick('auth')} className="text-[#E0E0E0] hover:text-[#FF69B4] hover:bg-[#1A1A2E] px-3 py-1 rounded transition-all duration-300 font-medium transform hover:scale-105">Login/Register</button>
          )}
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-8">
        {renderView()}
      </main>

      {/* Footer */}
      <footer className="bg-[#16213E] text-[#888888] p-4 text-center text-sm mt-8 shadow-md">
        <p>&copy; 2025 AI Mental Health Chatbot Team. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;