import { TopHeader } from '../components/layout/TopHeader';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Send } from 'lucide-react';
import './Collections.css';

interface CollectionItem {
    id: string;
    client: string;
    amount: string;
    daysOverdue?: number;
    dueIn?: number;
}

const columns: { title: string; status: string; items: CollectionItem[] }[] = [
    {
        title: 'Overdue',
        status: 'overdue',
        items: [
            { id: 'COL-001', client: 'Axiom Labs', amount: '$2,150.00', daysOverdue: 14 },
            { id: 'COL-002', client: 'Arclight Media', amount: '$1,890.00', daysOverdue: 21 },
            { id: 'COL-003', client: 'Pulse Systems', amount: '$4,300.00', daysOverdue: 7 },
        ],
    },
    {
        title: 'Due Soon',
        status: 'due-soon',
        items: [
            { id: 'COL-004', client: 'Nebula Corp', amount: '$8,200.00', dueIn: 3 },
            { id: 'COL-005', client: 'Drift Analytics', amount: '$3,750.00', dueIn: 5 },
        ],
    },
    {
        title: 'Sent',
        status: 'sent',
        items: [
            { id: 'COL-006', client: 'Vertex Digital', amount: '$6,300.00' },
            { id: 'COL-007', client: 'Horizon AI', amount: '$5,780.00' },
        ],
    },
    {
        title: 'Paid',
        status: 'paid',
        items: [
            { id: 'COL-008', client: 'Cloudport Inc.', amount: '$4,500.00' },
            { id: 'COL-009', client: 'Stellar Forge', amount: '$9,100.00' },
            { id: 'COL-010', client: 'Nova Partners', amount: '$2,900.00' },
        ],
    },
];

export function Collections() {
    return (
        <div className="collections">
            <TopHeader title="Collections" subtitle="Track and manage outstanding receivables" />

            <div className="collections-board">
                {columns.map((col) => (
                    <div key={col.title} className="collections-column">
                        <div className="collections-column-header">
                            <h3 className="collections-column-title">{col.title}</h3>
                            <span className="collections-column-count">{col.items.length}</span>
                        </div>
                        <div className="collections-column-items">
                            {col.items.map((item) => (
                                <Card key={item.id} className="collections-card" interactive>
                                    <div className="collections-card-client">{item.client}</div>
                                    <div className="collections-card-amount">{item.amount}</div>
                                    {item.daysOverdue && (
                                        <div className="collections-card-overdue">
                                            {item.daysOverdue} days overdue
                                        </div>
                                    )}
                                    {item.dueIn && (
                                        <div className="collections-card-due">
                                            Due in {item.dueIn} days
                                        </div>
                                    )}
                                    {col.status === 'overdue' && (
                                        <Button variant="primary" size="sm" className="collections-card-action">
                                            <Send size={14} strokeWidth={1.5} />
                                            Send Reminder
                                        </Button>
                                    )}
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
