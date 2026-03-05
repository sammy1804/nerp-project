import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    FolderKanban,
    Receipt,
    ArrowLeftRight,
    Settings,
    HelpCircle,
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/billing', icon: FileText, label: 'Billing' },
    { to: '/collections', icon: FolderKanban, label: 'Collections' },
    { to: '/invoices', icon: Receipt, label: 'Invoices' },
    { to: '/cash-application', icon: ArrowLeftRight, label: 'Cash Application' },
];

const bottomItems = [
    { to: '/settings', icon: Settings, label: 'Settings' },
    { to: '/help', icon: HelpCircle, label: 'Help' },
];

export function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="sidebar-logo-icon">N</div>
                <span className="sidebar-logo-text">Nerp</span>
            </div>

            <nav className="sidebar-nav">
                <div className="sidebar-nav-group">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.to === '/'}
                            className={({ isActive }) =>
                                `sidebar-nav-item ${isActive ? 'sidebar-nav-item--active' : ''}`
                            }
                        >
                            <item.icon size={20} strokeWidth={1.5} />
                            <span>{item.label}</span>
                            <span className="sidebar-active-dot" />
                        </NavLink>
                    ))}
                </div>

                <div className="sidebar-nav-group sidebar-nav-bottom">
                    {bottomItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `sidebar-nav-item ${isActive ? 'sidebar-nav-item--active' : ''}`
                            }
                        >
                            <item.icon size={20} strokeWidth={1.5} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </nav>
        </aside>
    );
}
