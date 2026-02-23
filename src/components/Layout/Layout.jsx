import { useState } from 'react';
import { Link, NavLink, useLocation, useOutlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { categories } from '../../data/components';
import GooeyNav from '../GooeyNav/GooeyNav';
import MagneticBtn from '../MagneticBtn/MagneticBtn';
import './Layout.css';

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const showSidebar = location.pathname.startsWith('/components');
    const outlet = useOutlet();

    return (
        <div className="layout">
            <Navbar isOpen={sidebarOpen} onMenuClick={() => setSidebarOpen(v => !v)} />
            <div className="layout__body">
                <AnimatePresence>
                    {showSidebar && (
                        <>
                            {/* Mobile Overlay */}
                            {sidebarOpen && (
                                <motion.div
                                    className="sidebar-overlay"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setSidebarOpen(false)}
                                />
                            )}

                            {/* Sidebar */}
                            <motion.aside
                                className={`sidebar ${sidebarOpen ? 'open' : ''}`}
                                initial={false}
                                animate={{
                                    x: (window.innerWidth <= 768 && !sidebarOpen) ? '-100%' : 0,
                                    opacity: 1
                                }}
                                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            >
                                <SidebarContent onLinkClick={() => setSidebarOpen(false)} />
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>
                <main className={`layout__main ${showSidebar ? 'with-sidebar' : ''}`}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            style={{ height: '100%' }}
                        >
                            {outlet}
                        </motion.div>
                    </AnimatePresence>
                </main>
            </div>
        </div>
    );
}

function Navbar({ onMenuClick, isOpen }) {
    const location = useLocation();
    const showSidebar = location.pathname.startsWith('/components');

    return (
        <header className="navbar">
            <div className="navbar__inner">
                {showSidebar && (
                    <button className="navbar__menu-btn" onClick={onMenuClick} aria-label="Toggle menu">
                        <img src="/sidebar.png" alt="" srcset="" style={{ width: '25px' }} />
                    </button>
                )}

                <Link to="/" className="navbar__brand">
                    <span className="navbar__title">SwiftKit</span>
                    <span className="navbar__beta">Beta</span>
                </Link>

                <div className="navbar__nav">
                    <GooeyNav />
                </div>

                <div className="navbar__actions">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="navbar__link hidden-mobile" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="#1D1D1F">
                            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                        <span className="navbar__github-text">GitHub</span>
                    </a>
                    <MagneticBtn to="/components" variant="primary" size="sm">
                        Browse
                    </MagneticBtn>
                </div>
            </div>
        </header>
    );
}

function SidebarContent({ onLinkClick }) {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const activeCat = searchParams.get('cat') || 'all';

    return (
        <div className="sidebar__inner">
            <div className="sidebar__section mobile-only-links">
                <span className="sidebar__section-title">Menu</span>
                <Link to="/" className="sidebar__link" onClick={onLinkClick}>
                    Home
                </Link>
                <a href="https://developer.apple.com/documentation/swiftui/" target="_blank" rel="noreferrer" className="sidebar__link" onClick={onLinkClick}>
                    Docs ↗
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="sidebar__link" onClick={onLinkClick}>
                    GitHub
                </a>
            </div>
            <div className="sidebar__section">
                <span className="sidebar__section-title">Getting Started</span>
                <Link to="/components" className={`sidebar__link ${activeCat === 'all' ? 'active' : ''}`} onClick={onLinkClick}>
                    All Components
                </Link>
            </div>
            <div className="sidebar__section">
                <span className="sidebar__section-title">Categories</span>
                {categories.filter(c => c.id !== 'all').map(cat => (
                    <Link
                        key={cat.id}
                        to={`/components?cat=${cat.id}`}
                        className={`sidebar__link ${activeCat === cat.id ? 'active' : ''}`}
                        onClick={onLinkClick}
                    >
                        {cat.label}
                    </Link>
                ))}
            </div>
        </div>
    );
}
