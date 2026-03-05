import { TopHeader } from '../components/layout/TopHeader';
import { Card } from '../components/ui/Card';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, User, Bell, Shield, Palette } from 'lucide-react';
import './Settings.css';

export function Settings() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="settings">
            <TopHeader title="Settings" subtitle="Manage your preferences" />

            <div className="settings-sections">
                {/* Appearance */}
                <Card className="settings-section">
                    <div className="settings-section-header">
                        <Palette size={20} strokeWidth={1.5} />
                        <h2 className="settings-section-title">Appearance</h2>
                    </div>

                    <div className="settings-item">
                        <div className="settings-item-info">
                            <div className="settings-item-label">Theme</div>
                            <div className="settings-item-description">
                                Switch between dark and light mode
                            </div>
                        </div>
                        <div className="settings-theme-toggle">
                            <div className="theme-toggle-labels">
                                <Sun size={16} strokeWidth={1.5} className={theme === 'light' ? 'theme-icon--active' : ''} />
                                <span className="theme-toggle-label">{theme === 'dark' ? 'Dark' : 'Light'}</span>
                                <Moon size={16} strokeWidth={1.5} className={theme === 'dark' ? 'theme-icon--active' : ''} />
                            </div>
                            <button
                                className={`theme-switch ${theme === 'dark' ? 'theme-switch--dark' : ''}`}
                                onClick={toggleTheme}
                                aria-label="Toggle theme"
                                id="theme-toggle"
                            >
                                <span className="theme-switch-knob" />
                            </button>
                        </div>
                    </div>
                </Card>

                {/* Profile */}
                <Card className="settings-section">
                    <div className="settings-section-header">
                        <User size={20} strokeWidth={1.5} />
                        <h2 className="settings-section-title">Profile</h2>
                    </div>

                    <div className="settings-item">
                        <div className="settings-item-info">
                            <div className="settings-item-label">Display Name</div>
                            <div className="settings-item-description">Samridhi Aggarwal</div>
                        </div>
                    </div>

                    <div className="settings-item">
                        <div className="settings-item-info">
                            <div className="settings-item-label">Email</div>
                            <div className="settings-item-description">samridhi@nerp.io</div>
                        </div>
                    </div>

                    <div className="settings-item">
                        <div className="settings-item-info">
                            <div className="settings-item-label">Role</div>
                            <div className="settings-item-description">Admin</div>
                        </div>
                    </div>
                </Card>

                {/* Notifications */}
                <Card className="settings-section">
                    <div className="settings-section-header">
                        <Bell size={20} strokeWidth={1.5} />
                        <h2 className="settings-section-title">Notifications</h2>
                    </div>

                    <div className="settings-item">
                        <div className="settings-item-info">
                            <div className="settings-item-label">Email Notifications</div>
                            <div className="settings-item-description">Receive payment and invoice alerts</div>
                        </div>
                        <button className="theme-switch theme-switch--dark" aria-label="Toggle email notifications">
                            <span className="theme-switch-knob" />
                        </button>
                    </div>

                    <div className="settings-item">
                        <div className="settings-item-info">
                            <div className="settings-item-label">Push Notifications</div>
                            <div className="settings-item-description">Browser push for real-time updates</div>
                        </div>
                        <button className="theme-switch" aria-label="Toggle push notifications">
                            <span className="theme-switch-knob" />
                        </button>
                    </div>
                </Card>

                {/* Security */}
                <Card className="settings-section">
                    <div className="settings-section-header">
                        <Shield size={20} strokeWidth={1.5} />
                        <h2 className="settings-section-title">Security</h2>
                    </div>

                    <div className="settings-item">
                        <div className="settings-item-info">
                            <div className="settings-item-label">Two-Factor Authentication</div>
                            <div className="settings-item-description">Add an extra layer of security</div>
                        </div>
                        <button className="theme-switch" aria-label="Toggle 2FA">
                            <span className="theme-switch-knob" />
                        </button>
                    </div>
                </Card>
            </div>
        </div>
    );
}
