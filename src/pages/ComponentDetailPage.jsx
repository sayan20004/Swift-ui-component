import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { components } from '../data/components';
import { ComponentMiniPreview } from './HomePage';
import { ErrorBoundary } from '../components/ErrorBoundary';
import './ComponentDetailPage.css';

// A hand-crafted dark Swift syntax theme
const swiftTheme = {
    'code[class*="language-"]': { color: '#abb2bf', background: 'none', fontFamily: "'SF Mono','Fira Code',monospace", fontSize: '13px', lineHeight: '1.7' },
    'token.comment': { color: '#5c6370', fontStyle: 'italic' },
    'token.keyword': { color: '#c678dd' },
    'token.string': { color: '#98c379' },
    'token.number': { color: '#d19a66' },
    'token.function': { color: '#61afef' },
    'token.class-name': { color: '#e5c07b' },
    'token.operator': { color: '#56b6c2' },
    'token.punctuation': { color: '#abb2bf' },
    'token.variable': { color: '#e06c75' },
    'token.property': { color: '#abb2bf' },
    'token.boolean': { color: '#d19a66' },
    'token.attr-name': { color: '#e06c75' },
    'token.builtin': { color: '#56b6c2' },
};

// Helper to determine if a hex color is light or dark
function getThemeFromColor(hex) {
    if (!hex) return 'dark';
    let c = hex.substring(1);      // strip #
    if (c.length === 3) c = c.split('').map(x => x + x).join(''); // expand 3-digit shorthand
    const rgb = parseInt(c, 16);   // convert rrggbb to decimal
    const r = (rgb >> 16) & 0xff;  // extract red
    const g = (rgb >> 8) & 0xff;  // extract green
    const b = (rgb >> 0) & 0xff;  // extract blue
    // per ITU-R BT.709
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luma < 128 ? 'dark' : 'light';
}

const MOCKUPS = [
    { id: 'iphone-15', label: 'iPhone 15 Pro', icon: '/iphoneicon.png', width: 300, height: 620, borderRadius: 48, notchType: 'dynamic-island', color: '#1a1a2a', bgImage: '/iphone.png' },
    { id: 'ipad', label: 'iPad', icon: '/ipadIcon.png', width: 480, height: 640, borderRadius: 20, notchType: 'pill', color: '#181820' },
    { id: 'mac', label: 'MacBook', icon: '/macicon.png', width: 640, height: 420, borderRadius: 8, notchType: 'menubar', color: '#0d0d14' },
];

