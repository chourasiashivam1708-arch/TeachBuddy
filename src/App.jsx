import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import LiveClass from './components/LiveClass';
import StudentDirectory from './components/StudentDirectory';
import Insights from './components/Insights';
import Settings from './components/Settings';

function App() {
  // This state remembers which tab is active. It starts on 'home' by default.
  const [activeTab, setActiveTab] = useState('home');

  return (
    // pb-24 adds padding at the bottom so the nav bar doesn't cover up our text
    <div className="bg-slate-50 min-h-screen pb-24 font-sans text-slate-800">
      
      {/* --- MAIN CONTENT AREA --- */}
      <div className="p-4">
        
        {/* HOME TAB: Showing the LiveClass component */}
        {activeTab === 'home' && (
           <div className="-mx-4 -mt-4">
              <LiveClass />
           </div>
        )}
        
        {/* DIRECTORY TAB */}
            {activeTab === 'directory' && (
        <div className="-mx-4 -mt-4">
            <StudentDirectory />
        </div>
      )}

        {/* INSIGHTS TAB */}
      {activeTab === 'insights' && (
   <div className="-mx-4 -mt-4">
      <Insights />
   </div>
)}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
   <div className="-mx-4 -mt-4">
      <Settings />
   </div>
)}

      </div>

      {/* --- BOTTOM NAVIGATION BAR --- */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      
    </div>
  );
}

export default App;