import React, { useState } from 'react';

const API_BASE_URL = 'http://127.0.0.1:5000/api';

function AuthForm({ onLoginSuccess, showAlert }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');

  const handleRegister = async (event) => {
    event.preventDefault();

    if (!registerUsername || !registerPassword || !registerConfirmPassword) {
      showAlert('Please fill in all fields.', false);
      return;
    }

    if (registerPassword !== registerConfirmPassword) {
      showAlert('Passwords do not match.', false);
      return;
    }

    console.log('Attempting to register:', registerUsername);
    try {
      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: registerUsername, password: registerPassword })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert(data.message || 'Registration successful!', true);
        setIsRegistering(false);
        setLoginUsername(registerUsername);
        setRegisterUsername('');
        setRegisterPassword('');
        setRegisterConfirmPassword('');
      } else {
        showAlert(data.message || 'Registration failed. Please try again.', false);
      }
    } catch (error) {
      console.error('Registration API call failed:', error);
      showAlert('Network error or server unavailable during registration.', false);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!loginUsername || !loginPassword) {
      showAlert('Please enter both username and password.', false);
      return;
    }

    console.log('Attempting to login:', loginUsername);
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUsername, password: loginPassword })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('username', data.username);
        localStorage.setItem('userId', data.user_id);

        showAlert(data.message || `Welcome, ${data.username}!`, true);
        setLoginUsername('');
        setLoginPassword('');
        onLoginSuccess(data.username, data.user_id);
      } else {
        showAlert(data.message || 'Login failed. Invalid credentials.', false);
        setLoginPassword('');
      }
    } catch (error) {
      console.error('Login API call failed:', error);
      showAlert('Network error or server unavailable during login.', false);
    }
  };

  return (
    <div className="w-full max-w-md bg-dark-bg-secondary p-8 rounded-lg shadow-xl border border-accent-teal/20 transition-all duration-500 ease-in-out transform hover:scale-[1.01] hover:shadow-2xl"> {/* Dark card background, stronger shadow, subtle border and hover effect */}
      <h2 className="text-3xl font-bold text-center text-accent-teal mb-8">Welcome!</h2> {/* Sassy teal heading */}

      {/* Login Section */}
      {!isRegistering && (
        <div className="space-y-6"> {/* Increased spacing */}
          <h3 className="text-xl font-semibold text-center text-dark-text-lighter">Login</h3>
          <form onSubmit={handleLogin} className="flex flex-col gap-5"> {/* Increased gap */}
            <input
              type="text"
              placeholder="Username"
              className="p-3 bg-dark-bg-primary text-dark-text-light border border-dark-text-muted rounded-md
                         focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-accent-pink
                         transition duration-300 placeholder-dark-text-muted" // Dark input styling, pink focus
              value={loginUsername}
              onChange={(e) => setLoginUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 bg-dark-bg-primary text-dark-text-light border border-dark-text-muted rounded-md
                         focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-accent-pink
                         transition duration-300 placeholder-dark-text-muted" // Dark input styling, pink focus
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-accent-teal text-dark-text-lighter py-3 rounded-md font-semibold
                         hover:bg-accent-pink transition-all duration-300 ease-in-out
                         transform hover:scale-105 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-pink" // Teal button, sassy pink hover, pop effect
            >
              Login
            </button>
          </form>
          <p className="text-center text-sm mt-6 text-dark-text-muted">
            Don't have an account?{' '}
            <button
              onClick={() => setIsRegistering(true)}
              className="text-accent-teal hover:text-accent-pink hover:underline focus:outline-none transition-colors duration-300 font-medium" // Teal link, sassy pink hover
            >
              Register here
            </button>
          </p>
        </div>
      )}

      {/* Register Section */}
      {isRegistering && (
        <div className="space-y-6"> {/* Increased spacing */}
          <h3 className="text-xl font-semibold text-center text-dark-text-lighter">Register</h3>
          <form onSubmit={handleRegister} className="flex flex-col gap-5"> {/* Increased gap */}
            <input
              type="text"
              placeholder="Username"
              className="p-3 bg-dark-bg-primary text-dark-text-light border border-dark-text-muted rounded-md
                         focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-accent-pink
                         transition duration-300 placeholder-dark-text-muted"
              value={registerUsername}
              onChange={(e) => setRegisterUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="p-3 bg-dark-bg-primary text-dark-text-light border border-dark-text-muted rounded-md
                         focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-accent-pink
                         transition duration-300 placeholder-dark-text-muted"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="p-3 bg-dark-bg-primary text-dark-text-light border border-dark-text-muted rounded-md
                         focus:outline-none focus:ring-2 focus:ring-accent-pink focus:border-accent-pink
                         transition duration-300 placeholder-dark-text-muted"
              value={registerConfirmPassword}
              onChange={(e) => setRegisterConfirmPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-accent-pink text-dark-text-lighter py-3 rounded-md font-semibold
                         hover:bg-accent-teal transition-all duration-300 ease-in-out
                         transform hover:scale-105 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-pink" // Sassy pink button, teal hover, pop effect
            >
              Register
            </button>
          </form>
          <p className="text-center text-sm mt-6 text-dark-text-muted">
            Already have an account?{' '}
            <button
              onClick={() => setIsRegistering(false)}
              className="text-accent-teal hover:text-accent-pink hover:underline focus:outline-none transition-colors duration-300 font-medium"
            >
              Login here
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

export default AuthForm;