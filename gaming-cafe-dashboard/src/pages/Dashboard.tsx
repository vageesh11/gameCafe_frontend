export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-4xl font-bold text-white">
          Dashboard
        </h2>
        <p className="text-gray-400 mt-1">
          Live overview of your gaming café
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Active PCs"
          value="12 / 20"
          color="from-cyan-400 to-blue-500"
        />
        <StatCard
          title="Live Sessions"
          value="8"
          color="from-green-400 to-emerald-500"
        />
        <StatCard
          title="Today's Revenue"
          value="₹4,200"
          color="from-purple-400 to-pink-500"
        />
      </div>
    </div>
  )
}

interface StatCardProps {
  title: string
  value: string
  color: string
}

function StatCard({ title, value, color }: StatCardProps) {
  return (
    <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl">
      <div
        className={`absolute inset-0 bg-gradient-to-r ${color} opacity-10 rounded-2xl`}
      />

      <p className="relative text-gray-400 text-sm">
        {title}
      </p>
      <h3 className="relative text-3xl font-bold text-white mt-2">
        {value}
      </h3>
    </div>
  )
}
