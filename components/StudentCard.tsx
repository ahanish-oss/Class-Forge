
import React from 'react';
import { Student, StudentStatus } from '../types';
import { Calendar, CheckCircle2, ChevronRight } from 'lucide-react';

interface StudentCardProps {
  student: Student;
  onClick: () => void;
}

const StudentCard: React.FC<StudentCardProps> = ({ student, onClick }) => {
  const approvalRate = student.totalIdeas > 0 
    ? Math.round((student.approvedIdeas / student.totalIdeas) * 100) 
    : 0;

  return (
    <div 
      onClick={onClick}
      className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-300 hover:shadow-sm transition-all cursor-pointer group flex flex-col justify-between"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            {student.avatar ? (
              <img src={student.avatar} alt={student.name} className="w-12 h-12 rounded-full object-cover border border-slate-100" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-semibold border border-slate-200">
                {student.name.split(' ').map(n => n[0]).join('')}
              </div>
            )}
            <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${student.status === StudentStatus.ACTIVE ? 'bg-emerald-500' : 'bg-slate-300'}`} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{student.name}</h3>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">{student.studentId}</p>
          </div>
        </div>
        <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-400 transition-all" />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Department</span>
          <span className="text-slate-900 font-medium">{student.department}</span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Total Ideas</p>
            <p className="text-lg font-bold text-slate-900">{student.totalIdeas}</p>
          </div>
          <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Approval</p>
            <p className="text-lg font-bold text-slate-900">{approvalRate}%</p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-500">
          <Calendar size={14} />
          <span>Last active: {student.lastActivityDate}</span>
        </div>
        <span className={`px-2 py-0.5 rounded-full font-medium ${
          student.status === StudentStatus.ACTIVE ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
        }`}>
          {student.status}
        </span>
      </div>
    </div>
  );
};

export default StudentCard;
