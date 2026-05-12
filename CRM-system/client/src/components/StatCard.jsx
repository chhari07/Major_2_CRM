const StatCard = ({ title, value, trend, icon, color }) => {
  const colorMap = {
    blue: "bg-blue-100 text-blue-600",
    orange: "bg-orange-100 text-orange-600",
    green: "bg-green-100 text-green-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{title}</p>
          <h3 className="text-2xl font-black text-gray-800 mt-1">{value}</h3>
          {trend && <p className="text-[10px] mt-2 font-bold text-green-500">{trend}</p>}
        </div>
        <div className={`p-3 rounded-xl ${colorMap[color] || "bg-indigo-100 text-indigo-600"}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;