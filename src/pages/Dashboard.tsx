import { TopHeader } from '../components/layout/TopHeader';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { TrendingUp, TrendingDown, DollarSign, CreditCard, Activity, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const stats = [
    { label: 'Revenue', value: '$89,780', change: '+12%', up: true, icon: DollarSign },
    { label: 'Expenses', value: '$42,340', change: '+3.2%', up: true, icon: CreditCard },
    { label: 'Profit', value: '$47,440', change: '+18.5%', up: true, icon: Activity },
    { label: 'Outstanding', value: '$12,650', change: '-5.1%', up: false, icon: AlertCircle },
];

const transactions = [
    { id: 'TXN-001', client: 'Cloudport Inc.', amount: '$1,143.00', date: 'Mar 4, 2026', status: 'success' as const },
    { id: 'TXN-002', client: 'Nebula Corp', amount: '$4,220.00', date: 'Mar 3, 2026', status: 'success' as const },
    { id: 'TXN-003', client: 'Axiom Labs', amount: '$890.00', date: 'Mar 3, 2026', status: 'warning' as const },
    { id: 'TXN-004', client: 'Vertex Digital', amount: '$3,100.00', date: 'Mar 2, 2026', status: 'success' as const },
    { id: 'TXN-005', client: 'Horizon AI', amount: '$5,780.00', date: 'Mar 1, 2026', status: 'error' as const },
];

const healthMetrics = [
    { label: 'Profit Margin', value: '52.8%', trend: 'up' },
    { label: 'Accounts Receivable', value: '$24,300', trend: 'up' },
    { label: 'Accounts Payable', value: '$11,650', trend: 'down' },
];

// Mock chart data for bar chart
const chartData = [
    { month: 'Sep', value: 45 },
    { month: 'Oct', value: 62 },
    { month: 'Nov', value: 55 },
    { month: 'Dec', value: 78 },
    { month: 'Jan', value: 68 },
    { month: 'Feb', value: 85 },
    { month: 'Mar', value: 92 },
];

export function Dashboard() {
    return (
        <div className="dashboard">
            <TopHeader title="Dashboard" subtitle="Financial overview and key metrics" />

            {/* Stats Row */}
            <div className="dashboard-stats">
                {stats.map((stat) => (
                    <Card key={stat.label} className="stat-card" interactive>
                        <div className="stat-card-header">
                            <span className="stat-card-label">{stat.label}</span>
                            <stat.icon size={18} strokeWidth={1.5} className="stat-card-icon" />
                        </div>
                        <div className="stat-card-value">{stat.value}</div>
                        <div className={`stat-card-change ${stat.up ? 'stat-card-change--up' : 'stat-card-change--down'}`}>
                            {stat.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                            <span>{stat.change}</span>
                        </div>
                        <div className="stat-card-accent" />
                    </Card>
                ))}
            </div>

            {/* Analytics Charts */}
            <div className="dashboard-charts">
                <Card className="chart-card">
                    <div className="chart-card-header">
                        <h2 className="text-h2">Revenue Overview</h2>
                        <div className="chart-legend">
                            <span className="chart-legend-item">
                                <span className="chart-legend-dot chart-legend-dot--black" />
                                Revenue
                            </span>
                            <span className="chart-legend-item">
                                <span className="chart-legend-dot chart-legend-dot--gray" />
                                Expenses
                            </span>
                        </div>
                    </div>
                    <div className="chart-container">
                        <div className="chart-y-axis">
                            <span>$100k</span>
                            <span>$75k</span>
                            <span>$50k</span>
                            <span>$25k</span>
                            <span>$0</span>
                        </div>
                        <div className="chart-bars">
                            {chartData.map((d) => (
                                <div key={d.month} className="chart-bar-group">
                                    <div className="chart-bar-wrapper">
                                        <div
                                            className="chart-bar chart-bar--primary"
                                            style={{ height: `${d.value}%` }}
                                        />
                                        <div
                                            className="chart-bar chart-bar--secondary"
                                            style={{ height: `${d.value * 0.48}%` }}
                                        />
                                    </div>
                                    <span className="chart-bar-label">{d.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                <Card className="chart-card chart-card--small">
                    <div className="chart-card-header">
                        <h2 className="text-h2">Income Trend</h2>
                    </div>
                    <div className="trend-container">
                        <div className="trend-value">$47,440</div>
                        <div className="trend-change">
                            <TrendingUp size={16} />
                            <span>+18.5% from last month</span>
                        </div>
                        <div className="trend-line">
                            <svg viewBox="0 0 200 60" className="trend-svg">
                                <defs>
                                    <linearGradient id="trendGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="var(--color-neon-green)" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="var(--color-neon-green)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path
                                    d="M 0 50 Q 30 45 50 38 T 100 28 T 150 15 T 200 8"
                                    fill="none"
                                    stroke="var(--color-neon-green)"
                                    strokeWidth="2"
                                />
                                <path
                                    d="M 0 50 Q 30 45 50 38 T 100 28 T 150 15 T 200 8 V 60 H 0 Z"
                                    fill="url(#trendGradient)"
                                />
                            </svg>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Bottom Section */}
            <div className="dashboard-bottom">
                {/* Recent Transactions */}
                <Card className="transactions-card">
                    <h2 className="text-h2" style={{ marginBottom: 20 }}>Recent Transactions</h2>
                    <table className="nerp-table">
                        <thead>
                            <tr>
                                <th className="text-table-head">Transaction</th>
                                <th className="text-table-head">Client</th>
                                <th className="text-table-head">Amount</th>
                                <th className="text-table-head">Date</th>
                                <th className="text-table-head">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.map((tx) => (
                                <tr key={tx.id} className="nerp-table-row">
                                    <td className="text-body">{tx.id}</td>
                                    <td className="text-body">{tx.client}</td>
                                    <td className="text-body" style={{ fontWeight: 500 }}>{tx.amount}</td>
                                    <td className="text-meta">{tx.date}</td>
                                    <td>
                                        <Tag variant={tx.status}>
                                            {tx.status === 'success' ? 'Completed' : tx.status === 'warning' ? 'Pending' : 'Failed'}
                                        </Tag>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>

                {/* Finance Health */}
                <Card className="health-card">
                    <h2 className="text-h2" style={{ marginBottom: 20 }}>Financial Health</h2>
                    <div className="health-metrics">
                        {healthMetrics.map((metric) => (
                            <div key={metric.label} className="health-metric">
                                <span className="health-metric-label">{metric.label}</span>
                                <span className="health-metric-value">{metric.value}</span>
                                <div className={`health-metric-trend health-metric-trend--${metric.trend}`}>
                                    {metric.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
