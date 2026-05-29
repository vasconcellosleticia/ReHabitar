import { TrendingUp } from 'lucide-react';

export default function StatCard({ label, value, icon: Icon, color, bgColor, trend }) {
  return (
    <div className={`rounded-2xl p-5 text-white relative overflow-hidden card-hover ${bgColor}`}>
      <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/10" />
      <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-white/5" />
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <Icon className="w-5 h-5 text-white" />
          </div>
          {trend && (
            <div className="flex items-center gap-1 text-xs bg-white/20 rounded-full px-2 py-1">
              <TrendingUp className="w-3 h-3" />
              {trend}
            </div>
          )}
        </div>
        <p className="text-3xl font-montserrat font-bold">{value}</p>
        <p className="text-sm text-white/80 mt-1">{label}</p>
      </div>
    </div>
  );
}