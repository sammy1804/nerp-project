import { TopHeader } from '../components/layout/TopHeader';
import { Card } from '../components/ui/Card';
import { Tag } from '../components/ui/Tag';
import { FileText, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import './Billing.css';

const topMetrics = [
    { label: 'Pending Approval', value: '12', icon: Clock, color: 'warning' },
    { label: 'Overdue', value: '5', icon: AlertTriangle, color: 'error' },
    { label: 'Sent', value: '28', icon: FileText, color: 'neutral' },
    { label: 'Paid', value: '143', icon: CheckCircle, color: 'success' },
];

const invoices = [
    { id: 'INV-2024-001', customer: 'Cloudport Inc.', status: 'success' as const, statusText: 'Paid', amount: '$4,500.00', balance: '$0.00', updated: 'Mar 4, 2026' },
    { id: 'INV-2024-002', customer: 'Nebula Corp', status: 'warning' as const, statusText: 'Pending', amount: '$8,200.00', balance: '$8,200.00', updated: 'Mar 3, 2026' },
    { id: 'INV-2024-003', customer: 'Axiom Labs', status: 'error' as const, statusText: 'Overdue', amount: '$2,150.00', balance: '$2,150.00', updated: 'Feb 28, 2026' },
    { id: 'INV-2024-004', customer: 'Vertex Digital', status: 'success' as const, statusText: 'Paid', amount: '$6,300.00', balance: '$0.00', updated: 'Mar 2, 2026' },
    { id: 'INV-2024-005', customer: 'Horizon AI', status: 'success' as const, statusText: 'Paid', amount: '$12,400.00', balance: '$0.00', updated: 'Mar 1, 2026' },
    { id: 'INV-2024-006', customer: 'Pulse Systems', status: 'warning' as const, statusText: 'Pending', amount: '$3,750.00', balance: '$3,750.00', updated: 'Mar 4, 2026' },
    { id: 'INV-2024-007', customer: 'Arclight Media', status: 'error' as const, statusText: 'Overdue', amount: '$1,890.00', balance: '$1,890.00', updated: 'Feb 25, 2026' },
    { id: 'INV-2024-008', customer: 'Drift Analytics', status: 'success' as const, statusText: 'Paid', amount: '$9,100.00', balance: '$0.00', updated: 'Feb 28, 2026' },
];

export function Billing() {
    return (
        <div className="billing">
            <TopHeader title="Billing" subtitle="Invoice management and payment tracking" />

            {/* Top Metrics */}
            <div className="billing-metrics">
                {topMetrics.map((m) => (
                    <Card key={m.label} className="billing-metric-card" interactive>
                        <div className="billing-metric-icon-wrap">
                            <m.icon size={20} strokeWidth={1.5} />
                        </div>
                        <div className="billing-metric-value">{m.value}</div>
                        <div className="billing-metric-label">{m.label}</div>
                    </Card>
                ))}
            </div>

            {/* Invoice Table */}
            <Card className="billing-table-card">
                <div className="billing-table-header">
                    <h2 className="text-h2">Invoices</h2>
                </div>
                <table className="nerp-table">
                    <thead>
                        <tr>
                            <th className="text-table-head">Invoice ID</th>
                            <th className="text-table-head">Customer</th>
                            <th className="text-table-head">Status</th>
                            <th className="text-table-head">Amount</th>
                            <th className="text-table-head">Balance</th>
                            <th className="text-table-head">Last Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.map((inv) => (
                            <tr key={inv.id} className="nerp-table-row">
                                <td className="text-body" style={{ fontWeight: 500 }}>{inv.id}</td>
                                <td className="text-body">{inv.customer}</td>
                                <td><Tag variant={inv.status}>{inv.statusText}</Tag></td>
                                <td className="text-body" style={{ fontWeight: 500 }}>{inv.amount}</td>
                                <td className="text-body">{inv.balance}</td>
                                <td className="text-meta">{inv.updated}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
