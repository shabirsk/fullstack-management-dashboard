import { useState, useEffect } from 'react';
import { getAnalytics } from '../api/dashboard';
import { CategoryPieChart, StatusPieChart, MonthlyTrendChart } from '../components/AnalyticsCharts';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Analytics() {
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

  if (loading) return <LoadingSpinner text="Loading analytics..." />;

  if (error) {
    return (
      <div className="error-state">
        <h3>Failed to load analytics</h3>
        <p>{error}</p>
        <button className="btn btn-primary" onClick={loadAnalytics}>Retry</button>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Deep dive into your data</p>
      </div>

      <div className="analytics-summary">
        <div className="summary-card">
          <span className="summary-label">Total Records Analyzed</span>
          <span className="summary-value">{data?.stats?.total || 0}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Categories</span>
          <span className="summary-value">{data?.category_distribution?.length || 0}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Active Rate</span>
          <span className="summary-value">
            {data?.stats?.total
              ? Math.round((data.stats.active / data.stats.total) * 100) + '%'
              : '0%'}
          </span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Completion Rate</span>
          <span className="summary-value">
            {data?.stats?.total
              ? Math.round((data.stats.completed / data.stats.total) * 100) + '%'
              : '0%'}
          </span>
        </div>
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
