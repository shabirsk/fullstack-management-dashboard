import { HiOutlineArrowTrendingUp } from 'react-icons/hi2';

export default function StatsCard({ title, value, icon: Icon, color }) {
  return (
    <div className="stats-card" style={{ borderLeftColor: color }}>
      <div className="stats-card-content">
        <p className="stats-card-title">{title}</p>
        <h3 className="stats-card-value">{value}</h3>
      </div>
      <div className="stats-card-icon" style={{ backgroundColor: color + '20', color }}>
        {Icon ? <Icon size={24} /> : <HiOutlineArrowTrendingUp size={24} />}
      </div>
    </div>
  );
}
