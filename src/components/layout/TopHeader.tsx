import { Search, Bell } from 'lucide-react';
import { Input } from '../ui/Input';
import './TopHeader.css';

interface TopHeaderProps {
    title: string;
    subtitle?: string;
}

export function TopHeader({ title, subtitle }: TopHeaderProps) {
    return (
        <header className="top-header">
            <div className="top-header-left">
                <h1 className="top-header-title">{title}</h1>
                {subtitle && <p className="top-header-subtitle">{subtitle}</p>}
            </div>
            <div className="top-header-right">
                <div className="top-header-search">
                    <Input
                        placeholder="Search..."
                        icon={<Search size={16} strokeWidth={1.5} />}
                    />
                </div>
                <button className="top-header-notification" id="notification-btn">
                    <Bell size={20} strokeWidth={1.5} />
                    <span className="notification-badge" />
                </button>
                <div className="top-header-avatar" id="user-avatar">
                    <span>SA</span>
                </div>
            </div>
        </header>
    );
}
