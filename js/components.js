const { useState, useEffect, useRef } = React;

window.Portfolio = window.Portfolio || {};

window.Portfolio.Icon = function ({ kind, size = 16 }) {
    const props = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.85,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true"
    };

    switch (kind) {
        case "link":
        case "arrowUpRight":
            return (
                <svg {...props}>
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                </svg>
            );
        case "eye":
            return (
                <svg {...props}>
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                </svg>
            );
        case "github":
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
            );
        case "li":
        case "linkedin":
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            );
        case "mail":
            return (
                <svg {...props}>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 6l-10 7L2 6" />
                </svg>
            );
        case "download":
            return (
                <svg {...props}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
            );
        case "copy":
            return (
                <svg {...props}>
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
            );
        case "check":
            return (
                <svg {...props}>
                    <polyline points="20 6 9 17 4 12" />
                </svg>
            );
        case "play":
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
            );
        case "pause":
            return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
            );
        case "mapPin":
            return (
                <svg {...props}>
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            );
        case "grad":
            return (
                <svg {...props}>
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5" />
                </svg>
            );
        case "sparkles":
            return (
                <svg {...props}>
                    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
                    <path d="M19 3v4M21 5h-4M5 17v4M7 19H3" />
                </svg>
            );
        case "video":
            return (
                <svg {...props}>
                    <polygon points="23 7 16 12 23 17 23 7" />
                    <rect x="1" y="5" width="15" height="14" rx="2" />
                </svg>
            );
        case "thumbUp":
            return (
                <svg {...props}>
                    <path d="M7 10v12" />
                    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                </svg>
            );
        case "thumbDown":
            return (
                <svg {...props}>
                    <path d="M17 14V2" />
                    <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
                </svg>
            );
        case "hand":
            return (
                <svg {...props}>
                    <path d="M18 11V6a2 2 0 0 0-4 0v4" />
                    <path d="M14 10V4a2 2 0 0 0-4 0v6" />
                    <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
                    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
                </svg>
            );
        case "close":
            return (
                <svg {...props}>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
            );
        case "chevLeft":
            return (
                <svg {...props}>
                    <polyline points="15 18 9 12 15 6" />
                </svg>
            );
        case "chevRight":
            return (
                <svg {...props}>
                    <polyline points="9 18 15 12 9 6" />
                </svg>
            );
        case "chevUp":
            return (
                <svg {...props}>
                    <polyline points="18 15 12 9 6 15" />
                </svg>
            );
        case "chevDown":
            return (
                <svg {...props}>
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            );
        case "menu":
            return (
                <svg {...props}>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
            );
        default:
            return (
                <svg {...props}>
                    <circle cx="12" cy="12" r="3" />
                </svg>
            );
    }
};

