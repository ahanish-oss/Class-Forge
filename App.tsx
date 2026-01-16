
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import StudentCard from './components/StudentCard';
import StudentDetail from './components/StudentDetail';
import Overview from './components/Overview';
import { mockStudents } from './data/mockData';
import { Student, StudentStatus, FilterType, NavTab } from './types';
// Fixed missing 'Clock' import from lucide-react
import { Search, SlidersHorizontal, ChevronDown, Users, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('Dashboard');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('All');
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);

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

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <Overview 
            onStudentClick={(student) => setSelectedStudent(student)}
          />
        );
      
      case 'Students':
        return (
          <div className="animate-in fade-in duration-500">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Students</h1>
                <p className="text-slate-500 mt-1 font-medium">Monitor student participation and idea performance across the cohort.</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search students by name or ID..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 w-full md:w-80 shadow-sm transition-all"
                  />
                </div>

                <div className="relative">
                  <button 
                    onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
                  >
                    <SlidersHorizontal size={16} />
                    <span>{filter}</span>
                    <ChevronDown size={14} className={`transition-transform duration-200 ${isFilterMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isFilterMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-2 animate-in fade-in zoom-in-95 duration-150">
                      {(['All', 'Active', 'Submitted Ideas', 'No Submissions'] as FilterType[]).map((item) => (
                        <button
                          key={item}
                          onClick={() => {
                            setFilter(item);
                            setIsFilterMenuOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                            filter === item 
                              ? 'bg-indigo-50 text-indigo-700 font-bold' 
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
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

            {/* Student Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredStudents.length > 0 ? (
                filteredStudents.map(student => (
                  <StudentCard 
                    key={student.id} 
                    student={student} 
                    onClick={() => setSelectedStudent(student)}
                  />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Users size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">No students found</h3>
                  <p className="text-slate-500">Try adjusting your search or filters.</p>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4 text-slate-400">
              <Clock size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{activeTab} Page</h3>
            <p className="text-slate-500 mt-2 max-w-sm">This section is currently under development for the Enterprise release of ClassForge.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 relative min-h-screen">
        {renderContent()}

        {/* Backdrop for detail panel */}
        {selectedStudent && (
          <div 
            className="fixed inset-0 bg-slate-900/10 backdrop-blur-sm z-40 animate-in fade-in duration-300" 
            onClick={() => setSelectedStudent(null)}
          />
        )}

        {/* Side Detail Panel */}
        {selectedStudent && (
          <StudentDetail 
            student={selectedStudent} 
            onClose={() => setSelectedStudent(null)} 
          />
        )}
      </main>
    </div>
  );
};

export default App;
