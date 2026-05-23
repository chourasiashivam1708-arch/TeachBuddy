import React, { useState } from 'react';

export default function Settings() {
  // Simple state toggles for our "Opt-In" power-ups
  const [notifications, setNotifications] = useState(true);
  const [notesModule, setNotesModule] = useState(false);
  const [aiWorksheet, setAiWorksheet] = useState(false);

  const handleLogout = () => {
    alert("Logging out of TeachBuddy...");
  };

  return (
    <div className="pb-24">
      
      {/* --- HEADER --- */}
      <div className="bg-blue-600 text-white p-4 rounded-b-2xl shadow-md mb-4">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-blue-100 text-sm">Profile & App Preferences</p>
      </div>

      <div className="px-4 space-y-6">

        {/* --- PROFILE SECTION --- */}
        <section>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Teacher Profile</h2>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
              SC
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Shivam Chourasia</h3>
              <p className="text-slate-500 text-sm">LNCT Academy, Bhopal</p>
              <button className="text-blue-600 text-sm font-semibold mt-1 hover:underline">
                Edit Profile
              </button>
            </div>
          </div>
        </section>

        {/* --- APP PREFERENCES --- */}
        <section>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Preferences</h2>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            
            {/* Notification Toggle */}
            <div className="p-4 flex justify-between items-center border-b border-slate-100">
              <div>
                <p className="font-bold text-slate-800">Push Notifications</p>
                <p className="text-slate-500 text-xs">Daily reminders for pending tasks</p>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? 'bg-blue-500' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${notifications ? 'translate-x-6' : 'translate-x-0'}`}></span>
              </button>
            </div>

            {/* Password Change */}
            <div className="p-4 flex justify-between items-center cursor-pointer hover:bg-slate-50 transition-colors">
              <div>
                <p className="font-bold text-slate-800">Change Password</p>
                <p className="text-slate-500 text-xs">Update your security credentials</p>
              </div>
              <span className="text-slate-400">➔</span>
            </div>

          </div>
        </section>

        {/* --- POWER-UPS (Feature Creep Prevention) --- */}
        <section>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Power-Ups (Beta)</h2>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            
            {/* Notes Organizer */}
            <div className="p-4 flex justify-between items-center border-b border-slate-100">
              <div>
                <p className="font-bold text-slate-800">Notes Organizer</p>
                <p className="text-slate-500 text-xs">Enable the lesson planning tab</p>
              </div>
              <button 
                onClick={() => setNotesModule(!notesModule)}
                className={`w-12 h-6 rounded-full transition-colors relative ${notesModule ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${notesModule ? 'translate-x-6' : 'translate-x-0'}`}></span>
              </button>
            </div>

            {/* AI Worksheet Generator */}
            <div className="p-4 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-800">AI Worksheets</p>
                <p className="text-slate-500 text-xs">Auto-generate practice questions</p>
              </div>
              <button 
                onClick={() => setAiWorksheet(!aiWorksheet)}
                className={`w-12 h-6 rounded-full transition-colors relative ${aiWorksheet ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${aiWorksheet ? 'translate-x-6' : 'translate-x-0'}`}></span>
              </button>
            </div>

          </div>
        </section>

        {/* --- LOGOUT --- */}
        <button 
          onClick={handleLogout}
          className="w-full bg-rose-50 text-rose-600 font-bold py-4 rounded-xl shadow-sm transition-colors hover:bg-rose-100 text-lg"
        >
          Log Out
        </button>

      </div>
    </div>
  );
}