// Apple iPhone Pro / Samsung Galaxy Ultra Keynote Showcase Stage
window.Portfolio.HeroPhotoDeck = function ({ frames, onOpenGallery }) {
    const Icon = window.Portfolio.Icon;
    const [activeIdx, setActiveIdx] = useState(0);
    const [playing, setPlaying] = useState(true);
    const touchStartX = useRef(null);

    useEffect(() => {
        if (!playing || !frames.length) return;
        const id = setInterval(() => {
            setActiveIdx((i) => (i + 1) % frames.length);
        }, 5000);
        return () => clearInterval(id);
    }, [playing, frames.length]);

    const current = frames[activeIdx] || frames[0];

    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const onTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 40) {
            if (dx < 0) setActiveIdx((i) => (i + 1) % frames.length);
            else setActiveIdx((i) => (i - 1 + frames.length) % frames.length);
        }
    };

    return (
        <div className="heroStageWrap">
            <div
                className="heroStage"
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
            >
                {frames.map((frame, i) => (
                    <img
                        key={frame.src}
                        src={frame.src}
                        alt={frame.title}
                        className={`heroStageImg ${i === activeIdx ? "active" : ""}`}
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding="async"
                    />
                ))}
                <div className="heroStageScrim" />

                <div className="heroStageContent">
                    <span className="heroStageEyebrow">{current.eyebrow}</span>
                    <h2 className="heroStageTitle">{current.title}</h2>
                    <div className="heroStageFoot">
                        <span className="heroStageMeta">{current.meta}</span>
                        <button type="button" className="appleTextLink" onClick={onOpenGallery}>
                            View all 20 frames <Icon kind="chevRight" size={14} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Apple Keynote Floating Media Pill Controls */}
            <div className="stageControls" aria-label="Hero showcase controls">
                <button
                    type="button"
                    className="stagePlayBtn"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause showcase" : "Play showcase"}
                >
                    <Icon kind={playing ? "pause" : "play"} size={13} />
                </button>
                <div className="stageDotPill" role="tablist" aria-label="Featured frames">
                    {frames.map((frame, i) => (
                        <button
                            key={frame.src}
                            type="button"
                            role="tab"
                            aria-selected={i === activeIdx}
                            aria-label={frame.eyebrow}
                            className={`stageDot ${i === activeIdx ? "active" : ""} ${playing ? "isPlaying" : ""}`}
                            onClick={() => setActiveIdx(i)}
                        >
                            <span className="stageDotFill" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Apple "Get the highlights" / Samsung Flagship Horizontal Snap Carousel
window.Portfolio.HighlightsCarousel = function ({ items }) {
    const Icon = window.Portfolio.Icon;
    const trackRef = useRef(null);
    const [canPrev, setCanPrev] = useState(false);
    const [canNext, setCanNext] = useState(true);

    const updateNav = () => {
        const el = trackRef.current;
        if (!el) return;
        setCanPrev(el.scrollLeft > 12);
        setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 12);
    };

    useEffect(() => {
        updateNav();
        window.addEventListener("resize", updateNav, { passive: true });
        return () => window.removeEventListener("resize", updateNav);
    }, []);

    const nudge = (dir) => {
        const el = trackRef.current;
        if (!el) return;
        const step = Math.min(540, Math.max(280, el.clientWidth * 0.72));
        el.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    return (
        <div className="highlightsWrap">
            <div
                ref={trackRef}
                className="highlightsTrack"
                onScroll={updateNav}
            >
                {items.map((item) => (
                    <article key={item.id} className="highlightSlide">
                        <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                        <div className="highlightScrim" />
                        <div className="highlightCopy">
                            <span className="highlightEyebrow">{item.eyebrow}</span>
                            <h3>{item.title}</h3>
                            <p>{item.body}</p>
                        </div>
                        <div className="highlightFoot">
                            <span className="highlightStatPill">{item.stat}</span>
                        </div>
                    </article>
                ))}
            </div>

            <div className="carouselControls">
                <button
                    type="button"
                    className="carouselBtn"
                    onClick={() => nudge(-1)}
                    disabled={!canPrev}
                    aria-label="Scroll highlights left"
                >
                    <Icon kind="chevLeft" size={18} />
                </button>
                <button
                    type="button"
                    className="carouselBtn"
                    onClick={() => nudge(1)}
                    disabled={!canNext}
                    aria-label="Scroll highlights right"
                >
                    <Icon kind="chevRight" size={18} />
                </button>
            </div>
        </div>
    );
};

// Native-Style Full-Screen Lightbox with Touch Swipe & Bottom Filmstrip Scrubber
window.Portfolio.Lightbox = function ({ items, index, onClose, onNavigate }) {
    const Icon = window.Portfolio.Icon;
    const touchStartX = useRef(null);
    const activeThumbRef = useRef(null);

    useEffect(() => {
        if (index === null) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
            if (e.key === "ArrowRight") onNavigate((index + 1) % items.length);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [index, items.length, onClose, onNavigate]);

    useEffect(() => {
        if (activeThumbRef.current) {
            activeThumbRef.current.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
    }, [index]);

    if (index === null || !items[index]) return null;
    const item = items[index];

    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const onTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 40) {
            if (dx < 0) onNavigate((index + 1) % items.length);
            else onNavigate((index - 1 + items.length) % items.length);
        }
    };

    return (
        <div className="lightboxOverlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
            <div
                className="lightboxShell"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
            >
                <div className="lightboxTop">
                    <div className="lightboxMetaTop">
                        <span className="monoIndex">{item.id} / {String(items.length).padStart(2, "0")}</span>
                        <span className="lightboxSep">·</span>
                        <span className="lightboxCat">{item.category}</span>
                    </div>
                    <button type="button" className="iconCircleBtn" onClick={onClose} aria-label="Close lightbox">
                        <Icon kind="close" size={18} />
                    </button>
                </div>

                <div className="lightboxStage">
                    <button
                        type="button"
                        className="lightboxArrow prev"
                        onClick={() => onNavigate((index - 1 + items.length) % items.length)}
                        aria-label="Previous photograph"
                    >
                        <Icon kind="chevLeft" size={20} />
                    </button>

                    <img key={item.src} src={item.src} alt={item.title} className="lightboxImg" />

                    <button
                        type="button"
                        className="lightboxArrow next"
                        onClick={() => onNavigate((index + 1) % items.length)}
                        aria-label="Next photograph"
                    >
                        <Icon kind="chevRight" size={20} />
                    </button>
                </div>

                <div className="lightboxFooter">
                    <div>
                        <h3 className="lightboxTitle">{item.title}</h3>
                        <p className="lightboxCaption">{item.caption}</p>
                    </div>
                    <div className="lightboxLoc">
                        <Icon kind="mapPin" size={14} />
                        {item.location}
                    </div>
                </div>

                <div className="lightboxStrip" aria-label="Photograph filmstrip">
                    {items.map((p, i) => (
                        <button
                            key={p.id}
                            ref={i === index ? activeThumbRef : null}
                            type="button"
                            className={`lightboxThumb ${i === index ? "active" : ""}`}
                            onClick={() => onNavigate(i)}
                            aria-label={`View ${p.title}`}
                        >
                            <img src={p.src} alt="" loading="lazy" decoding="async" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
