import { useState, useRef, useCallback } from 'react';
import { motion, useSpring } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import './GooeyNav.css';

/* ─── Config ──────────────────────────────────────────────────── */
const BLOB_SPRING = { stiffness: 500, damping: 32, mass: 0.85 };
const MAG_SPRING = { stiffness: 160, damping: 18 };
const MAG_RADIUS = 60;   // px — how far the magnet reaches
const MAG_PULL = 0.28; // how strong the pull is (0–1)

const NAV_ITEMS = [
    { id: 'home', label: 'Home', to: '/', end: true },
    { id: 'components', label: 'Components', to: '/components' },
    { id: 'docs', label: 'Docs ↗', href: 'https://developer.apple.com/documentation/swiftui/' },
];

/* ─── Single nav item with magnetic pull ──────────────────────── */
function MagItem({ id, itemRefs, isLit, onEnter, onLeave, children }) {
    const x = useSpring(0, MAG_SPRING);
    const y = useSpring(0, MAG_SPRING);

    const onMove = useCallback((e) => {
        const el = itemRefs.current[id];
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        if (Math.hypot(dx, dy) < MAG_RADIUS) {
            x.set(dx * MAG_PULL);
            y.set(dy * MAG_PULL);
        }
    }, [id, itemRefs, x, y]);

    const reset = useCallback(() => {
        x.set(0);
        y.set(0);
    }, [x, y]);

    return (
        <motion.li
            className={`gn-item${isLit ? ' gn-item--lit' : ''}`}
            style={{ x, y }}
            onMouseMove={onMove}
            onMouseEnter={onEnter}
            onMouseLeave={() => { reset(); onLeave(); }}
        >
            {children}
        </motion.li>
    );
}

/* ─── Main Component ──────────────────────────────────────────── */
export default function GooeyNav() {
    const [lit, setLit] = useState(null);
    const blobLayerRef = useRef(null);
    const itemRefs = useRef({});

    /* Spring-animated blob position */
    const bLeft = useSpring(0, BLOB_SPRING);
    const bW = useSpring(80, BLOB_SPRING);

    const snapBlob = useCallback((id) => {
        const el = itemRefs.current[id];
        const row = blobLayerRef.current;
        if (!el || !row) return;
        const er = el.getBoundingClientRect();
        const rr = row.getBoundingClientRect();
        bLeft.set(er.left - rr.left);
        bW.set(er.width);
    }, [bLeft, bW]);

    const handleEnter = useCallback((id) => {
        setLit(id);
        snapBlob(id);
    }, [snapBlob]);

    return (
        <div className="gn-root">

            {/* ── Hidden SVG gooey filter ─────────────────────── */}
            <svg
                aria-hidden
                style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
            >
                <defs>
                    <filter id="goo-nav-filter">
                        {/* Step 1: blur the blob */}
                        <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
                        {/* Step 2: boost + threshold alpha → gooey solid shape */}
                        <feColorMatrix
                            in="blur"
                            mode="matrix"
                            values="1 0 0 0 0
                                    0 1 0 0 0
                                    0 0 1 0 0
                                    0 0 0 20 -8"
                        />
                    </filter>
                </defs>
            </svg>

            {/* ── Blob layer (filtered — no text here) ──────────── */}
            <div
                className="gn-blob-layer"
                ref={blobLayerRef}
                aria-hidden
            >
                {lit !== null && (
                    <motion.div
                        className="gn-blob"
                        style={{ left: bLeft, width: bW }}
                    />
                )}
            </div>

            {/* ── Text / link layer (above blob, no filter) ─────── */}
            <ul className="gn-list">
                {NAV_ITEMS.map(item => (
                    <MagItem
                        key={item.id}
                        id={item.id}
                        itemRefs={itemRefs}
                        isLit={lit === item.id}
                        onEnter={() => handleEnter(item.id)}
                        onLeave={() => setLit(null)}
                    >
                        {/* The ref here is what moveBlobTo reads for positioning */}
                        <div
                            ref={el => { itemRefs.current[item.id] = el; }}
                            className="gn-pill"
                        >
                            {item.href ? (
                                <a
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="gn-link"
                                >
                                    <span className="gn-marquee">
                                        <span className="gn-marquee__inner">
                                            <span className="gn-marquee__text">{item.label}</span>
                                            <span className="gn-marquee__text" aria-hidden>{item.label}</span>
                                        </span>
                                    </span>
                                </a>
                            ) : (
                                <NavLink
                                    to={item.to}
                                    end={item.end}
                                    className={({ isActive }) =>
                                        `gn-link${isActive ? ' gn-link--active' : ''}`
                                    }
                                >
                                    <span className="gn-marquee">
                                        <span className="gn-marquee__inner">
                                            <span className="gn-marquee__text">{item.label}</span>
                                            <span className="gn-marquee__text" aria-hidden>{item.label}</span>
                                        </span>
                                    </span>
                                </NavLink>
                            )}
                        </div>
                    </MagItem>
                ))}
            </ul>
        </div>
    );
}
