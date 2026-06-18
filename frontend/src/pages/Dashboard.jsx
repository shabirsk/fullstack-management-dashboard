import { useState, useEffect } from 'react';
import { getAnalytics } from '../api/dashboard';
import StatsCard from '../components/StatsCard';
import { CategoryPieChart, StatusPieChart, MonthlyTrendChart } from '../components/AnalyticsCharts';
import { HiOutlineClipboardList, HiOutlineCheckCircle, HiOutlineClock, HiOutlinePlay } from 'react-icons/hi';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getAnalytics();
      setData(res.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  if (error) {
    return (
      <div className="error-state">
        <h3>Failed to load dashboard</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadAnalytics}>Retry</button>
      </div>
    );
  }

  const stats = data?.stats || {};

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to your management dashboard</p>
      </div>

      <div className="stats-grid">
        <StatsCard title="Total Records" value={stats.total || 0} icon={HiOutlineClipboardList} color="#6366f1" />
        <StatsCard title="Active Records" value={stats.active || 0} icon={HiOutlinePlay} color="#22c55e" />
        <StatsCard title="Completed Records" value={stats.completed || 0} icon={HiOutlineCheckCircle} color="#3b82f6" />
        <StatsCard title="Pending Records" value={stats.pending || 0} icon={HiOutlineClock} color="#f59e0b" />
      </div>

      <div className="charts-grid">
        <CategoryPieChart data={data?.category_distribution} />
        <StatusPieChart data={data?.status_distribution} />
      </div>

      <div className="charts-grid">
        <MonthlyTrendChart data={data?.monthly_trend} />
      </div>
    </div>
  );
}
