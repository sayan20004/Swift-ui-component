import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { components, categories } from '../data/components';
import { ComponentMiniPreview } from './HomePage';
import './ComponentsPage.css';

export default function ComponentsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState('');
    const activeCat = searchParams.get('cat') || 'all';

    const filtered = useMemo(() => {
        return components.filter(c => {
            const matchCat = activeCat === 'all' || c.category === activeCat;
            const q = search.toLowerCase();
            const matchSearch = !q || c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.tags.some(t => t.includes(q));
            return matchCat && matchSearch;
        });
    }, [activeCat, search]);

    return (
        <div className="cp-page">

            {/* ── Page Header ──────────────────────────────────── */}
            <div className="cp-page__header">
                <div className="cp-page__header-inner">
                    <p className="cp-page__eyebrow hidden-mobile">SwiftKit</p>
                    <h1 className="cp-page__title">Components</h1>
                    <p className="cp-page__subtitle">
                        {components.length} production-ready SwiftUI components. Copy, paste, ship.
                    </p>
                </div>

                {/* Search */}
                <div className="cp-search-wrap">
                    <div className="cp-search">
                        <svg className="cp-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            className="cp-search__input"
                            placeholder="Search components..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            spellCheck={false}
                        />
                        {search && (
                            <button className="cp-search__clear" onClick={() => setSearch('')}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                    <path d="M18 6 6 18M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Category Pills ────────────────────────────────── */}
            <div className="cp-cats">
                {categories.map(cat => (
                    <button
                        key={cat.id}
                        className={`cp-pill ${activeCat === cat.id ? 'active' : ''}`}
                        onClick={() => setSearchParams(cat.id === 'all' ? {} : { cat: cat.id })}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Count row */}
            <p className="cp-count">
                {filtered.length === 0
                    ? 'No results'
                    : `${filtered.length} component${filtered.length !== 1 ? 's' : ''}`
                }
                {search && <span> for &ldquo;{search}&rdquo;</span>}
            </p>

            {/* ── Grid ─────────────────────────────────────────── */}
            {filtered.length === 0 ? (
                <div className="cp-empty">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                    </svg>
                    <p>No components match &ldquo;{search}&rdquo;</p>
                    <button className="cp-empty__clear" onClick={() => setSearch('')}>Clear search</button>
                </div>
            ) : (
                <motion.div className="cp-grid" layout>
                    {filtered.map((comp, i) => (
                        <motion.div
                            key={comp.id}
                            layout
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.035, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <Link to={`/components/${comp.id}`} className="cp-card">
                                {/* Preview zone */}
                                <div className="cp-card__preview">
                                    <ComponentMiniPreview type={comp.preview} />
                                    {comp.new && <span className="cp-card__badge">New</span>}
                                </div>

                                {/* Body */}
                                <div className="cp-card__body">
                                    <div className="cp-card__top">
                                        <h3 className="cp-card__name">{comp.name}</h3>
                                        <p className="cp-card__desc">{comp.description}</p>
                                    </div>
                                    <div className="cp-card__bottom">
                                        <div className="cp-card__tags">
                                            {comp.tags.slice(0, 3).map(t => (
                                                <span key={t} className="cp-card__tag">{t}</span>
                                            ))}
                                        </div>
                                        <span className="cp-card__cta">
                                            View
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="m9 18 6-6-6-6" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </div>
    );
}
