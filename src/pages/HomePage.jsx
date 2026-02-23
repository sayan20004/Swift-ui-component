import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence, LayoutGroup } from 'framer-motion';
import { components } from '../data/components';
import MagneticBtn from '../components/MagneticBtn/MagneticBtn';
import './HomePage.css';

/* ─── Footer link with marquee roll effect ───────────────────────────── */
function FooterLink({ to, href, children }) {
    const inner = (
        <span className="lp-fl__inner">
            <span className="lp-fl__text">{children}</span>
            <span className="lp-fl__text" aria-hidden>{children}</span>
        </span>
    );
    if (to) return <Link to={to} className="lp-footer__link">{inner}</Link>;
    return <a href={href} target="_blank" rel="noreferrer" className="lp-footer__link">{inner}</a>;
}

/* ─── Animation Variants ─────────────────────────────────────────── */

const fadeUp = {
    hidden: { opacity: 0, y: 28 },
    show: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    }),
};


const fadeIn = {
    hidden: { opacity: 0 },
    show: (i = 0) => ({
        opacity: 1,
        transition: { delay: i * 0.06, duration: 0.5, ease: 'easeOut' },
    }),
};

/* ─── Data ───────────────────────────────────────────────────────── */
const pillars = [
    {
        number: '01',
        title: 'Production Ready',
        desc: 'Every component ships clean SwiftUI — no hacks, no UIKit bridges, no workarounds. Drop it in Xcode and it works.',
    },
    {
        number: '02',
        title: 'Consistent Quality',
        desc: 'A unified visual language across every component. Spacing, color, and motion follow a single system.',
    },
    {
        number: '03',
        title: 'Built for Scale',
        desc: 'Composable, parameterized, accessible. Designed to live inside real apps, not just demos.',
    },
];

const developerFeatures = [
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        title: 'SwiftUI Native',
        desc: 'Zero UIKit. Pure SwiftUI from start to finish — leveraging the latest APIs and idioms.',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M4.93 4.93l14.14 14.14" />
            </svg>
        ),
        title: 'Accessible',
        desc: 'VoiceOver labels, Dynamic Type support, and proper accessibility roles built in by default.',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
        ),
        title: 'Performant',
        desc: 'Lightweight view hierarchies. No unnecessary redraws. Smooth 60fps interactions on every device.',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
            </svg>
        ),
        title: 'Composable',
        desc: 'Parameterized APIs that compose cleanly. Extend, wrap, or override any piece you need.',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
            </svg>
        ),
        title: 'Theme Ready',
        desc: 'Every color and size token surfaces as a parameter. Adapt to your design system in minutes.',
    },
    {
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
        ),
        title: 'Open Source',
        desc: 'Free forever. MIT licensed. Every component is fully inspectable, forkable, and yours.',
    },
];

/* ─── Component Preview Cards ─────────────────────────────────────── */
const previewComponents = [
    {
        name: 'Animated Button',
        category: 'Interaction',
        preview: 'button',
    },
    {
        name: 'Toggle Switch',
        category: 'Controls',
        preview: 'toggle',
    },
    {
        name: 'Glass Card',
        category: 'Layout',
        preview: 'glass-card',
    },
    {
        name: 'Progress Ring',
        category: 'Indicators',
        preview: 'progress-ring',
    },
    {
        name: 'Toast Alert',
        category: 'Feedback',
        preview: 'toast',
    },
    {
        name: 'Shimmer Loader',
        category: 'Loading',
        preview: 'shimmer',
    },
    {
        name: 'Login Form',
        category: 'Layout',
        preview: 'login-form',
    },
    {
        name: 'Signup Form',
        category: 'Layout',
        preview: 'signup-form',
    },
];

