import React from 'react';
import { useProgress } from '../hooks/useProgress';
import { SYLLABUS } from '../data/syllabus';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  Trophy, 
  Target, 
  BookOpen, 
  Clock,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const ProgressDashboard: React.FC = () => {
  const { progress } = useProgress();

  if (!progress.selectedClass || !progress.selectedStream) {
    return null;
  }

  const subjects = SYLLABUS[progress.selectedClass][progress.selectedStream];
  
  // Calculate subject-wise progress
  const subjectData = subjects.map(subj => {
    const total = subj.chapters.length;
    const completed = subj.chapters.filter(c => progress.completedChapters.includes(c.id)).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return {
      name: subj.name,
      completed,
      total,
      percentage
    };
  });

  // Calculate overall stats
  const totalChapters = subjectData.reduce((acc, curr) => acc + curr.total, 0);
  const totalCompleted = subjectData.reduce((acc, curr) => acc + curr.completed, 0);
  const overallPercentage = totalChapters > 0 ? Math.round((totalCompleted / totalChapters) * 100) : 0;

  // Quiz stats
  const quizEntries = Object.values(progress.quizScores);
  const avgQuizScore = quizEntries.length > 0 
    ? Math.round((quizEntries.reduce((acc, curr) => acc + (curr.score / curr.total), 0) / quizEntries.length) * 100)
    : 0;

  const COLORS = ['#f97316', '#fb7185', '#6366f1', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-10 pb-20">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Overall Progress', value: `${overallPercentage}%`, icon: Target, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: 'Chapters Done', value: `${totalCompleted}/${totalChapters}`, icon: BookOpen, color: 'text-rose-500', bg: 'bg-rose-500/10' },
          { label: 'Avg Quiz Score', value: `${avgQuizScore}%`, icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Quizzes Taken', value: quizEntries.length, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className={stat.color} size={24} />
            </div>
            <p className="text-zinc-500 text-sm font-medium">{stat.label}</p>
            <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Subject Progress Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="text-orange-500" size={20} />
              Subject-wise Progress
            </h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData} layout="vertical" margin={{ left: 40, right: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#71717a" 
                  fontSize={12} 
                  width={100}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                  itemStyle={{ color: '#f97316' }}
                />
                <Bar dataKey="percentage" radius={[0, 4, 4, 0]} barSize={20}>
                  {subjectData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Activity / Bookmarks */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <BookOpen className="text-rose-500" size={20} />
            Bookmarked Chapters
          </h3>
          <div className="space-y-4">
            {progress.bookmarks.length === 0 ? (
              <div className="text-center py-10 text-zinc-500">
                No bookmarks yet. Start studying to save chapters!
              </div>
            ) : (
              progress.bookmarks.slice(0, 5).map((id) => {
                // Find chapter details
                let chapterName = '';
                let subjectName = '';
                let subjectId = '';
                
                subjects.forEach(s => {
                  const chap = s.chapters.find(c => c.id === id);
                  if (chap) {
                    chapterName = chap.title;
                    subjectName = s.name;
                    subjectId = s.id;
                  }
                });

                return (
                  <Link
                    key={id}
                    to={`/chapter/${progress.selectedClass}/${progress.selectedStream}/${subjectId}/${id}`}
                    className="flex items-center justify-between p-4 bg-zinc-800/30 rounded-2xl hover:bg-zinc-800/50 transition-all group"
                  >
                    <div>
                      <h4 className="text-white font-medium group-hover:text-orange-500 transition-colors">{chapterName}</h4>
                      <p className="text-xs text-zinc-500 mt-1">{subjectName}</p>
                    </div>
                    <ChevronRight className="text-zinc-600 group-hover:text-white transition-colors" size={18} />
                  </Link>
                );
              })
            )}
          </div>
        </motion.div>
      </div>

      {/* Quiz History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl"
      >
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <Trophy className="text-emerald-500" size={20} />
          Recent Quiz Performance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(progress.quizScores).length === 0 ? (
            <div className="col-span-full text-center py-10 text-zinc-500">
              Take your first quiz to see your performance here!
            </div>
          ) : (
            Object.entries(progress.quizScores)
              .sort((a, b) => new Date(b[1].date).getTime() - new Date(a[1].date).getTime())
              .slice(0, 6)
              .map(([id, data]) => {
                let chapterName = '';
                subjects.forEach(s => {
                  const chap = s.chapters.find(c => c.id === id);
                  if (chap) chapterName = chap.title;
                });

                const percentage = Math.round((data.score / data.total) * 100);
                
                return (
                  <div key={id} className="p-5 bg-zinc-800/30 rounded-2xl border border-zinc-800/50">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-sm font-bold text-white line-clamp-1">{chapterName}</h4>
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                        percentage >= 80 ? 'bg-emerald-500/10 text-emerald-500' :
                        percentage >= 50 ? 'bg-orange-500/10 text-orange-500' :
                        'bg-rose-500/10 text-rose-500'
                      }`}>
                        {percentage}%
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-zinc-500">
                      <span>{data.score}/{data.total} Correct</span>
                      <span>{new Date(data.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })
          )}
        </div>
      </motion.div>
    </div>
  );
};
