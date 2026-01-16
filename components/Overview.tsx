
import React, { useState, useMemo } from 'react';
import { Users, Lightbulb, CheckCircle2, Clock, TrendingUp, ArrowUpRight, ArrowDownRight, ArrowLeft, Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { mockStudents } from '../data/mockData';
import { IdeaStatus, Student, StudentStatus, FilterType } from '../types';
import StudentCard from './StudentCard';

interface OverviewProps {
  onStudentClick: (student: Student) => void;
}

const Overview: React.FC<OverviewProps> = ({ onStudentClick }) => {
  const [viewMode, setViewMode] = useState<'default' | 'students'>('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);

  const totalStudents = mockStudents.length;
  const totalIdeas = mockStudents.reduce((acc, s) => acc + s.totalIdeas, 0);
  const pendingIdeas = mockStudents.reduce((acc, s) => acc + s.pendingIdeas, 0);
  const approvedIdeas = mockStudents.reduce((acc, s) => acc + s.approvedIdeas, 0);
  const approvalRate = totalIdeas > 0 ? Math.round((approvedIdeas / totalIdeas) * 100) : 0;

  const stats = [
    { label: 'Total Students', value: totalStudents, icon: Users, color: 'indigo', trend: '+12%', trendUp: true, clickable: true },
    { label: 'Ideas Submitted', value: totalIdeas, icon: Lightbulb, color: 'emerald', trend: '+18%', trendUp: true, clickable: false },
    { label: 'Pending Review', value: pendingIdeas, icon: Clock, color: 'amber', trend: '-5%', trendUp: false, clickable: false },
    { label: 'Approval Rate', value: `${approvalRate}%`, icon: CheckCircle2, color: 'blue', trend: '+2%', trendUp: true, clickable: false },
  ];

  const trendData = [
    { name: 'Mon', submissions: 4 },
    { name: 'Tue', submissions: 7 },
    { name: 'Wed', submissions: 5 },
    { name: 'Thu', submissions: 12 },
    { name: 'Fri', submissions: 8 },
    { name: 'Sat', submissions: 2 },
    { name: 'Sun', submissions: 3 },
  ];

  const departmentData = [
    { name: 'CS', ideas: 42 },
    { name: 'Engineering', ideas: 38 },
    { name: 'Business', ideas: 25 },
    { name: 'Design', ideas: 18 },
    { name: 'BioTech', ideas: 31 },
  ];

  const allRecentIdeas = mockStudents.flatMap(s => 
    s.recentIdeas.map(i => ({ ...i, studentName: s.name, avatar: s.avatar }))
  ).sort((a, b) => b.submissionDate.localeCompare(a.submissionDate)).slice(0, 5);

  const filteredStudents = useMemo(() => {
    return mockStudents.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            student.studentId.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = 
        filter === 'All' ? true :
        filter === 'Active' ? student.status === StudentStatus.ACTIVE :
        filter === 'Submitted Ideas' ? student.totalIdeas > 0 :
        filter === 'No Submissions' ? student.totalIdeas === 0 : true;

      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1 font-medium">Welcome back, Professor. Here's what's happening in ClassForge.</p>
        </div>
        {viewMode === 'students' && (
          <button 
            onClick={() => setViewMode('default')}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 hover:bg-white border border-transparent hover:border-slate-200 rounded-xl transition-all"
          >
            <ArrowLeft size={16} />
            Back to Overview
          </button>
        )}
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div 
            key={stat.label} 
            onClick={() => {
              if (stat.label === 'Total Students') {
                setViewMode(viewMode === 'students' ? 'default' : 'students');
              }
            }}
            className={`bg-white p-6 rounded-2xl border transition-all duration-200 shadow-sm ${
              stat.label === 'Total Students' 
                ? (viewMode === 'students' ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-slate-200 hover:border-indigo-300 hover:shadow-md cursor-pointer hover:scale-[1.02]')
                : 'border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon size={20} />
              </div>
              <div className={`flex items-center gap-0.5 text-xs font-bold ${stat.trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                {stat.trend}
                {stat.trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              </div>
            </div>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      {viewMode === 'default' ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Main Chart */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Submission Trend</h3>
                  <p className="text-xs text-slate-500 font-medium">Daily idea submissions over the last 7 days</p>
                </div>
                <select className="bg-slate-50 border border-slate-200 text-xs font-semibold rounded-lg px-3 py-1.5 focus:outline-none">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    />
                    <Area type="monotone" dataKey="submissions" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorSub)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Breakdown by Dept */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Department Engagement</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentData} layout="vertical" margin={{ left: -20 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 500, fill: '#64748b'}} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                    />
                    <Bar dataKey="ideas" radius={[0, 4, 4, 0]} barSize={24}>
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? '#4f46e5' : '#cbd5e1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-50">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <TrendingUp size={14} className="text-emerald-500" />
                  <span>Computer Science leading with 42 ideas</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
                <button className="text-xs font-bold text-indigo-600 hover:underline uppercase tracking-wider">Review Queue</button>
              </div>
              <div className="space-y-4">
                {allRecentIdeas.map((idea, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full border border-slate-200 overflow-hidden">
                        <img src={idea.avatar} alt={idea.studentName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{idea.title}</h4>
                        <p className="text-xs text-slate-500">Submitted by <span className="font-semibold">{idea.studentName}</span> • {idea.submissionDate}</p>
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
                      <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                        <ArrowUpRight size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-indigo-600 p-6 rounded-2xl shadow-lg text-white flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                  <TrendingUp size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Innovation Sprint</h3>
                <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                  You're currently in the middle of the 'Q2 Sustainability Challenge'. 
                  85% of your cohort has submitted at least one idea.
                </p>
              </div>
              <button className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl hover:bg-indigo-50 transition-colors shadow-md">
                View Sprint Progress
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Cohort Members</h3>
              <p className="text-sm text-slate-500 font-medium">Quickly find and monitor student performance</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 w-full md:w-64 transition-all"
                />
              </div>
              <div className="relative">
                <button 
                  onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-white transition-all"
                >
                  <SlidersHorizontal size={16} />
                  <span>{filter}</span>
                  <ChevronDown size={14} className={isFilterMenuOpen ? 'rotate-180' : ''} />
                </button>
                {isFilterMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-2">
                    {(['All', 'Active', 'Submitted Ideas', 'No Submissions'] as FilterType[]).map((item) => (
                      <button
                        key={item}
                        onClick={() => {
                          setFilter(item);
                          setIsFilterMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                          filter === item ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredStudents.length > 0 ? (
              filteredStudents.map(student => (
                <StudentCard 
                  key={student.id} 
                  student={student} 
                  onClick={() => onStudentClick(student)}
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white border border-dashed border-slate-200 rounded-2xl">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Users size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">No students found</h3>
                <p className="text-slate-500">Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Overview;
