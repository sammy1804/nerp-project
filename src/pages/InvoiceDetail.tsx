import { useState } from 'react';
import { TopHeader } from '../components/layout/TopHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { FileText, Clock, MessageSquare, CreditCard } from 'lucide-react';
import './InvoiceDetail.css';

const invoiceList = [
    { id: 'INV-2024-001', client: 'Cloudport Inc.', amount: '$4,500.00', status: 'success' as const },
    { id: 'INV-2024-002', client: 'Nebula Corp', amount: '$8,200.00', status: 'warning' as const },
    { id: 'INV-2024-003', client: 'Axiom Labs', amount: '$2,150.00', status: 'error' as const },
    { id: 'INV-2024-004', client: 'Vertex Digital', amount: '$6,300.00', status: 'success' as const },
    { id: 'INV-2024-005', client: 'Horizon AI', amount: '$12,400.00', status: 'success' as const },
];

const selectedInvoice = {
    id: 'INV-2024-002',
    client: 'Nebula Corp',
    clientEmail: 'billing@nebulacorp.io',
    clientAddress: '123 Nova Street, Suite 400, San Francisco, CA 94102',
    issueDate: 'Feb 15, 2026',
    dueDate: 'Mar 15, 2026',
    items: [
        { description: 'Platform License (Annual)', quantity: 1, rate: '$6,000.00', total: '$6,000.00' },
        { description: 'Implementation Support', quantity: 10, rate: '$150.00', total: '$1,500.00' },
        { description: 'Data Migration', quantity: 1, rate: '$700.00', total: '$700.00' },
    ],
    subtotal: '$8,200.00',
    tax: '$0.00',
    total: '$8,200.00',
    paid: '$0.00',
    balance: '$8,200.00',
    activity: [
        { icon: FileText, text: 'Invoice created', time: 'Feb 15, 2026 · 10:30 AM' },
        { icon: MessageSquare, text: 'Reminder sent to client', time: 'Mar 1, 2026 · 9:00 AM' },
        { icon: Clock, text: 'Payment due in 10 days', time: 'Mar 5, 2026' },
    ],
};

export function InvoiceDetail() {
    const [activeId, setActiveId] = useState('INV-2024-002');

    return (
        <div className="invoice-detail">
            <TopHeader title="Invoice Detail" subtitle="View and manage individual invoices" />

            <div className="invoice-detail-layout">
                {/* Left Panel — Invoice List */}
                <Card className="invoice-list-panel">
                    <h3 className="invoice-list-title">Invoices</h3>
                    <div className="invoice-list">
                        {invoiceList.map((inv) => (
                            <div
                                key={inv.id}
                                className={`invoice-list-item ${activeId === inv.id ? 'invoice-list-item--active' : ''}`}
                                onClick={() => setActiveId(inv.id)}
                            >
                                <div className="invoice-list-item-top">
                                    <span className="invoice-list-item-id">{inv.id}</span>
                                    <Tag variant={inv.status} />
                                </div>
                                <div className="invoice-list-item-client">{inv.client}</div>
                                <div className="invoice-list-item-amount">{inv.amount}</div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Main Panel */}
                <div className="invoice-main-panel">
                    <Card className="invoice-header-card">
                        <div className="invoice-header-top">
                            <div>
                                <h2 className="invoice-header-id">{selectedInvoice.id}</h2>
                                <p className="invoice-header-client">{selectedInvoice.client}</p>
                                <p className="text-meta">{selectedInvoice.clientEmail}</p>
                            </div>
                            <Tag variant="warning">Pending</Tag>
                        </div>
                        <div className="invoice-header-meta">
                            <div className="invoice-header-meta-item">
                                <span className="text-meta">Issue Date</span>
                                <span className="text-body">{selectedInvoice.issueDate}</span>
                            </div>
                            <div className="invoice-header-meta-item">
                                <span className="text-meta">Due Date</span>
                                <span className="text-body">{selectedInvoice.dueDate}</span>
                            </div>
                            <div className="invoice-header-meta-item">
                                <span className="text-meta">Client Address</span>
                                <span className="text-body">{selectedInvoice.clientAddress}</span>
                            </div>
                        </div>
                    </Card>

                    {/* Line Items */}
                    <Card className="invoice-items-card">
                        <table className="nerp-table">
                            <thead>
                                <tr>
                                    <th className="text-table-head">Description</th>
                                    <th className="text-table-head">Qty</th>
                                    <th className="text-table-head">Rate</th>
                                    <th className="text-table-head" style={{ textAlign: 'right' }}>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {selectedInvoice.items.map((item, i) => (
                                    <tr key={i} className="nerp-table-row">
                                        <td className="text-body">{item.description}</td>
                                        <td className="text-body">{item.quantity}</td>
                                        <td className="text-body">{item.rate}</td>
                                        <td className="text-body" style={{ textAlign: 'right', fontWeight: 500 }}>{item.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="invoice-totals">
                            <div className="invoice-total-row">
                                <span>Subtotal</span>
                                <span>{selectedInvoice.subtotal}</span>
                            </div>
                            <div className="invoice-total-row">
                                <span>Tax</span>
                                <span>{selectedInvoice.tax}</span>
                            </div>
                            <div className="invoice-total-row invoice-total-row--bold">
                                <span>Total</span>
                                <span>{selectedInvoice.total}</span>
                            </div>
                            <div className="invoice-total-row">
                                <span>Paid</span>
                                <span>{selectedInvoice.paid}</span>
                            </div>
                            <div className="invoice-total-row invoice-total-row--balance">
                                <span>Balance Due</span>
                                <span>{selectedInvoice.balance}</span>
                            </div>
                        </div>
                    </Card>

                    {/* Activity Log */}
                    <Card className="invoice-activity-card">
                        <h3 className="text-h2" style={{ marginBottom: 16 }}>Activity</h3>
                        <div className="invoice-activity-list">
                            {selectedInvoice.activity.map((act, i) => (
                                <div key={i} className="invoice-activity-item">
                                    <div className="invoice-activity-icon">
                                        <act.icon size={16} strokeWidth={1.5} />
                                    </div>
                                    <div className="invoice-activity-content">
                                        <span className="text-body">{act.text}</span>
                                        <span className="text-meta">{act.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Pay Now CTA */}
                    <div className="invoice-cta">
                        <Button variant="primary" size="lg" className="invoice-cta-button">
                            <CreditCard size={18} strokeWidth={1.5} />
                            Pay Now — {selectedInvoice.balance}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
