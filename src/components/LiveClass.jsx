import React, { useState } from 'react';

export default function LiveClass() {
  // 1. DUMMY DATA: Since we don't have a database yet, we make a fake student list.
  const students = [
    { id: 1, roll: '101', name: 'Rahul Verma' },
    { id: 2, roll: '102', name: 'Priya Singh' },
    { id: 3, roll: '103', name: 'Amit Kumar' },
    { id: 4, roll: '104', name: 'Sneha Sharma' },
    { id: 5, roll: '105', name: 'Karan Patel' },
  ];

  // 2. STATES: We need to remember what view we are on, and the data being entered.
  const [activeView, setActiveView] = useState('attendance'); // 'attendance' or 'marks'
  
  // We keep track of attendance in a simple object where true = Present, false = Absent.
  // By default, let's pretend everyone is present (true).
  const [attendance, setAttendance] = useState({
    1: true, 2: true, 3: true, 4: true, 5: true
  });

  // 3. FUNCTIONS: What happens when a teacher taps a button?
  const toggleAttendance = (studentId) => {
    // We take the current attendance state, and flip the boolean for this specific student.
    setAttendance({
      ...attendance,
      [studentId]: !attendance[studentId]
    });
  };

  const handleSave = () => {
    if (activeView === 'attendance') {
      alert("Attendance Saved Successfully!");
      console.log("Saved Attendance Data:", attendance);
    } else {
      alert("Test Marks Saved Successfully!");
    }
  };

  return (
    <div className="pb-24"> {/* Padding so bottom nav doesn't cover the save button */}
      
      {/* --- HEADER --- */}
      <div className="bg-blue-600 text-white p-4 rounded-b-2xl shadow-md mb-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Class 8A</h1>
          <p className="text-blue-100 text-sm">Mathematics</p>
        </div>
        <div className="text-right">
          <p className="font-semibold">May 23</p>
          <p className="text-blue-100 text-sm">Friday</p>
        </div>
      </div>

      {/* --- THE TOGGLE TABS --- */}
      <div className="flex bg-slate-200 rounded-lg p-1 mx-4 mb-4">
        <button 
          onClick={() => setActiveView('attendance')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-colors ${activeView === 'attendance' ? 'bg-white text-blue-600 shadow' : 'text-slate-500'}`}
        >
          Attendance
        </button>
        <button 
          onClick={() => setActiveView('marks')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition-colors ${activeView === 'marks' ? 'bg-white text-blue-600 shadow' : 'text-slate-500'}`}
        >
          Test Marks
        </button>
      </div>

      {/* --- THE STUDENT LIST --- */}
      <div className="px-4 space-y-3">
        {students.map((student) => (
          <div key={student.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
            
            {/* Student Info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                {student.roll}
              </div>
              <span className="font-bold text-slate-700 text-lg">{student.name}</span>
            </div>

            {/* Dynamic Right Side (Changes based on active tab) */}
            <div>
              {activeView === 'attendance' ? (
                // Present/Absent Toggle Button
                <button
                  onClick={() => toggleAttendance(student.id)}
                  className={`px-5 py-2 rounded-full font-bold text-sm text-white transition-colors duration-200 ${attendance[student.id] ? 'bg-emerald-500' : 'bg-rose-500'}`}
                >
                  {attendance[student.id] ? 'Present' : 'Absent'}
                </button>
              ) : (
                // Number Input for Marks
                <input 
                  type="number" 
                  placeholder="/ 100"
                  className="w-20 bg-slate-50 border border-slate-200 text-center py-2 rounded-lg font-bold text-slate-700 outline-none focus:border-blue-500"
                />
              )}
            </div>

          </div>
        ))}
      </div>

      {/* --- STICKY SAVE BUTTON --- */}
      <div className="fixed bottom-20 left-0 w-full px-4">
        <button 
          onClick={handleSave}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-colors text-lg"
        >
          Save {activeView === 'attendance' ? 'Attendance' : 'Marks'}
        </button>
      </div>

    </div>
  );
}