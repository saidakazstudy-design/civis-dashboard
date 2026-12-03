import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

function App() {
  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/metrics')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network error while fetching civic data');
        }
        return response.json();
      })
      .then((data) => {
        setMetrics(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={styles.center}>Loading NYC municipal data...</div>;
  if (error) return <div style={styles.center}>Error: {error}. Make sure the FastAPI backend is running!</div>;

  const totalRequests = metrics.reduce((sum, item) => sum + item.requests, 0);
  const avgResponse = (
    metrics.reduce((sum, item) => sum + item.response_hours, 0) / metrics.length
  ).toFixed(1);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>NYC 311 Civic Infrastructure Analytics</h1>
        <p style={styles.subtitle}>
          Municipal Service Response Time &amp; Request Volume Analysis Across Manhattan Districts
        </p>
      </header>

      {/* Key Performance Indicators */}
      <div style={styles.kpiGrid}>
        <div style={styles.card}>
          <span style={styles.cardLabel}>Total 311 Service Requests</span>
          <strong style={styles.cardValue}>{totalRequests.toLocaleString()}</strong>
        </div>
        <div style={styles.card}>
          <span style={styles.cardLabel}>Average Response Time</span>
          <strong style={styles.cardValue}>{avgResponse} hrs</strong>
        </div>
        <div style={styles.card}>
          <span style={styles.cardLabel}>Manhattan Districts Analyzed</span>
          <strong style={styles.cardValue}>{metrics.length}</strong>
        </div>
      </div>

      {/* Charts */}
      <div style={styles.chartsGrid}>
        <div style={styles.chartBox}>
          <h3 style={styles.chartTitle}>Service Request Volume by District</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="district" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="requests" name="Requests (count)" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.chartBox}>
          <h3 style={styles.chartTitle}>Mean Resolution Time (Hours)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="district" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="response_hours" name="Response Time (hrs)" fill="#0d9488" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '32px 20px',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    color: '#0f172a',
  },
  header: {
    marginBottom: '32px',
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: '16px',
  },
  title: {
    fontSize: '28px',
    margin: '0 0 8px 0',
    color: '#0f172a',
  },
  subtitle: {
    margin: 0,
    color: '#64748b',
    fontSize: '16px',
  },
  kpiGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
  },
  cardLabel: {
    fontSize: '14px',
    color: '#64748b',
    marginBottom: '8px',
  },
  cardValue: {
    fontSize: '28px',
    color: '#1e293b',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
    gap: '24px',
  },
  chartBox: {
    backgroundColor: '#ffffff',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  chartTitle: {
    margin: '0 0 16px 0',
    fontSize: '18px',
    color: '#1e293b',
  },
  center: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '18px',
  },
};

export default App;