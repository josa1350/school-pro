import React from 'react';
import { 
    Grid, 
    CheckCircle, 
    Users, 
    Briefcase, 
    DollarSign, 
    FileText, 
    BarChart2, 
    Settings, 
    Heart, 
    Database, 
    Send, 
    MessageSquare, 
    LogOut,
    Menu,
    X
} from 'lucide-react';

const Layout = ({ children, activeView, setActiveView, isSidebarOpen, setIsSidebarOpen }) => {
    
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: Grid },
        { id: 'attendance', label: 'Attendance', icon: CheckCircle },
        { id: 'students', label: 'Students', icon: Users },
        { id: 'teachers', label: 'Teachers', icon: Briefcase },
        { id: 'fees', label: 'Fees', icon: DollarSign },
        { id: 'exams', label: 'Exams', icon: FileText },
        { id: 'reports', label: 'Reports', icon: BarChart2 },
        { id: 'settings', label: 'Users & Settings', icon: Settings },
        { id: 'free-fee', label: 'Free Fee Students', icon: Heart },
        { id: 'data', label: 'Data Management', icon: Database },
        { id: 'messaging', label: 'Messaging', icon: Send },
        { id: 'parent-messages', label: 'Private Parent Messages', icon: MessageSquare },
    ];

    return (
        <div className="app-container">
            {/* Sidebar Backdrop */}
            {isSidebarOpen && (
                <div 
                    className="sidebar-backdrop" 
                    onClick={() => setIsSidebarOpen(false)}
                    style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 15 }}
                />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`} style={{ zIndex: 20 }}>
                <div className="logo-area">
                    <div style={{ background: 'white', borderRadius: '6px', padding: '4px', display: 'flex' }}>
                        <div style={{ width: '24px', height: '24px', background: '#0056d2', borderRadius: '4px' }}></div>
                    </div>
                    AL-Huda
                    <button 
                        onClick={() => setIsSidebarOpen(false)}
                        className="sidebar-toggle-btn"
                        style={{ marginLeft: 'auto', color: 'white' }}
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="nav-links">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            className={`nav-item ${activeView === item.id ? 'active' : ''}`}
                            onClick={() => {
                                setActiveView(item.id);
                                if (window.innerWidth <= 768) setIsSidebarOpen(false);
                            }}
                        >
                            <item.icon size={18} />
                            {item.label}
                        </button>
                    ))}
                    
                    <button 
                        className="nav-item"
                        style={{ color: '#ef4444', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}
                        onClick={() => alert('Logout clicked')}
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                <header className="top-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button 
                            className="sidebar-toggle-btn"
                            onClick={() => setIsSidebarOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                        <h1 className="page-title">
                            {navItems.find(i => i.id === activeView)?.label || 'Dashboard'}
                        </h1>
                    </div>

                    <div className="user-profile">
                        <div className="avatar-circle">M</div>
                        <div className="user-info">
                            <span className="user-name">Maxamed Maxamed Abdi</span>
                            <span className="user-role">Principal</span>
                        </div>
                    </div>
                </header>

                <div className="content-scroll">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
