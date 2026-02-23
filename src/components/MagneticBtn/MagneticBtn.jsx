import { useRef, useCallback, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import './MagneticBtn.css';

/* ─── Config ──────────────────────────────────────────────────── */
const MAG_CFG = { stiffness: 150, damping: 16 };
const MAG_R = 64;   // magnetic radius, px
const MAG_S = 0.28; // pull strength

/**
 * MagneticBtn — pill button with:
 *   • Magnetic cursor pull (spring-animated translateX/Y)
 *   • Liquid blob expansion on hover (circular → pill-fill)
 *
 * Props:
 *   to       — React Router internal link
 *   href     — External anchor link
 *   variant  — 'primary' | 'ghost'
 *   size     — 'md' (default) | 'sm'
 *   children — button label / content
 */
export default function MagneticBtn({
    children,
    to,
    href,
    variant = 'primary',
    size = 'md',
    onClick,
    style,
    ...rest
}) {
    const ref = useRef(null);
    const x = useSpring(0, MAG_CFG);
    const y = useSpring(0, MAG_CFG);
    const [on, setOn] = useState(false);

    /* Magnetic pull: update springs when within radius */
    const onMove = useCallback((e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        if (Math.hypot(dx, dy) < MAG_R) {
            x.set(dx * MAG_S);
            y.set(dy * MAG_S);
        }
    }, [x, y]);

    const onLeave = useCallback(() => {
        x.set(0);
        y.set(0);
        setOn(false);
    }, [x, y]);

    /* Inner content: blob + label */
    const inner = (
        <>
            {/* Liquid fill blob — expands from center on hover */}
            <motion.span
                className="mb-fill"
                aria-hidden
                animate={{ scale: on ? 4 : 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            />
            <span className="mb-label">{children}</span>
        </>
    );

    const cls = [
        'mb',
        `mb--${variant}`,
        `mb--${size}`,
        on ? 'mb--on' : '',
    ].join(' ');

    /* Render the correct tag */
    const el = to ? (
        <Link to={to} className={cls} style={style} onClick={onClick} {...rest}>
            {inner}
        </Link>
    ) : href ? (
        <a href={href} target="_blank" rel="noreferrer" className={cls} style={style} onClick={onClick} {...rest}>
            {inner}
        </a>
    ) : (
        <button className={cls} style={style} onClick={onClick} {...rest}>
            {inner}
        </button>
    );

    return (
        <motion.div
            ref={ref}
            style={{ x, y, display: 'inline-flex' }}
            onMouseMove={onMove}
            onMouseEnter={() => setOn(true)}
            onMouseLeave={onLeave}
        >
            {el}
        </motion.div>
    );
}
