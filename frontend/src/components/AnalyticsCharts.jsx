import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState, useEffect } from 'react';

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#84cc16'];
const STATUS_COLORS = { active: '#22c55e', completed: '#6366f1', pending: '#f59e0b' };

function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return width;
}

function getPieRadius(w) {
  if (w < 320) return { outer: 60, inner: 36 };
  if (w < 376) return { outer: 70, inner: 42 };
  if (w < 480) return { outer: 80, inner: 48 };
  if (w < 640) return { outer: 90, inner: 54 };
  return { outer: 100, inner: 60 };
}

function getChartHeight(w) {
  if (w < 320) return 180;
  if (w < 376) return 200;
  if (w < 480) return 220;
  if (w < 640) return 250;
  return 300;
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label || payload[0].name}</p>
        <p className="chart-tooltip-value">{payload[0].value} records</p>
      </div>
    );
  }
  return null;
}

export function CategoryPieChart({ data }) {
  const windowWidth = useWindowWidth();
  const { outer, inner } = getPieRadius(windowWidth);

  if (!data || data.length === 0) {
    return <div className="chart-empty">No category data</div>;
  }
  
  return (
    <div className="chart-container">
      <h4>Category Distribution</h4>
      <ResponsiveContainer width="100%" height={getChartHeight(windowWidth)}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={outer}
            innerRadius={inner}
            paddingAngle={3}
          >
            {data.map((entry, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StatusPieChart({ data }) {
  const windowWidth = useWindowWidth();
  const { outer, inner } = getPieRadius(windowWidth);

  if (!data || data.length === 0) {
    return <div className="chart-empty">No status data</div>;
  }
  
  return (
    <div className="chart-container">
      <h4>Status Distribution</h4>
      <ResponsiveContainer width="100%" height={getChartHeight(windowWidth)}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            outerRadius={outer}
            innerRadius={inner}
            paddingAngle={3}
          >
            {data.map((entry) => (
              <Cell key={entry.status} fill={STATUS_COLORS[entry.status] || '#94a3b8'} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MonthlyTrendChart({ data }) {
  const windowWidth = useWindowWidth();
  const isTiny = windowWidth < 376;
  const isVeryTiny = windowWidth < 320;
  const isSingleDataPoint = data && data.length === 1;

  if (!data || data.length === 0) {
    return <div className="chart-empty">No trend data</div>;
  }
  
  return (
    <div className="chart-container chart-full">
      <h4>Monthly Record Creation Trend</h4>
      <ResponsiveContainer width="100%" height={getChartHeight(windowWidth)}>
        <BarChart 
          data={data} 
          margin={{
            top: 5,
            right: isTiny ? 5 : 20,
            left: isSingleDataPoint ? 40 : isVeryTiny ? 5 : isTiny ? -10 : 0,
            bottom: 5
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: isTiny ? 10 : 12 }}
            interval={isVeryTiny ? 'preserveStartEnd' : 0}
          />
          <YAxis 
            allowDecimals={false} 
            tick={{ fontSize: isTiny ? 10 : 12 }} 
            width={isVeryTiny ? 24 : 30} 
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="count" 
            fill="#6366f1" 
            radius={[4, 4, 0, 0]} 
            barSize={isSingleDataPoint ? 40 : undefined}
            isAnimationActive={true}
          />
        </BarChart>
      </ResponsiveContainer>
      {isSingleDataPoint && (
        <p className="chart-single-data-hint">
          More data will appear as records are created across additional months.
        </p>
      )}
    </div>
  );
}
