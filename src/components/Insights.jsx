import React from 'react';

export default function Insights() {
  // 1. DUMMY DATA: The backend would automatically calculate these metrics.
  const classStats = {
    attendanceAvg: '84%',
    testAvg: '72%',
    hwCompletion: '88%'
  };

  const defaulters = [
    { id: 1, roll: '101', name: 'Rahul Verma', issue: 'Low Attendance (65%)', severity: 'high' },
    { id: 5, roll: '105', name: 'Karan Patel', issue: 'Failed Unit Test 2', severity: 'medium' },
    { id: 7, roll: '107', name: 'Neha Gupta', issue: 'Homework not submitted 3x', severity: 'medium' }
  ];

  const handleExport = () => {
    alert("Downloading Monthly Report (PDF/CSV)...");
  };

  return (
    <div className="pb-24">
      
      {/* --- HEADER --- */}
      <div className="bg-blue-600 text-white p-4 rounded-b-2xl shadow-md mb-4">
        <h1 className="text-2xl font-bold">Class Insights</h1>
        <p className="text-blue-100 text-sm">Class 8A Analytics & Alerts</p>
      </div>

      {/* --- QUICK STATS GRID --- */}
      <div className="px-4 mb-6 grid grid-cols-3 gap-3">
        <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase mb-1">Attendance</p>
          <p className="text-xl font-black text-slate-800">{classStats.attendanceAvg}</p>
        </div>
        <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase mb-1">Avg Score</p>
          <p className="text-xl font-black text-slate-800">{classStats.testAvg}</p>
        </div>
        <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 text-center">
          <p className="text-slate-400 text-xs font-bold uppercase mb-1">HW Done</p>
          <p className="text-xl font-black text-emerald-600">{classStats.hwCompletion}</p>
        </div>
      </div>

      {/* --- DEFAULTERS LIST (Needs Attention) --- */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
          <span>⚠️</span> Needs Attention
        </h2>
        
        <div className="space-y-3">
          {defaulters.map((student) => (
            <div key={student.id} className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-rose-500 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-800">{student.name} <span className="text-slate-400 text-sm font-normal">({student.roll})</span></p>
                <p className="text-rose-600 text-sm font-semibold mt-1">{student.issue}</p>
              </div>
              <button className="bg-slate-100 text-slate-600 px-3 py-2 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors">
                View
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* --- EXPORT ACTION --- */}
      <div className="px-4">
        <button 
          onClick={handleExport}
          className="w-full bg-white border-2 border-slate-200 text-slate-700 font-bold py-3 rounded-xl shadow-sm transition-colors hover:border-blue-500 flex justify-center items-center gap-2"
        >
          <span>📄</span> Download Monthly Report
        </button>
      </div>

    </div>
  );
}