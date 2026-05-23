import React, { useState } from 'react';

export default function StudentDirectory() {
  // 1. DUMMY DATA: We've expanded the student data to include holistic metrics
  const students = [
    { id: 1, roll: '101', name: 'Rahul Verma', attendance: '65%', grade: 'C', parent: '+91 9876543210' },
    { id: 2, roll: '102', name: 'Priya Singh', attendance: '92%', grade: 'A', parent: '+91 9876543211' },
    { id: 3, roll: '103', name: 'Amit Kumar', attendance: '88%', grade: 'B', parent: '+91 9876543212' },
    { id: 4, roll: '104', name: 'Sneha Sharma', attendance: '95%', grade: 'A', parent: '+91 9876543213' },
    { id: 5, roll: '105', name: 'Karan Patel', attendance: '74%', grade: 'C', parent: '+91 9876543214' },
  ];

  // 2. STATE: This remembers what the teacher is typing in the search box
  const [searchTerm, setSearchTerm] = useState('');

  // 3. FILTER LOGIC: This creates a new list matching the search text
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.roll.includes(searchTerm)
  );

  return (
    <div className="pb-24">
      
      {/* --- HEADER --- */}
      <div className="bg-blue-600 text-white p-4 rounded-b-2xl shadow-md mb-4">
        <h1 className="text-2xl font-bold">Student Directory</h1>
        <p className="text-blue-100 text-sm">Search and view holistic profiles</p>
      </div>

      {/* --- SEARCH BAR --- */}
      <div className="px-4 mb-4">
        <input 
          type="text" 
          placeholder="Search by name or roll number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-3 rounded-xl border border-slate-200 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
        />
      </div>

      {/* --- STUDENT PROFILES --- */}
      <div className="px-4 space-y-4">
        {filteredStudents.map(student => (
          <div key={student.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            
            {/* Top row: Name and Defaulter Badge */}
            <div className="flex justify-between items-center mb-3">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center font-bold text-sm">
                   {student.roll}
                 </div>
                 <span className="font-bold text-slate-800 text-lg">{student.name}</span>
               </div>
               
               {/* Magic UI: Automatically highlights weak students in Red */}
               {parseInt(student.attendance) < 75 && (
                  <span className="bg-rose-100 text-rose-600 text-xs font-bold px-2 py-1 rounded-full">
                    Defaulter
                  </span>
               )}
            </div>
            
            {/* Middle row: Quick Stats */}
            <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Attendance</p>
                <p className={`font-bold text-lg ${parseInt(student.attendance) < 75 ? 'text-rose-600' : 'text-slate-700'}`}>
                  {student.attendance}
                </p>
              </div>
              <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Avg Grade</p>
                <p className="font-bold text-lg text-slate-700">{student.grade}</p>
              </div>
            </div>
            
            {/* Bottom row: Contact Action */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <button className="w-full text-blue-600 font-semibold py-2 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors flex justify-center items-center gap-2">
                📞 Call Parent: {student.parent}
              </button>
            </div>

          </div>
        ))}
        
        {/* Fallback if search has no results */}
        {filteredStudents.length === 0 && (
          <p className="text-center text-slate-400 mt-8 font-medium">No students found matching "{searchTerm}".</p>
        )}
      </div>

    </div>
  );
}