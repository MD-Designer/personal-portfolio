
const Dashboard = () => {
  const stats = [
    {
      title: "Total Users",
      value: "1,240",
      change: "+12.5%",
      icon: "👥",
      color: "text-sky-500 dark:text-sky-400",
      bg: "bg-sky-500/10",
    },
    {
      title: "Total Products",
      value: "856",
      change: "+8.2%",
      icon: "📦",
      color: "text-violet-500 dark:text-violet-400",
      bg: "bg-violet-500/10",
    },
    {
      title: "Total Orders",
      value: "342",
      change: "+5.4%",
      icon: "🛒",
      color: "text-emerald-500 dark:text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Total Revenue",
      value: "$12,450",
      change: "+18.6%",
      icon: "💰",
      color: "text-amber-500 dark:text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="mt-4 space-y-8">

      {/* Dashboard Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-slate-400">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {stats.map((item) => (
          <div
            key={item.title}
            className="
              bg-white border border-gray-200
              dark:bg-slate-800/80 dark:border-slate-700/70
              rounded-xl p-5
              hover:border-sky-400 dark:hover:border-sky-500/50
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <div className="flex items-center justify-between">

              <span className="text-sm text-gray-500 dark:text-slate-400">
                {item.title}
              </span>

              <div
                className={`${item.bg} ${item.color} w-11 h-11 rounded-lg flex items-center justify-center text-xl`}
              >
                {item.icon}
              </div>

            </div>

            <div className="mt-5 flex items-end justify-between">

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {item.value}
              </h2>

              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {item.change}
              </span>

            </div>

            <p className="text-xs text-gray-400 dark:text-slate-500 mt-2">
              Compared to last month
            </p>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Dashboard;
