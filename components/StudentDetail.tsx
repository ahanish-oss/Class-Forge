
import React from 'react';
import { Student, IdeaStatus } from '../types';
import { X, CheckCircle2, Clock, AlertCircle, FileText, ExternalLink } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface StudentDetailProps {
  student: Student;
  onClose: () => void;
}

const StudentDetail: React.FC<StudentDetailProps> = ({ student, onClose }) => {
  const chartData = [
    { name: 'Approved', value: student.approvedIdeas, color: '#10b981' },
    { name: 'Pending', value: student.pendingIdeas, color: '#f59e0b' },
    { name: 'Rejected', value: student.rejectedIdeas, color: '#ef4444' },
  ].filter(item => item.value > 0);

  const kpis = [
    { label: 'Total Ideas', value: student.totalIdeas, icon: FileText, color: 'indigo' },
    { label: 'Approved', value: student.approvedIdeas, icon: CheckCircle2, color: 'emerald' },
    { label: 'Pending Review', value: student.pendingIdeas, icon: Clock, color: 'amber' },
    { label: 'Rejected', value: student.rejectedIdeas, icon: AlertCircle, color: 'rose' },
  ];

  return (
    <div className="fixed inset-y-0 right-0 w-[500px] bg-white border-l border-slate-200 shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <h2 className="text-xl font-bold text-slate-900">Student Profile</h2>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {/* Profile Overview */}
        <div className="p-6 bg-slate-50/50">
          <div className="flex items-center gap-5 mb-6">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-sm">
              <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">{student.name}</h3>
              <p className="text-slate-500 font-medium">{student.program} in {student.department}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs px-2 py-0.5 bg-slate-200 text-slate-700 rounded-md font-bold">{student.studentId}</span>
                <span className="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded-md font-bold uppercase">{student.year}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-3 bg-${kpi.color}-50 text-${kpi.color}-600`}>
                  <kpi.icon size={18} />
                </div>
                <span className="text-3xl font-bold text-slate-900 leading-none">{kpi.value}</span>
                <span className="text-sm font-medium text-slate-500 mt-1">{kpi.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics Chart */}
        {student.totalIdeas > 0 && (
          <div className="p-6 border-b border-slate-100">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">Approval Distribution</h4>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-2">
              {chartData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-medium text-slate-600">{item.name} ({Math.round((item.value/student.totalIdeas)*100)}%)</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Ideas */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Recent Ideas</h4>
            <span className="text-xs font-medium text-indigo-600 cursor-pointer hover:underline">View all</span>
          </div>
          <div className="space-y-3">
            {student.recentIdeas.length > 0 ? (
              student.recentIdeas.map((idea) => (
                <div key={idea.id} className="p-4 rounded-xl border border-slate-200 hover:border-slate-300 transition-all flex items-center justify-between group">
                  <div className="flex flex-col">
                    <h5 className="font-semibold text-slate-900 text-sm group-hover:text-indigo-600 transition-colors">{idea.title}</h5>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] uppercase font-bold text-slate-400">{idea.domain}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-[10px] text-slate-500">{idea.submissionDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      idea.status === IdeaStatus.APPROVED ? 'bg-emerald-50 text-emerald-700' :
                      idea.status === IdeaStatus.PENDING ? 'bg-amber-50 text-amber-700' :
                      'bg-rose-50 text-rose-700'
                    }`}>
                      {idea.status}
                    </span>
                    <button className="p-1.5 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-lg">
                      <ExternalLink size={14} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <p className="text-sm text-slate-500">No submissions found</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
        <button className="flex-1 bg-white border border-slate-200 text-slate-700 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors">
          Download PDF Report
        </button>
        <button className="flex-1 bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
          Send Message
        </button>
      </div>
    </div>
  );
};

export default StudentDetail;
