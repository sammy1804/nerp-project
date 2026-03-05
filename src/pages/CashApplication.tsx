import { TopHeader } from '../components/layout/TopHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { CheckCircle, AlertTriangle, Flag } from 'lucide-react';
import './CashApplication.css';

const topMetrics = [
    { label: 'Unmatched', value: 8, total: 24, color: '#FF3333' },
    { label: 'Auto Matched', value: 14, total: 24, color: 'var(--color-neon-green)' },
    { label: 'Pending Review', value: 2, total: 24, color: '#FFA500' },
];

const incomingPayments = [
    { id: 'PAY-001', from: 'Cloudport Inc.', amount: '$4,500.00', date: 'Mar 4, 2026', method: 'ACH' },
    { id: 'PAY-002', from: 'Nebula Corp', amount: '$8,200.00', date: 'Mar 3, 2026', method: 'Wire' },
    { id: 'PAY-003', from: 'Vertex Digital', amount: '$6,300.00', date: 'Mar 2, 2026', method: 'ACH' },
    { id: 'PAY-004', from: 'Horizon AI', amount: '$5,780.00', date: 'Mar 1, 2026', method: 'Check' },
    { id: 'PAY-005', from: 'Unknown Sender', amount: '$1,143.00', date: 'Mar 1, 2026', method: 'Wire' },
];

const matchItems = [
    { payment: 'PAY-001', invoice: 'INV-2024-001', client: 'Cloudport Inc.', amount: '$4,500.00', matchStatus: 'auto', confidence: '99%' },
    { payment: 'PAY-002', invoice: 'INV-2024-002', client: 'Nebula Corp', amount: '$8,200.00', matchStatus: 'auto', confidence: '97%' },
    { payment: 'PAY-003', invoice: 'INV-2024-004', client: 'Vertex Digital', amount: '$6,300.00', matchStatus: 'auto', confidence: '95%' },
    { payment: 'PAY-004', invoice: 'INV-2024-005', client: 'Horizon AI', amount: '$5,780.00', matchStatus: 'review', confidence: '72%' },
    { payment: 'PAY-005', invoice: '—', client: 'Unknown', amount: '$1,143.00', matchStatus: 'unmatched', confidence: '—' },
];

function ProgressRing({ value, total, color }: { value: number; total: number; color: string }) {
    const radius = 32;
    const stroke = 4;
    const normalizedRadius = radius - stroke;
    const circumference = normalizedRadius * 2 * Math.PI;
    const progress = (value / total) * circumference;

    return (
        <svg width={radius * 2} height={radius * 2} className="progress-ring">
            <circle
                stroke="var(--color-border)"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
            />
            <circle
                stroke={color}
                fill="transparent"
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={`${progress} ${circumference - progress}`}
                strokeDashoffset={0}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dasharray 0.5s ease' }}
            />
            <text x="50%" y="50%" textAnchor="middle" dy="0.35em" className="progress-ring-text">
                {value}
            </text>
        </svg>
    );
}

export function CashApplication() {
    return (
        <div className="cash-application">
            <TopHeader title="Cash Application" subtitle="Match incoming payments to open invoices" />

            {/* Top Metrics with Progress Rings */}
            <div className="cash-metrics">
                {topMetrics.map((m) => (
                    <Card key={m.label} className="cash-metric-card" interactive>
                        <ProgressRing value={m.value} total={m.total} color={m.color} />
                        <div className="cash-metric-info">
                            <div className="cash-metric-label">{m.label}</div>
                            <div className="cash-metric-detail">{m.value} of {m.total} payments</div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Two Column Layout */}
            <div className="cash-columns">
                {/* Left: Incoming Payments */}
                <Card className="cash-column-card">
                    <h2 className="text-h2" style={{ marginBottom: 20 }}>Incoming Payments</h2>
                    <table className="nerp-table">
                        <thead>
                            <tr>
                                <th className="text-table-head">Payment ID</th>
                                <th className="text-table-head">From</th>
                                <th className="text-table-head">Amount</th>
                                <th className="text-table-head">Method</th>
                            </tr>
                        </thead>
                        <tbody>
                            {incomingPayments.map((p) => (
                                <tr key={p.id} className="nerp-table-row">
                                    <td className="text-body" style={{ fontWeight: 500 }}>{p.id}</td>
                                    <td className="text-body">{p.from}</td>
                                    <td className="text-body" style={{ fontWeight: 500 }}>{p.amount}</td>
                                    <td><Tag variant="neutral">{p.method}</Tag></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>

                {/* Right: Match & Apply */}
                <Card className="cash-column-card">
                    <h2 className="text-h2" style={{ marginBottom: 20 }}>Match & Apply</h2>
                    <div className="cash-match-list">
                        {matchItems.map((m) => (
                            <div key={m.payment} className="cash-match-item">
                                <div className="cash-match-info">
                                    <div className="cash-match-payment">{m.payment} → {m.invoice}</div>
                                    <div className="cash-match-client">{m.client}</div>
                                    <div className="cash-match-amount">{m.amount}</div>
                                </div>
                                <div className="cash-match-right">
                                    {m.matchStatus === 'auto' && (
                                        <>
                                            <Tag variant="success">Matched {m.confidence}</Tag>
                                            <Button variant="primary" size="sm">
                                                <CheckCircle size={14} />
                                                Apply & Post
                                            </Button>
                                        </>
                                    )}
                                    {m.matchStatus === 'review' && (
                                        <>
                                            <Tag variant="warning">Review {m.confidence}</Tag>
                                            <Button variant="secondary" size="sm">
                                                <AlertTriangle size={14} />
                                                Review
                                            </Button>
                                        </>
                                    )}
                                    {m.matchStatus === 'unmatched' && (
                                        <>
                                            <Tag variant="error">Unmatched</Tag>
                                            <Button variant="secondary" size="sm">
                                                <Flag size={14} />
                                                Flag for Review
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
