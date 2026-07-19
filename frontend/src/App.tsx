import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white py-4">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold">ARC - Activity Rep Counter</h1>
          <p className="text-blue-100">Group fitness challenges with real-time rep counting</p>
        </div>
      </header>

      <main className="container mx-auto py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature Cards */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-2">📹 Real-time Counter</h2>
            <p className="text-gray-600">Uses your camera to count pushups, pullups, and more automatically</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-2">👥 Group Challenges</h2>
            <p className="text-gray-600">Invite friends and compete together with shared daily goals</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-2">🏋️ Smart Penalties</h2>
            <p className="text-gray-600">Miss your goal? Do half the reps the next day for accountability</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-2">⏰ Custom Reminders</h2>
            <p className="text-gray-600">Get daily reminders at the time your group chooses</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-2">📊 Live Progress</h2>
            <p className="text-gray-600">See in real-time how far each team member is with their reps</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-2">🏆 Leaderboards</h2>
            <p className="text-gray-600">Track stats and celebrate achievements with your group</p>
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white text-center py-4 mt-8">
        <p>ARC © 2024 - Let's build something great together! 💪</p>
      </footer>
    </div>
  );
}

export default App;
