import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend
} from "recharts";

const MonthlyOverview = () => {
  // Data derived from reference image image_95f623.png
  const data = [
    { month: "Jan", students: 200, dropped: 20 },
    { month: "Feb", students: 250, dropped: 40 },
    { month: "Mar", students: 300, dropped: 50 },
    { month: "Apr", students: 255, dropped: 60 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. TOP STAT CARDS (Image image_95f623.png style) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-600 p-6 rounded-xl text-white flex justify-between items-center shadow-lg transition hover:scale-105">
          <div>
            <p className="text-sm font-bold opacity-80 uppercase">Students</p>
            <h2 className="text-3xl font-black mt-1">255</h2>
          </div>
          <div className="bg-white/20 p-3 rounded-full">📊</div>
        </div>
        
        <div className="bg-orange-600 p-6 rounded-xl text-white flex justify-between items-center shadow-lg transition hover:scale-105">
          <div>
            <p className="text-sm font-bold opacity-80 uppercase">Teachers</p>
            <h2 className="text-3xl font-black mt-1">10</h2>
          </div>
          <div className="bg-white/20 p-3 rounded-full">📈</div>
        </div>

        <div className="bg-yellow-500 p-6 rounded-xl text-white flex justify-between items-center shadow-lg transition hover:scale-105">
          <div>
            <p className="text-sm font-bold opacity-80 uppercase">Left</p>
            <h2 className="text-3xl font-black mt-1">60</h2>
          </div>
          <div className="bg-white/20 p-3 rounded-full">📊</div>
        </div>

        <div className="bg-green-600 p-6 rounded-xl text-white flex justify-between items-center shadow-lg transition hover:scale-105">
          <div>
            <p className="text-sm font-bold opacity-80 uppercase">Groups</p>
            <h2 className="text-3xl font-black mt-1">26</h2>
          </div>
          <div className="bg-white/20 p-3 rounded-full">📈</div>
        </div>
      </div>

      {/* 2. MAIN CHART & TABLE CONTAINER */}
      <div className="bg-black rounded-[2rem] border border-white/10 shadow-2xl p-10">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-white font-black text-2xl tracking-tighter uppercase">Monthly Overview</h3>
        </div>

        {/* BAR CHART */}
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: "#94a3b8", fontSize: 14, fontWeight: 700 }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: "#94a3b8", fontSize: 14, fontWeight: 700 }} 
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  borderRadius: '16px', 
                  border: '1px solid #333',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' 
                }}
              />
              <Legend verticalAlign="top" align="center" iconType="rect" wrapperStyle={{ paddingBottom: '20px' }} />
              <Bar 
                dataKey="students" 
                fill="#ca6b24" 
                radius={[4, 4, 0, 0]} 
                name="Students" 
                barSize={100}
              />
              <Bar 
                dataKey="dropped" 
                fill="#91143c" 
                radius={[4, 4, 0, 0]} 
                name="Dropped" 
                barSize={100}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* DATA TABLE (Image image_95f623.png style) */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/5 bg-[#0a0a0a]">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#111] text-[#94a3b8] text-xs font-black uppercase tracking-widest border-b border-white/5">
                <th className="px-6 py-4">Month</th>
                <th className="px-6 py-4">Students</th>
                <th className="px-6 py-4">Dropped</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.map((row) => (
                <tr key={row.month} className="text-white hover:bg-white/5 transition-colors">
                  <td className="px-6 py-5 font-bold">{row.month}</td>
                  <td className="px-6 py-5 font-bold">{row.students}</td>
                  <td className="px-6 py-5 font-bold text-red-500">{row.dropped}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MonthlyOverview;