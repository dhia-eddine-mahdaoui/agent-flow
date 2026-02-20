import React, { useEffect, useRef, useState } from 'react';
import { AgentConfig } from '../../hooks/useAgentConfig';
import {
    TONES, VOICES, LANGUAGES, FONTS, BUBBLE_SHAPES, THEME_COLORS
} from '../../data/mockData';
import { simulateScrape, generateScrapeLog } from '../../services/aiService';
import ChatWidgetPreview from '../TrialChat/ChatWidgetPreview';
import './ConfigurationView.css';

interface ConfigurationViewProps {
    config: AgentConfig;
    update: <K extends keyof AgentConfig>(key: K, val: AgentConfig[K]) => void;
    setMany: (p: Partial<AgentConfig>) => void;
    onDone: () => void;
}

const ConfigurationView: React.FC<ConfigurationViewProps> = ({ config, update, setMany, onDone }) => {
    const [scrapeProgress, setScrapeProgress] = useState(0);
    const [logEntries, setLogEntries] = useState<Array<{ status: string; url: string }>>([]);
    const [scrapeDone, setScrapeDone] = useState(false);
    const [pagesCount, setPagesCount] = useState(0);
    const [customColor, setCustomColor] = useState('');
    const logRef = useRef<HTMLDivElement>(null);
    const fileRef = useRef<HTMLInputElement>(null);
    const logTemplate = useRef<Array<{ status: string; url: string }>>([]);

    // Start scraping simulation when component mounts
    useEffect(() => {
        let isCancelled = false;

        async function runScrape() {
            const info = await simulateScrape(config.sourceUrl || 'https://example.com');
            if (isCancelled) return;
            setMany({ siteInfo: info });
            setPagesCount(info.pageCount);

            logTemplate.current = generateScrapeLog(info.domain);
            let logIdx = 0;
            let progress = 5;

            const interval = setInterval(() => {
                if (isCancelled) { clearInterval(interval); return; }

                progress = Math.min(progress + Math.random() * 7 + 3, 100);
                setScrapeProgress(Math.round(progress));

                if (logIdx < logTemplate.current.length) {
                    setLogEntries(prev => [logTemplate.current[logIdx], ...prev]);
                    logIdx++;
                }

                if (progress >= 100) {
                    clearInterval(interval);
                    setScrapeDone(true);
                    // Auto-name agent based on site
                    if (!config.agentName || config.agentName === 'Nexus Assistant') {
                        update('agentName', `${info.title} Assistant`);
                    }
                }
            }, 700);
        }

        runScrape();
        return () => { isCancelled = true; };
    }, []); // Only run once

    useEffect(() => {
        if (logRef.current) logRef.current.scrollTop = 0;
    }, [logEntries]);

    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (scrapeProgress / 100) * circumference;

    const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => update('avatarUrl', ev.target?.result as string);
        reader.readAsDataURL(file);
    };

    return (
        <div className="config-shell">
            {/* ── Top Bar ── */}
            <header className="config-topbar">
                <div className="config-topbar__logo">
                    <div className="logo-icon">
                        <span className="material-symbols-outlined">smart_toy</span>
                    </div>
                    <span className="logo-brand">AgentFlow</span>
                    <span className="logo-sub">v2.0</span>
                </div>
                <nav className="config-topbar__nav">
                    <div className="config-topbar__step config-topbar__step--done">
                        <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>check_circle</span>
                        Setup
                    </div>
                    <div className="config-topbar__step config-topbar__step--active">
                        <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>tune</span>
                        Configure
                    </div>
                    <div className={`config-topbar__step ${scrapeDone ? '' : 'config-topbar__step--locked'}`}>
                        <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>chat</span>
                        Trial Chat
                    </div>
                </nav>
                <div className="config-topbar__right">
                    <div className="live-badge">
                        <span className="live-badge__dot" />
                        {scrapeDone ? 'Indexed' : 'Indexing...'}
                    </div>
                </div>
            </header>

            {/* ── Body ── */}
            <div className="config-body">
                {/* ── Left: Scraping Panel ── */}
                <aside className="scrape-panel">
                    <p className="panel-section-label">
                        <span className="material-symbols-outlined">cloud_download</span>
                        Data Acquisition
                    </p>

                    {/* Site info */}
                    {config.sourceUrl && (
                        <div className="scrape-site-info">
                            <span className="material-symbols-outlined" style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>language</span>
                            <span>{config.sourceUrl.replace(/https?:\/\/(www\.)?/, '')}</span>
                        </div>
                    )}

                    {/* Progress ring */}
                    <div className="scrape-ring-wrap">
                        <svg className="scrape-ring" viewBox="0 0 100 100">
                            <circle className="scrape-ring__track" cx="50" cy="50" r="45"
                                fill="transparent" stroke="currentColor" strokeWidth="5" />
                            <circle
                                className="scrape-ring__fill"
                                cx="50" cy="50" r="45"
                                fill="transparent"
                                stroke="currentColor"
                                strokeWidth="5"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                                strokeLinecap="round"
                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.7s ease' }}
                            />
                        </svg>
                        <div className="scrape-ring__center">
                            <span className="scrape-ring__pct">{scrapeProgress}%</span>
                            <span className="scrape-ring__label">INDEXED</span>
                        </div>
                    </div>

                    {scrapeDone ? (
                        <div className="scrape-done-badge">
                            <span className="material-symbols-outlined">check_circle</span>
                            {pagesCount} pages indexed!
                        </div>
                    ) : (
                        <p className="scrape-status">
                            <span className="scrape-dot" />
                            Analyzing content...
                        </p>
                    )}

                    {/* Log */}
                    <div className="log-header">
                        <span>Real-time Feed</span>
                        {!scrapeDone && <span className="log-ping" />}
                    </div>
                    <div className="log-feed" ref={logRef}>
                        {logEntries.map((e, i) => (
                            <div key={i} className={`log-entry log-entry--${e.status === 'OK' ? 'ok' : e.status === '404' ? 'warn' : 'info'}`}>
                                <span className="log-status">[{e.status}]</span>
                                <span className="log-url">{e.url}</span>
                            </div>
                        ))}
                    </div>

                    {scrapeDone && (
                        <button className="btn-continue animate-slide-down" onClick={onDone}>
                            <span className="material-symbols-outlined">rocket_launch</span>
                            Start Trial Chat
                        </button>
                    )}

                    {/* Topics found */}
                    {config.siteInfo && scrapeDone && (
                        <div className="scrape-topics">
                            <p className="scrape-topics__label">Topics detected</p>
                            <div className="scrape-topics__pills">
                                {config.siteInfo.topics.map(t => (
                                    <span key={t} className="topic-pill">{t}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </aside>

                {/* ── Middle: Controls ── */}
                <section className="controls-panel">
                    <div className="controls-panel__inner">
                        <header className="controls-header">
                            <h1>Configure Your Agent</h1>
                            <p>Define how your agent looks, talks, and behaves.</p>
                        </header>

                        <div className="config-sections">
                            {/* ── Identity ── */}
                            <div className="config-section">
                                <div className="config-section__title">
                                    <span className="material-symbols-outlined">fingerprint</span>
                                    Identity
                                </div>

                                {/* Avatar upload */}
                                <div className="avatar-upload-row">
                                    <div className="avatar-preview" onClick={() => fileRef.current?.click()}>
                                        {config.avatarUrl
                                            ? <img src={config.avatarUrl} alt="Agent avatar" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                            : (
                                                <>
                                                    <span className="material-symbols-outlined" style={{ fontSize: '1.8rem', color: '#94a3b8' }}>smart_toy</span>
                                                    <span className="avatar-preview__hint">Upload</span>
                                                </>
                                            )}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-primary)' }}>Agent Avatar</p>
                                        <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>PNG or JPG, max 2MB</p>
                                        <button className="btn-upload" onClick={() => fileRef.current?.click()}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '0.9rem' }}>upload</span>
                                            {config.avatarUrl ? 'Change photo' : 'Upload photo'}
                                        </button>
                                        <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
                                    </div>
                                </div>

                                <div className="field-row">
                                    <div className="field-group">
                                        <label>Agent Name</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Nexus Assistant"
                                            value={config.agentName}
                                            onChange={e => update('agentName', e.target.value)}
                                        />
                                    </div>
                                    <div className="field-group">
                                        <label>Language</label>
                                        <div className="select-wrap">
                                            <span className="material-symbols-outlined select-wrap__icon">language</span>
                                            <select value={config.language} onChange={e => update('language', e.target.value)}>
                                                {LANGUAGES.map(l => (
                                                    <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ── Tone ── */}
                            <div className="config-section">
                                <div className="config-section__title">
                                    <span className="material-symbols-outlined">record_voice_over</span>
                                    Personality Tone
                                </div>
                                <div className="tone-grid">
                                    {TONES.map(t => (
                                        <button
                                            key={t.id}
                                            className={`tone-btn ${config.tone === t.id ? 'tone-btn--active' : ''}`}
                                            onClick={() => update('tone', t.id)}
                                            aria-pressed={config.tone === t.id}
                                        >
                                            <span className="material-symbols-outlined">{t.icon}</span>
                                            <span className="tone-btn__label">{t.label}</span>
                                            <span className="tone-btn__desc">{t.desc}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* ── Voice ── */}
                            <div className="config-section">
                                <div className="config-section__title">
                                    <span className="material-symbols-outlined">waves</span>
                                    Synthetic Voice
                                </div>
                                <div className="voice-list">
                                    {VOICES.map(v => (
                                        <button
                                            key={v.id}
                                            className={`voice-item ${config.voice === v.id ? 'voice-item--active' : ''}`}
                                            onClick={() => update('voice', v.id)}
                                        >
                                            <div className={`voice-item__avatar ${config.voice === v.id ? 'voice-item__avatar--active' : ''}`}>
                                                <span className="material-symbols-outlined">mic</span>
                                            </div>
                                            <div className="voice-item__info">
                                                <strong>{v.label}</strong>
                                                <span>{v.desc}</span>
                                            </div>
                                            {config.voice === v.id && (
                                                <span className="material-symbols-outlined voice-item__check">check_circle</span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* ── Appearance ── */}
                            <div className="config-section">
                                <div className="config-section__title">
                                    <span className="material-symbols-outlined">palette</span>
                                    Appearance
                                </div>

                                <div className="field-group">
                                    <label>Font Family</label>
                                    <div className="font-grid">
                                        {FONTS.map(f => (
                                            <button
                                                key={f.id}
                                                className={`font-btn ${config.font === f.id ? 'font-btn--active' : ''}`}
                                                style={{ fontFamily: f.family }}
                                                onClick={() => update('font', f.id)}
                                            >
                                                {f.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="field-group">
                                    <label>Theme Color</label>
                                    <div className="color-row">
                                        <div className="color-swatches">
                                            {THEME_COLORS.map(c => (
                                                <button
                                                    key={c.id}
                                                    className={`color-swatch ${config.themeColor === c.color ? 'color-swatch--active' : ''}`}
                                                    style={{ background: c.color }}
                                                    onClick={() => { update('themeColor', c.color); setCustomColor(''); }}
                                                    title={c.label}
                                                    aria-label={c.label}
                                                >
                                                    {config.themeColor === c.color && (
                                                        <span className="material-symbols-outlined" style={{ fontSize: '0.9rem', color: 'white' }}>check</span>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                        {/* Custom color picker */}
                                        <div className="custom-color-wrap" title="Custom color">
                                            <input
                                                type="color"
                                                value={customColor || config.themeColor}
                                                onChange={e => { setCustomColor(e.target.value); update('themeColor', e.target.value); }}
                                                className="custom-color-input"
                                            />
                                            <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'var(--text-muted)', pointerEvents: 'none', position: 'absolute' }}>colorize</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="field-group">
                                    <label>Bubble Shape</label>
                                    <div className="shape-row">
                                        {BUBBLE_SHAPES.map(s => (
                                            <button
                                                key={s.id}
                                                className={`shape-btn ${config.bubbleShape === s.id ? 'shape-btn--active' : ''}`}
                                                onClick={() => update('bubbleShape', s.id)}
                                            >
                                                <div className="shape-btn__demo" style={{ borderRadius: s.radius, background: config.themeColor }} />
                                                <span>{s.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="field-group">
                                    <label>Bubble Size</label>
                                    <input type="range" min="20" max="80" value={config.bubbleSize} onChange={e => update('bubbleSize', Number(e.target.value))} />
                                    <div className="range-labels"><span>Compact</span><span>Comfortable</span><span>Large</span></div>
                                </div>

                                <div className="field-group">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <label>Response Detail</label>
                                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary)', background: 'rgba(79,70,229,0.08)', padding: '0.15rem 0.5rem', borderRadius: '6px' }}>
                                            {config.responseDetail < 33 ? 'Concise' : config.responseDetail < 66 ? 'Balanced' : 'Detailed'}
                                        </span>
                                    </div>
                                    <input type="range" min="0" max="100" value={config.responseDetail} onChange={e => update('responseDetail', Number(e.target.value))} />
                                    <div className="range-labels"><span>Concise</span><span>Balanced</span><span>Detailed</span></div>
                                </div>
                            </div>
                        </div>

                        <div className="controls-footer">
                            <button className="btn-discard" onClick={() => window.location.reload()}>← Start Over</button>
                            <button className="btn-save" onClick={onDone} disabled={!scrapeDone}>
                                {scrapeDone ? (
                                    <><span className="material-symbols-outlined">chat</span>Launch Trial Chat</>
                                ) : (
                                    <><span className="material-symbols-outlined" style={{ animation: 'spin 1s linear infinite' }}>hourglass_top</span>Indexing site...</>
                                )}
                            </button>
                        </div>
                    </div>
                </section>

                {/* ── Right: Live Preview ── */}
                <section className="preview-panel">
                    <div className="preview-panel__bg-glow" style={{ background: `radial-gradient(circle, ${config.themeColor}22 0%, transparent 70%)` }} />
                    <div className="preview-panel__bg-glow preview-panel__bg-glow--2" />
                    <div className="preview-panel__content">
                        <div className="preview-label">
                            <span className="material-symbols-outlined">visibility</span>
                            Live Preview
                            <div className="preview-dots">
                                <span /><span /><span className="preview-dots__active" style={{ background: config.themeColor }} />
                            </div>
                        </div>
                        <ChatWidgetPreview config={config} />
                    </div>
                </section>
            </div>

            {/* ── Status bar ── */}
            <div className="status-bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="status-bar__dot" style={{ background: scrapeDone ? '#10b981' : config.themeColor }} />
                    <span>{scrapeDone ? 'INDEX COMPLETE' : `SCRAPING · ${scrapeProgress}%`}</span>
                    <span style={{ margin: '0 0.5rem', opacity: 0.2 }}>|</span>
                    <span>MODEL: GEMINI-2.5-PRO</span>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    {config.siteInfo && <span title={config.siteInfo.domain}>DOMAIN: {config.siteInfo.domain}</span>}
                    <span>AGENT: {config.agentId}</span>
                </div>
            </div>
        </div>
    );
};

export default ConfigurationView;