export default function ComponentDetailPage() {
    const { id } = useParams();
    const comp = components.find(c => c.id === id);

    const [activeTab, setActiveTab] = useState('preview');
    const [activeMockup, setActiveMockup] = useState(MOCKUPS[0]);
    const [copied, setCopied] = useState(false);
    const [bgColor, setBgColor] = useState('wheet');

    const theme = getThemeFromColor(bgColor);

    if (!comp) return <Navigate to="/components" replace />;

    const compIndex = components.findIndex(c => c.id === id);
    const prevComp = components[compIndex - 1];
    const nextComp = components[compIndex + 1];

    const handleCopy = async () => {
        await navigator.clipboard.writeText(comp.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="detail">
            {/* Breadcrumb */}
            <div className="detail__breadcrumb">
                <Link to="/components" className="breadcrumb__link">Components</Link>
                <span className="breadcrumb__sep">/</span>
                <span className="breadcrumb__current">{comp.name}</span>
            </div>

            {/* Title row */}
            <div className="detail__header">
                <div>
                    <div className="detail__title-row">
                        <h1 className="detail__title">{comp.name}</h1>
                        {comp.new && <span className="badge">New</span>}
                    </div>
                    <p className="detail__desc">{comp.description}</p>
                    <div className="detail__tags">
                        {comp.tags.map(t => (
                            <span key={t} className="comp-card-full__tag">{t}</span>
                        ))}
                    </div>
                </div>
                <button className={`btn ${copied ? 'btn-primary' : 'btn-outline'} detail__copy-btn`} onClick={handleCopy}>
                    {copied ? '✓ Copied!' : '⎘ Copy Code'}
                </button>
            </div>

            {/* Tabs */}
            <div className="detail__tabs tabs">
                <button className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                    <img src="/previewIco.png" alt="Preview Icon" style={{ width: 20, height: 20, borderRadius: 5, boxShadow: '0 4px 16px rgba(0,0,0,0.10)' }} />
                    <span style={{ fontSize: 12, fontWeight: 500 }}>Preview</span>
                </button>
                <button className={`tab-btn ${activeTab === 'code' ? 'active' : ''}`} onClick={() => setActiveTab('code')} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                    <img src="/xCode.png" alt="Code Icon" style={{ width: 20, height: 20, borderRadius: 5, boxShadow: '0 4px 16px rgba(0,0,0,0.10)' }} />
                    <span style={{ fontSize: 12, fontWeight: 500 }}>Code</span>
                </button>
            </div>

            <AnimatePresence mode="wait">
                {activeTab === 'preview' ? (
                    <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                        <div className="mockup-tester">
                            {/* Mockup Selector */}
                            <div className="mockup-selector">
                                {MOCKUPS.map(m => (
                                    <button
                                        key={m.id}
                                        className={`mockup-sel-btn ${activeMockup.id === m.id ? 'active' : ''}`}
                                        onClick={() => setActiveMockup(m)}
                                    >
                                        {m.icon.endsWith('.png') ? (
                                            <img src={m.icon} alt={m.label} style={{ width: 18, height: 18, objectFit: 'contain' }} />
                                        ) : (
                                            <span style={{fontSize:'17px'}}>{m.icon}</span>
                                        )}
                                        <span className="mockup-sel-label">{m.label}</span>
                                    </button>
                                ))}

                                {/* Background picker */}
                                <div className="mockup-bg-picker">
                                    <span className="mockup-bg-label">Background</span>
                                    <div className="mockup-bg-swatches">
                                        {[ '#ffffff', '#f0f4ff'].map(c => (
                                            <button
                                                key={c}
                                                className={`swatch ${bgColor === c ? 'active' : ''}`}
                                                style={{ background: c, border: bgColor === c ? '2px solid #4f8ef7' : '2px solid transparent' }}
                                                onClick={() => setBgColor(c)}
                                            />
                                        ))}
                                        {/* <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} className="swatch swatch--color-input" title="Custom color" /> */}
                                    </div>
                                </div>
                            </div>

                            {/* Device Canvas */}
                            <div className="mockup-canvas" style={{ background: bgColor }}>
                                <motion.div
                                    key={activeMockup.id}
                                    className="mockup-device-wrap"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                                >
                                    {activeMockup.id === 'mac' ? (
                                        <MacMockup comp={comp} mockup={activeMockup} theme={activeMockup.bgImage ? 'dark' : theme} />
                                    ) : activeMockup.id === 'ipad' ? (
                                        <IpadMockup comp={comp} mockup={activeMockup} theme={activeMockup.bgImage ? 'dark' : theme} />
                                    ) : (
                                        <IphoneMockup comp={comp} mockup={activeMockup} theme={activeMockup.bgImage ? 'dark' : theme} />
                                    )}
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div key="code" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                        <div className="code-pane">
                            <div className="code-pane__topbar">
                                <div className="code-pane__dots">
                                    <span /><span /><span />
                                </div>
                                <span className="code-pane__filename">{comp.id}.swift</span>
                                <button className={`btn ${copied ? 'btn-primary' : 'btn-ghost'} code-pane__copy`} onClick={handleCopy}>
                                    {copied ? '✓ Copied' : 'Copy'}
                                </button>
                            </div>
                            <div className="code-pane__body">
                                <SyntaxHighlighter
                                    language="swift"
                                    style={swiftTheme}
                                    customStyle={{ margin: 0, padding: '24px', background: 'transparent', fontSize: '13px' }}
                                    showLineNumbers
                                    lineNumberStyle={{ color: 'rgba(255,255,255,0.15)', marginRight: 20, fontSize: 12 }}
                                >
                                    {comp.code}
                                </SyntaxHighlighter>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Usage guide */}
            <div className="usage-section">
                <h2 className="usage-section__title">How to use</h2>
                <div className="usage-steps">
                    <div className="usage-step">
                        <div className="usage-step__num">1</div>
                        <div>
                            <div className="usage-step__title">Copy the code</div>
                            <div className="usage-step__desc">Click the "Copy Code" button above to copy the SwiftUI component code to your clipboard.</div>
                        </div>
                    </div>
                    <div className="usage-step">
                        <div className="usage-step__num">2</div>
                        <div>
                            <div className="usage-step__title">Paste into Xcode</div>
                            <div className="usage-step__desc">Open your Xcode project, create a new Swift file, and paste the component code.</div>
                        </div>
                    </div>
                    <div className="usage-step">
                        <div className="usage-step__num">3</div>
                        <div>
                            <div className="usage-step__title">Customize & use</div>
                            <div className="usage-step__desc">Adjust the parameters to match your app's design system, then use it just like any SwiftUI view.</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="detail__nav">
                {prevComp ? (
                    <Link to={`/components/${prevComp.id}`} className="detail__nav-btn">
                        <span className="detail__nav-dir">← Previous</span>
                        <span className="detail__nav-name">{prevComp.name}</span>
                    </Link>
                ) : <div />}
                {nextComp ? (
                    <Link to={`/components/${nextComp.id}`} className="detail__nav-btn">
                        <span className="detail__nav-dir">Next →</span>
                        <span className="detail__nav-name">{nextComp.name}</span>
                    </Link>
                ) : <div />}
            </div>
        </div>
    );
}

/* ── Device Mockup Components ── */

function IphoneMockup({ comp, mockup, theme }) {
    const isDynamicIsland = mockup.notchType === 'dynamic-island';

    return (
        <ErrorBoundary>
            <div className={`iphone-device ${mockup.bgImage ? 'has-image-bg' : ''}`} style={{
                width: mockup.width,
                height: mockup.height,
                borderRadius: mockup.borderRadius,
                background: mockup.color,
            }}>
                {/* Side buttons */}
                {!mockup.bgImage && (
                    <>
                        <div className="iphone-side-btn iphone-side-btn--left" style={{ top: 100, height: 40 }} />
                        <div className="iphone-side-btn iphone-side-btn--left" style={{ top: 155, height: 60 }} />
                        <div className="iphone-side-btn iphone-side-btn--left" style={{ top: 225, height: 60 }} />
                        <div className="iphone-side-btn iphone-side-btn--right" style={{ top: 140, height: 80 }} />
                    </>
                )}

                {/* Screen */}
                <div className="iphone-screen" style={{
                    borderRadius: mockup.borderRadius - 4,
                    backgroundImage: mockup.bgImage ? `url(${mockup.bgImage})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}>
                    {/* Dynamic Island or Notch */}
                    {!mockup.bgImage && (
                        isDynamicIsland ? (
                            <div className="dynamic-island">
                                <div className="dynamic-island__camera" />
                            </div>
                        ) : (
                            <div className="iphone-notch" style={{ width: mockup.notchType === 'pill' ? 80 : 130 }} />
                        )
                    )}

                    {/* Status bar */}
                    {!mockup.bgImage && (
                        <div className="iphone-status">
                            <span>9:41</span>
                            <div className="status-icons">
                                <span>●●●</span>
                                <span>WiFi</span>
                                <span>🔋</span>
                            </div>
                        </div>
                    )}

                    {/* Component Preview */}
                    <div className="iphone-content">
                        <ComponentMiniPreview type={comp.preview} theme={theme} />
                        <div className="iphone-comp-label" style={{ color: theme === 'dark' ? 'black' : 'black' }}>{comp.name}</div>
                    </div>

                    {/* Home Indicator */}
                    <div className="iphone-home-indicator" />
                </div>
            </div>
        </ErrorBoundary>
    );
}

function IpadMockup({ comp, mockup, theme }) {
    return (
        <div className="ipad-device" style={{ width: mockup.width, height: mockup.height, borderRadius: mockup.borderRadius, background: mockup.color }}>
            {/* Side buttons */}
            <div className="ipad-side-btn ipad-side-btn--top" />
            <div className="ipad-side-btn ipad-side-btn--right" />

            {/* Screen */}
            <div className="ipad-screen" style={{ borderRadius: mockup.borderRadius - 4 }}>
                <div className="ipad-camera" />
                {/* Navigation bar */}
                <div className="ipad-nav">
                    <div className="ipad-nav__back">‹</div>
                    <div className="ipad-nav__title">{comp.name}</div>
                    <div className="ipad-nav__action">···</div>
                </div>
                {/* Content */}
                <div className="ipad-content">
                    <div className="ipad-sidebar">
                        <div className="ipad-sidebar__item active">Preview</div>
                        <div className="ipad-sidebar__item">Details</div>
                        <div className="ipad-sidebar__item">Props</div>
                    </div>
                    <div className="ipad-main">
                        <ComponentMiniPreview type={comp.preview} theme={theme} />
                    </div>
                </div>
                <div className="ipad-home-bar" />
            </div>
        </div>
    );
}

function MacMockup({ comp, mockup, theme }) {
    return (
        <div className="mac-wrap">
            {/* Screen */}
            <div className="mac-device" style={{ width: mockup.width, height: mockup.height, background: mockup.color, borderRadius: 12 }}>
                {/* Menu bar */}
                <div className="mac-menubar">
                    <div className="mac-menubar__dots">
                        <span style={{ background: '#ff5f57' }} />
                        <span style={{ background: '#febc2e' }} />
                        <span style={{ background: '#28c840' }} />
                    </div>
                    <div className="mac-menubar__title"> {comp.name}</div>
                    <div className="mac-menubar__right">

                    </div>
                </div>

                {/* App chrome */}
                <div className="mac-content">
                    {/* Toolbar */}
                    <div className="mac-toolbar">
                        <div className="mac-toolbar__tabs tabs" style={{ maxWidth: 320 }}>
                            <button className="tab-btn active" style={{ fontSize: 12 }}>Preview</button>
                            <button className="tab-btn" style={{ fontSize: 12 }}>Code</button>
                        </div>
                        <div className="mac-toolbar__info">{comp.name}</div>
                    </div>
                    {/* Preview area */}
                    <div className="mac-preview">
                        <ComponentMiniPreview type={comp.preview} theme={theme} />
                    </div>
                </div>

                {/* Notch */}
                <div className="mac-notch" />
            </div>
            {/* Stand */}
            <div className="mac-stand">
                <div className="mac-stand__neck" />
                <div className="mac-stand__base" />
            </div>
        </div>
    );
}