/* ─── Section Wrapper with In-View Animation ─────────────────────── */
function AnimatedSection({ children, className, delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0px)' : 'translateY(24px)',
                transition: `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}

/* ─── Component Preview Renderer ─────────────────────────────────── */

/* 1. Animated Button — spring press + burst */
function ButtonPreview() {
    const [pressing, setPressing] = useState(false);
    const [burst, setBurst] = useState(false);

    const handleClick = () => {
        setBurst(true);
        setTimeout(() => setBurst(false), 500);
    };

    return (
        <div className="cp-wrapper">
            <button
                className={`cp-btn ${pressing ? 'cp-btn--pressed' : ''} ${burst ? 'cp-btn--burst' : ''}`}
                onMouseDown={() => setPressing(true)}
                onMouseUp={() => { setPressing(false); handleClick(); }}
                onMouseLeave={() => setPressing(false)}
            >
                Get Started
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6" />
                </svg>
            </button>
        </div>
    );
}

/* 2. Toggle Switch — actually toggles */
function TogglePreview() {
    const [on, setOn] = useState(true);
    return (
        <div className="cp-wrapper cp-wrapper--col">
            <button
                className={`cp-toggle ${on ? 'cp-toggle--on' : ''}`}
                onClick={() => setOn(v => !v)}
                aria-checked={on}
                role="switch"
                title={on ? 'Turn off' : 'Turn on'}
            >
                <div className="cp-toggle__thumb" />
            </button>
            <span className="cp-hint">{on ? 'Enabled' : 'Disabled'}</span>
        </div>
    );
}

/* 3. Glass Card — 3-D tilt on mouse move */
function GlassCardPreview() {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);

    const handleMove = (e) => {
        const card = cardRef.current;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        setTilt({ x: dy * -8, y: dx * 8 });
    };

    return (
        <div className="cp-wrapper">
            <div
                ref={cardRef}
                className="cp-glass"
                style={{
                    transform: hovered
                        ? `perspective(500px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-4px)`
                        : 'perspective(500px) rotateX(0deg) rotateY(0deg) translateY(0px)',
                    transition: hovered ? 'transform 0.08s ease' : 'transform 0.4s ease',
                    boxShadow: hovered ? '0 12px 36px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.06)',
                    cursor: 'default',
                }}
                onMouseMove={handleMove}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 99, background: '#0071E3', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                        <div className="cp-glass__bar" style={{ width: '80%', marginBottom: 5 }} />
                        <div className="cp-glass__bar cp-glass__bar--thin" style={{ width: '55%' }} />
                    </div>
                </div>
                <div className="cp-glass__bar" style={{ width: '65%' }} />
                <div className="cp-glass__bar cp-glass__bar--thin" style={{ width: '45%', marginTop: 5 }} />
            </div>
        </div>
    );
}

/* 4. Progress Ring — click to cycle values */
const PROGRESS_STEPS = [25, 50, 72, 88, 100];

function ProgressRingPreview() {
    const [step, setStep] = useState(2);
    const [animating, setAnimating] = useState(false);
    const prog = PROGRESS_STEPS[step];
    const r = 28;
    const circ = 2 * Math.PI * r;
    const color = prog === 100 ? '#34C759' : '#0071E3';

    const advance = () => {
        if (animating) return;
        setAnimating(true);
        setStep(s => (s + 1) % PROGRESS_STEPS.length);
        setTimeout(() => setAnimating(false), 600);
    };

    return (
        <div className="cp-wrapper cp-wrapper--col">
            <button className="cp-ring-btn" onClick={advance} title="Click to advance">
                <svg width="72" height="72" viewBox="0 0 72 72" style={{ display: 'block' }}>
                    <circle cx="36" cy="36" r={r} fill="none" stroke="#E5E5EA" strokeWidth="6" />
                    <circle cx="36" cy="36" r={r} fill="none"
                        stroke={color} strokeWidth="6" strokeLinecap="round"
                        strokeDasharray={`${circ * (prog / 100)} ${circ}`}
                        transform="rotate(-90 36 36)"
                        style={{ transition: 'stroke-dasharray 0.55s cubic-bezier(0.22,1,0.36,1), stroke 0.3s ease' }}
                    />
                    <text x="36" y="40" textAnchor="middle" fill="#1D1D1F" fontSize="13" fontWeight="700" fontFamily="-apple-system,sans-serif">{prog}%</text>
                </svg>
            </button>
            <span className="cp-hint">Click to advance</span>
        </div>
    );
}

/* 5. Toast — click to dismiss and re-trigger */
function ToastPreview() {
    const [visible, setVisible] = useState(true);
    const [animKey, setAnimKey] = useState(0);

    const trigger = () => {
        setVisible(false);
        setTimeout(() => {
            setAnimKey(k => k + 1);
            setVisible(true);
        }, 400);
    };

    return (
        <div className="cp-wrapper cp-wrapper--col" style={{ gap: 10 }}>
            <div
                key={animKey}
                className={`cp-toast ${visible ? 'cp-toast--in' : 'cp-toast--out'}`}
                onClick={trigger}
                title="Click to dismiss"
                style={{ cursor: 'pointer' }}
            >
                <span className="cp-toast__icon">✓</span>
                <span className="cp-toast__text">Saved to library</span>
                <button className="cp-toast__dismiss" onClick={e => { e.stopPropagation(); trigger(); }}>✕</button>
            </div>
            <span className="cp-hint">Click to dismiss</span>
        </div>
    );
}

/* 6. Shimmer — auto-resolves, click to replay */
function ShimmerPreview() {
    const [loaded, setLoaded] = useState(false);
    const [animKey, setAnimKey] = useState(0);

    const replay = () => {
        setLoaded(false);
        setAnimKey(k => k + 1);
    };

    // auto-resolve
    useEffect(() => {
        const t = setTimeout(() => setLoaded(true), 1800);
        return () => clearTimeout(t);
    }, [animKey]);

    return (
        <div className="cp-wrapper cp-wrapper--col" style={{ gap: 10 }}>
            <button key={animKey} className="cp-shimmer-group cp-shimmer-group--btn" onClick={loaded ? replay : undefined} style={{ cursor: loaded ? 'pointer' : 'default' }}>
                {loaded ? (
                    <div className="cp-shimmer-loaded">
                        <div className="cp-shimmer-loaded__avatar" />
                        <div className="cp-shimmer-loaded__lines">
                            <div className="cp-shimmer-loaded__line" style={{ width: '100%' }} />
                            <div className="cp-shimmer-loaded__line" style={{ width: '65%', opacity: 0.6 }} />
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="cp-shimmer-line cp-shimmer-line--wide" />
                        <div className="cp-shimmer-line cp-shimmer-line--mid" />
                        <div className="cp-shimmer-line cp-shimmer-line--narrow" />
                    </>
                )}
            </button>
            <span className="cp-hint">{loaded ? 'Click to replay' : 'Loading…'}</span>
        </div>
    );
}

/* 5. Floating Navigation Tab Bar */
function FloatingNavPreview() {
    const [tab, setTab] = useState(0);
    const tabs = [
        { icon: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', label: 'Home' },
        { icon: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3', label: 'Saved' },
        { icon: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', label: 'Profile' }
    ];

    return (
        <LayoutGroup>
            <div className="cp-wrapper">
                <div className="cp-float-nav">
                    {tabs.map((t, i) => {
                        const active = tab === i;
                        return (
                            <button
                                key={i}
                                className={`cp-fn-btn ${active ? 'active' : ''}`}
                                onClick={() => setTab(i)}
                            >
                                {active && <motion.div layoutId="fn-pill" className="cp-fn-pill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
                                <span className="cp-fn-content">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d={t.icon} />
                                    </svg>
                                    <span>{t.label}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </LayoutGroup>
    );
}

/* 6. Gradient Header */
function GradientHeaderPreview() {
    return (
        <div className="cp-wrapper" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="cp-grad-header">
                <h3 className="cp-gh-title">Discover</h3>
                <p className="cp-gh-subtitle">12 new components today</p>
            </div>
        </div>
    );
}

/* 7. Animated Search Bar */
function SearchBarPreview() {
    const [focused, setFocused] = useState(false);
    const [text, setText] = useState('');

    return (
        <div className="cp-wrapper">
            <div className={`cp-search-bar ${focused ? 'focused' : ''}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'color 0.2s', color: focused ? '#4f8ef7' : '#8E8E93' }}>
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="Search components..."
                    className="cp-search-input"
                />
                <AnimatePresence>
                    {text && (
                        <motion.button
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            onClick={() => setText('')}
                            className="cp-search-clear"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                            </svg>
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

/* 8. Bottom Sheet */
function BottomSheetPreview() {
    const [open, setOpen] = useState(false);

    return (
        <div className="cp-wrapper cp-bs-wrapper">
            <button className="cp-fn-btn active" onClick={() => setOpen(true)}>
                <span className="cp-fn-content" style={{ color: '#fff', fontSize: 13, padding: '0 8px' }}>Show Sheet</span>
                <div className="cp-fn-pill" />
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="cp-bs-backdrop"
                            onClick={() => setOpen(false)}
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="cp-bs-sheet"
                        >
                            <div className="cp-bs-handle" />
                            <div className="cp-bs-content">
                                <div className="cp-shimmer-line cp-shimmer-line--wide" style={{ background: '#E5E5EA', width: '40%' }} />
                                <div className="cp-shimmer-line cp-shimmer-line--wide" style={{ background: '#F2F2F7', marginTop: 16 }} />
                                <div className="cp-shimmer-line cp-shimmer-line--wide" style={{ background: '#F2F2F7', width: '80%' }} />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}

/* 9. Avatar Stack */
function AvatarStackPreview() {
    const max = 4;
    const total = 7;
    const colors = ['#FF2D55', '#FF9500', '#FFCC00', '#4CD964', '#5AC8FA', '#007AFF', '#5856D6'];
    const avatars = Array.from({ length: total }).map((_, i) => colors[i % colors.length]);

    return (
        <div className="cp-wrapper">
            <div className="cp-avatar-stack">
                {avatars.slice(0, max).map((color, i) => (
                    <div key={i} className="cp-avatar" style={{ zIndex: total - i, background: color }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                        </svg>
                    </div>
                ))}
                {total > max && (
                    <div className="cp-avatar cp-avatar--overflow">
                        +{total - max}
                    </div>
                )}
            </div>
        </div>
    );
}

/* 10. Card Carousel */
function CarouselPreview() {
    const cards = [
        { id: 1, color: 'linear-gradient(135deg, #FF9500 0%, #FF2D55 100%)' },
        { id: 2, color: 'linear-gradient(135deg, #5AC8FA 0%, #007AFF 100%)' },
        { id: 3, color: 'linear-gradient(135deg, #4CD964 0%, #34C759 100%)' },
        { id: 4, color: 'linear-gradient(135deg, #5856D6 0%, #AF52DE 100%)' },
    ];

    return (
        <div className="cp-wrapper" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="cp-carousel">
                {cards.map((c) => (
                    <div key={c.id} className="cp-carousel-card" style={{ background: c.color }} />
                ))}
            </div>
        </div>
    );
}

/* 11. Login Form Preview */
function LoginFormPreview() {
    const [focused, setFocused] = useState(null);
    return (
        <div className="cp-wrapper">
            <div className="cp-login-card">
                <div className="cp-login-header">
                    <h4>Sign In</h4>
                    <p>Welcome back</p>
                </div>
                <div className="cp-login-inputs">
                    <div className={`cp-login-input-group ${focused === 'email' ? 'focused' : ''}`}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" ry="2" /><polyline points="3 7 12 13 21 7" /></svg>
                        <input type="text" placeholder="Email" onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} />
                    </div>
                    <div className={`cp-login-input-group ${focused === 'password' ? 'focused' : ''}`}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                        <input type="password" placeholder="Password" onFocus={() => setFocused('password')} onBlur={() => setFocused(null)} />
                    </div>
                </div>
                <button className="cp-login-btn">Sign In</button>
            </div>
        </div>
    );
}

/* 12. Signup Form Preview */
function SignupFormPreview() {
    const [agreed, setAgreed] = useState(false);
    return (
        <div className="cp-wrapper">
            <div className="cp-login-card cp-signup-card">
                <div className="cp-login-header">
                    <h4>Create Account</h4>
                </div>
                <div className="cp-login-inputs">
                    <div className="cp-login-input-group">
                        <input type="text" placeholder="Full Name" />
                    </div>
                    <div className="cp-login-input-group">
                        <input type="email" placeholder="Email Address" />
                    </div>
                </div>
                <div className="cp-signup-agree" onClick={() => setAgreed(!agreed)}>
                    <button className={`cp-toggle cp-toggle-small ${agreed ? 'cp-toggle--on' : ''}`} type="button">
                        <div className="cp-toggle__thumb" />
                    </button>
                    <span>I agree to terms</span>
                </div>
                <button className={`cp-login-btn cp-signup-btn ${!agreed ? 'disabled' : ''}`}>Sign Up</button>
            </div>
        </div>
    );
}

function ComponentPreview({ type }) {
    if (type === 'button') return <ButtonPreview />;
    if (type === 'toggle') return <TogglePreview />;
    if (type === 'glass-card') return <GlassCardPreview />;
    if (type === 'progress-ring') return <ProgressRingPreview />;
    if (type === 'toast') return <ToastPreview />;
    if (type === 'shimmer') return <ShimmerPreview />;
    if (type === 'floating-nav') return <FloatingNavPreview />;
    if (type === 'gradient-header') return <GradientHeaderPreview />;
    if (type === 'search-bar') return <SearchBarPreview />;
    if (type === 'bottom-sheet') return <BottomSheetPreview />;
    if (type === 'avatar') return <AvatarStackPreview />;
    if (type === 'carousel') return <CarouselPreview />;
    if (type === 'login-form') return <LoginFormPreview />;
    if (type === 'signup-form') return <SignupFormPreview />;
    return <div className="cp-placeholder">Coming Soon</div>;
}

/* ─── Copy Button ─────────────────────────────────────────────────── */
function CopyButton() {
    const [copied, setCopied] = useState(false);
    const handle = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
    };
    return (
        <button onClick={handle} className={`comp-copy-btn ${copied ? 'copied' : ''}`} title="Copy code">
            {copied ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
            )}
        </button>
    );
}

/* ─── Main Page ───────────────────────────────────────────────────── */
export default function HomePage() {
    return (
        <div className="lp">

            {/* ── HERO ──────────────────────────────────────────────── */}
            <section className="lp-hero">
                <motion.div
                    className="lp-hero__inner"
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.09 } } }}
                >
                    <motion.p className="lp-eyebrow" variants={fadeIn}>
                        SwiftUI Component Library
                    </motion.p>

                    <motion.h1 className="lp-hero__title" variants={fadeUp}>
                        Build better Apple apps
                        <span className="lp-hero__title--accent" >faster.</span>
                    </motion.h1>

                    <motion.p className="lp-hero__subtitle" variants={fadeUp} custom={1}>
                        Production-ready SwiftUI components. Copy. Paste. Ship.
                    </motion.p>

                    <motion.div className="lp-hero__actions" variants={fadeUp} custom={2}>
                        <MagneticBtn to="/components" variant="primary">
                            Browse Components
                        </MagneticBtn>
                        <MagneticBtn
                            href="https://github.com"
                            variant="ghost"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                            </svg>
                            View on GitHub
                        </MagneticBtn>
                    </motion.div>
                </motion.div>

                {/* Decorative rule */}
                <motion.div
                    className="lp-hero__rule"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
            </section>

            {/* ── PHILOSOPHY ────────────────────────────────────────── */}
            <section className="lp-section lp-philosophy">
                <AnimatedSection className="lp-section__inner lp-philosophy__inner">
                    <div className="lp-philosophy__lead">
                        <p className="lp-label">Philosophy</p>
                        <h2 className="lp-h2">
                            The details are<br />
                            the design.
                        </h2>
                    </div>
                    <div className="lp-philosophy__body">
                        <p className="lp-philosophy__text">
                            SwiftKit was built out of frustration with component libraries that look great in screenshots and break in production. Every component here is written once, written correctly, and never compromised.
                        </p>
                        <p className="lp-philosophy__text">
                            We obsess over the things users notice without realizing — easing curves, tap target sizing, haptic alignment, accessibility semantics. The result is software that simply feels right.
                        </p>
                    </div>
                </AnimatedSection>

                <div className="lp-pillars">
                    {pillars.map((p, i) => (
                        <AnimatedSection key={p.number} className="lp-pillar" delay={i * 80}>
                            <span className="lp-pillar__num">{p.number}</span>
                            <h3 className="lp-pillar__title">{p.title}</h3>
                            <p className="lp-pillar__desc">{p.desc}</p>
                        </AnimatedSection>
                    ))}
                </div>
            </section>

            {/* ── COMPONENT PREVIEW GRID ────────────────────────────── */}
            <section className="lp-section lp-components">
                <AnimatedSection className="lp-section__head">
                    <p className="lp-label">Components</p>
                    <div className="lp-section__head-row">
                        <h2 className="lp-h2">Ready to use.<br />Ready to ship.</h2>
                        <Link to="/components" className="lp-link-arrow">
                            Browse all
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </Link>
                    </div>
                </AnimatedSection>

                <div className="lp-comp-grid">
                    {previewComponents.map((comp, i) => (
                        <AnimatedSection key={comp.name} className="lp-comp-card" delay={i * 60}>
                            <div className="lp-comp-card__preview">
                                <ComponentPreview type={comp.preview} />
                            </div>
                            <div className="lp-comp-card__footer">
                                <div className="lp-comp-card__meta">
                                    <p className="lp-comp-card__name">{comp.name}</p>
                                    <p className="lp-comp-card__cat">{comp.category}</p>
                                </div>
                                <div className="lp-comp-card__actions">
                                    <CopyButton />
                                    <Link to="/components" className="lp-comp-card__view">
                                        View code
                                    </Link>
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </section>

            {/* ── BUILT FOR DEVELOPERS ─────────────────────────────── */}
            <section className="lp-section lp-dev">
                <AnimatedSection className="lp-section__head">
                    <p className="lp-label">Built for Developers</p>
                    <h2 className="lp-h2">Crafted at every layer.</h2>
                </AnimatedSection>

                <div className="lp-dev-grid">
                    {developerFeatures.map((f, i) => (
                        <AnimatedSection key={f.title} className="lp-dev-card" delay={i * 55}>
                            <div className="lp-dev-card__icon">{f.icon}</div>
                            <h3 className="lp-dev-card__title">{f.title}</h3>
                            <p className="lp-dev-card__desc">{f.desc}</p>
                        </AnimatedSection>
                    ))}
                </div>
            </section>

            {/* ── FINAL CTA ─────────────────────────────────────────── */}
            <section className="lp-section lp-cta">
                <AnimatedSection className="lp-cta__inner">
                    <p className="lp-eyebrow">Get Started</p>
                    <h2 className="lp-cta__title">
                        Your next great app<br />starts here.
                    </h2>
                    <p className="lp-cta__sub">
                        Free. Open source. No account required.
                    </p>
                    <div className="lp-cta__actions">
                        <Link to="/components" className="lp-btn lp-btn--primary lp-btn--lg">
                            Browse Components
                        </Link>
                        <a href="https://github.com" target="_blank" rel="noreferrer" className="lp-btn lp-btn--ghost">
                            Star on GitHub
                        </a>
                    </div>
                </AnimatedSection>
            </section>

            {/* ── FOOTER ────────────────────────────────────────────── */}
            <footer className="lp-footer">

                {/* Top: brand + columns */}
                <div className="lp-footer__top">

                    {/* Left — brand */}
                    <div className="lp-footer__brand">
                        <span className="lp-footer__wordmark">SwiftKit</span>
                        <p className="lp-footer__tagline">
                            Production-ready SwiftUI components<br />
                            for Apple platform developers.
                        </p>
                        <Link to="/components" className="lp-footer__cta">
                            Browse Components
                        </Link>
                    </div>

                    {/* Right — link columns */}
                    <div className="lp-footer__cols">
                        <div className="lp-footer__col">
                            <p className="lp-footer__col-title">Navigate</p>
                            <FooterLink to="/">Home</FooterLink>
                            <FooterLink to="/components">Components</FooterLink>
                            <FooterLink href="https://developer.apple.com/documentation/swiftui/">Docs ↗</FooterLink>
                        </div>
                        <div className="lp-footer__col">
                            <p className="lp-footer__col-title">Resources</p>
                            <FooterLink href="https://github.com">GitHub ↗</FooterLink>
                            <FooterLink href="https://developer.apple.com/swiftui/">SwiftUI ↗</FooterLink>
                            <FooterLink href="https://developer.apple.com/xcode/">Xcode ↗</FooterLink>
                        </div>
                        <div className="lp-footer__col">
                            <p className="lp-footer__col-title">Open Source</p>
                            <FooterLink href="https://github.com">Star on GitHub</FooterLink>
                            <FooterLink href="https://github.com">MIT License</FooterLink>
                            <FooterLink href="https://github.com">Contribute</FooterLink>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="lp-footer__bar">
                    <span className="lp-footer__copy">© 2026 SwiftKit. All rights reserved.</span>
                    <span className="lp-footer__made">Built for Apple developers</span>
                </div>

            </footer>

        </div>
    );
}

/* ─── Re-export for other pages ──────────────────────────────────── */
export function ComponentMiniPreview({ type, theme }) {
    return (
        <div data-theme={theme} style={{ width: '100%', height: '100%' }}>
            <ComponentPreview type={type} />
        </div>
    );
}
