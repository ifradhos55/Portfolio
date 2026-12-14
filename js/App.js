const { useMemo, useState, useEffect, useRef } = React;

window.Portfolio = window.Portfolio || {};

function AirScroll({ active, onError, onStop }) {
    const Icon = window.Portfolio.Icon;
    const [showCam, setShowCam] = useState(false);
    const [ui, setUi] = useState({
        status: "loading",
        hasHand: false,
        direction: 0,
        gesture: "none"
    });

    const trackerRef = useRef(null);
    const previewVideoRef = useRef(null);
    const handlers = useRef({ onError, onStop });
    handlers.current = { onError, onStop };

    useEffect(() => {
        if (!active) return;
        const tracker = new window.Portfolio.HandTracker();
        const motion = new window.Portfolio.AirScrollMotion({
            baseSpeed: 740,
            staleMs: 420,
            smooth: true
        });
        trackerRef.current = tracker;

        let rafId = null;
        setUi({ status: "loading", hasHand: false, direction: 0, gesture: "none" });

        tracker.addEventListener("tracking-update", ({ detail }) => {
            motion.update(detail.direction, detail.capturedAt);

            setUi((prev) => {
                const nextGesture = detail.gesture || (detail.hasHand ? "paused" : "none");
                if (
                    prev.direction === detail.direction &&
                    prev.hasHand === detail.hasHand &&
                    prev.gesture === nextGesture
                ) {
                    return prev;
                }
                return {
                    ...prev,
                    direction: detail.direction,
                    hasHand: detail.hasHand,
                    gesture: nextGesture
                };
            });
        });

        tracker.addEventListener("tracking-status", ({ detail }) => {
            setUi((prev) => ({ ...prev, status: detail.status }));
        });

        tracker.addEventListener("tracking-error", ({ detail }) => {
            handlers.current.onError(detail.message);
        });

        tracker.addEventListener("tracking-stopped", () => {
            handlers.current.onStop();
        });

        const loop = (now) => {
            const delta = motion.step(now);
            if (Math.abs(delta) > 0.12) {
                window.scrollBy(0, delta);
            }
            if (now - motion.updatedAt > 460) {
                setUi((prev) =>
                    prev.direction === 0 && !prev.hasHand
                        ? prev
                        : { ...prev, direction: 0, hasHand: false, gesture: "none" }
                );
            }
            rafId = requestAnimationFrame(loop);
        };

        rafId = requestAnimationFrame(loop);
        tracker.start();

        return () => {
            cancelAnimationFrame(rafId);
            tracker.stop();
            motion.reset();
            trackerRef.current = null;
        };
    }, [active]);

    useEffect(() => {
        if (!active || !trackerRef.current) return;
        trackerRef.current.attachPreview(showCam ? previewVideoRef.current : null);
    }, [active, showCam, ui.status]);

    if (!active) return null;

    const stateTone =
        ui.status === "loading"
            ? "loading"
            : ui.direction < 0
                ? "up"
                : ui.direction > 0
                    ? "down"
                    : ui.hasHand
                        ? "paused"
                        : "idle";

    const statusLabel =
        ui.status === "loading"
            ? "Starting camera…"
            : ui.direction < 0
                ? "Scrolling up"
                : ui.direction > 0
                    ? "Scrolling down"
                    : ui.hasHand
                        ? "Paused · Open palm"
                        : "Show thumb up or down";

    const camBadge =
        ui.direction < 0
            ? "↑ Up"
            : ui.direction > 0
                ? "↓ Down"
                : ui.hasHand
                    ? "Paused"
                    : "Ready";

    return (
        <aside className={`airDock tone-${stateTone}`} role="region" aria-label="Air-Scroll Controls">
            <div className="airDockHead">
                <div className="airDockBrand">
                    <span className={`airStatusDot ${stateTone}`} />
                    <strong>Air-Scroll</strong>
                </div>
                <div className="airDockTools">
                    <button
                        type="button"
                        className={`airChipBtn ${showCam ? "active" : ""}`}
                        onClick={() => setShowCam((v) => !v)}
                        title="Toggle mirrored camera preview"
                        aria-pressed={showCam}
                    >
                        <Icon kind="video" size={12} />
                        <span>Cam</span>
                    </button>
                    <button
                        type="button"
                        className="airCloseBtn"
                        onClick={onStop}
                        aria-label="Turn off Air-Scroll"
                    >
                        <Icon kind="close" size={14} />
                    </button>
                </div>
            </div>

            {showCam && (
                <div className="airCamWrap">
                    <video ref={previewVideoRef} muted playsInline autoPlay className="airCamVideo" />
                    <span className={`airCamBadge ${stateTone}`}>{camBadge}</span>
                </div>
            )}

            <div className={`airStatusText ${stateTone}`} role="status" aria-live="polite">
                {statusLabel}
            </div>

            <div className="airGestureBar" aria-hidden="true">
                <div className={`airGestureTile up ${ui.direction < 0 ? "active" : ""}`}>
                    <Icon kind="thumbUp" size={16} />
                    <span>Up</span>
                </div>
                <div className={`airGestureTile paused ${ui.hasHand && ui.direction === 0 ? "active" : ""}`}>
                    <Icon kind="hand" size={16} />
                    <span>Pause</span>
                </div>
                <div className={`airGestureTile down ${ui.direction > 0 ? "active" : ""}`}>
                    <Icon kind="thumbDown" size={16} />
                    <span>Down</span>
                </div>
            </div>

            <p className="airHintText">Curl fingers &amp; point thumb · Open palm to stop</p>
        </aside>
    );
}

function ProjectModal({ project, onClose }) {
    const Icon = window.Portfolio.Icon;
    const [imgIdx, setImgIdx] = useState(0);
    const touchStartX = useRef(null);

    useEffect(() => {
        setImgIdx(0);
    }, [project]);

    useEffect(() => {
        if (!project) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (project.images && project.images.length > 1) {
                if (e.key === "ArrowLeft") setImgIdx((i) => (i - 1 + project.images.length) % project.images.length);
                if (e.key === "ArrowRight") setImgIdx((i) => (i + 1) % project.images.length);
            }
        };
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [project, onClose]);

    if (!project) return null;

    const onSlideTouchStart = (e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const onSlideTouchEnd = (e) => {
        if (touchStartX.current === null || !project.images || project.images.length <= 1) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 40) {
            if (dx < 0) setImgIdx((i) => (i + 1) % project.images.length);
            else setImgIdx((i) => (i - 1 + project.images.length) % project.images.length);
        }
    };

    return (
        <div className="modalOverlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={project.title}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modalTop">
                    <div>
                        <span className="modalEyebrow">{project.category} · {project.year}</span>
                        <h3>{project.title}</h3>
                    </div>
                    <button type="button" className="iconCircleBtn" onClick={onClose} aria-label="Close modal">
                        <Icon kind="close" size={18} />
                    </button>
                </div>

                <div className="modalBody">
                    <p className="modalDesc">{project.details}</p>

                    {project.presentationImages && (
                        <div className="modalSectionBlock">
                            <div className="modalBlockLabel">Architecture &amp; Presentation Deck</div>
                            <div className="modalDeckStrip">
                                {project.presentationImages.map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt={`${project.title} slide ${i + 1}`}
                                        className="modalDeckSlide"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {project.preview && (
                        <div className="modalSectionBlock">
                            <div className="modalBlockLabel">Interactive Live Preview</div>
                            <div className="modalPreview">
                                <iframe
                                    src={project.preview}
                                    title={`${project.title} Live Preview`}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    )}

                    {project.images && (
                        <div className="modalSectionBlock">
                            <div className="modalBlockLabel">Interface Captures ({imgIdx + 1} / {project.images.length})</div>
                            <div
                                className="modalPreview slideshow"
                                onTouchStart={onSlideTouchStart}
                                onTouchEnd={onSlideTouchEnd}
                            >
                                <img
                                    src={project.images[imgIdx]}
                                    alt={`${project.title} screenshot ${imgIdx + 1}`}
                                    className="slideshowImg"
                                />
                                {project.images.length > 1 && (
                                    <div className="slideshowNav">
                                        <button
                                            type="button"
                                            className="ssBtn"
                                            onClick={() => setImgIdx((imgIdx - 1 + project.images.length) % project.images.length)}
                                            aria-label="Previous image"
                                        >
                                            <Icon kind="chevLeft" size={16} />
                                        </button>
                                        <div className="ssDots">
                                            {project.images.map((_, i) => (
                                                <button
                                                    type="button"
                                                    key={i}
                                                    className={`ssDot ${i === imgIdx ? "active" : ""}`}
                                                    onClick={() => setImgIdx(i)}
                                                    aria-label={`Slide ${i + 1}`}
                                                />
                                            ))}
                                        </div>
                                        <button
                                            type="button"
                                            className="ssBtn"
                                            onClick={() => setImgIdx((imgIdx + 1) % project.images.length)}
                                            aria-label="Next image"
                                        >
                                            <Icon kind="chevRight" size={16} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="modalFooterBar">
                        <div className="tagList">
                            {project.tags.map((t) => (
                                <span key={t} className="tagPill">{t}</span>
                            ))}
                        </div>
                        <div className="projectLinks">
                            {project.links
                                .filter((l) => l.type === "link")
                                .map((l, idx) => (
                                    <a key={idx} className="pillBtn primary sm" href={l.href} target="_blank" rel="noopener noreferrer">
                                        {l.label}
                                        <Icon kind="link" size={13} />
                                    </a>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

window.Portfolio.App = function () {
    const PROFILE = window.Portfolio.PROFILE;
    const PROJECTS = window.Portfolio.PROJECTS;
    const SECTIONS = window.Portfolio.SECTIONS;
    const HERO_FRAMES = window.Portfolio.HERO_FRAMES;
    const HIGHLIGHTS = window.Portfolio.HIGHLIGHTS;
    const GALLERY = window.Portfolio.GALLERY;
    const RESUME_DATA = window.Portfolio.RESUME_DATA;

    const Icon = window.Portfolio.Icon;
    const HeroPhotoDeck = window.Portfolio.HeroPhotoDeck;
    const HighlightsCarousel = window.Portfolio.HighlightsCarousel;
    const Lightbox = window.Portfolio.Lightbox;
    const useRevealOnScroll = window.Portfolio.useRevealOnScroll;
    const useActiveSection = window.Portfolio.useActiveSection;
    const useScrollMetrics = window.Portfolio.useScrollMetrics;

    const progressRef = useRef(null);
    const headerRef = useRef(null);

    const [activeSection] = useActiveSection(SECTIONS);
    useScrollMetrics(progressRef, headerRef, null);

    const [query, setQuery] = useState("");
    const [cat, setCat] = useState("All");
    const [galleryCat, setGalleryCat] = useState("All");
    const [selectedProject, setSelectedProject] = useState(null);
    const [lightboxIdx, setLightboxIdx] = useState(null);
    const [copied, setCopied] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [airScrollActive, setAirScrollActive] = useState(false);
    const [airScrollError, setAirScrollError] = useState(null);

    const projectCategories = useMemo(() => {
        const set = new Set(["All"]);
        PROJECTS.forEach((p) => set.add(p.category));
        return Array.from(set);
    }, [PROJECTS]);

    const filteredProjects = useMemo(() => {
        const q = query.trim().toLowerCase();
        return PROJECTS.filter((p) => {
            const matchesQ =
                !q ||
                p.title.toLowerCase().includes(q) ||
                p.tagline.toLowerCase().includes(q) ||
                p.highlight.toLowerCase().includes(q) ||
                p.tags.some((t) => t.toLowerCase().includes(q));
            const matchesCat = cat === "All" || p.category === cat;
            return matchesQ && matchesCat;
        });
    }, [PROJECTS, query, cat]);

    const galleryCategories = useMemo(() => {
        const set = new Set(["All"]);
        GALLERY.forEach((g) => set.add(g.category));
        return Array.from(set);
    }, [GALLERY]);

    const filteredGallery = useMemo(() => {
        if (galleryCat === "All") return GALLERY;
        return GALLERY.filter((g) => g.category === galleryCat);
    }, [GALLERY, galleryCat]);

    useRevealOnScroll(`${cat}-${query}-${galleryCat}`);

    function scrollTo(id) {
        setMobileNavOpen(false);
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function copyEmail() {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(PROFILE.email).catch(() => {});
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
    }

    return (
        <div className="siteShell">
            <div className="scrollProgressTrack" aria-hidden="true">
                <div ref={progressRef} className="scrollProgressFill" />
            </div>

            {/* Apple / Samsung Edge-to-Edge Translucent Sticky Header */}
            <header ref={headerRef} className="globalNav">
                <div className="container navInner">
                    <a
                        href="#home"
                        className="navBrand"
                        onClick={(e) => {
                            e.preventDefault();
                            if (e.detail > 0) e.currentTarget.blur();
                            scrollTo("home");
                        }}
                    >
                        <span className="navWordmark">Ifrad Hossain</span>
                    </a>

                    <nav className="navLinks" aria-label="Primary navigation">
                        {SECTIONS.map((s) => (
                            <a
                                key={s.id}
                                href={`#${s.id}`}
                                className={`navLink ${activeSection === s.id ? "active" : ""}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    if (e.detail > 0) e.currentTarget.blur();
                                    scrollTo(s.id);
                                }}
                            >
                                {s.label}
                            </a>
                        ))}
                    </nav>

                    <div className="navRight">
                        <button
                            type="button"
                            className={`navAirPill ${airScrollActive ? "active" : ""}`}
                            onClick={() => setAirScrollActive((v) => !v)}
                            aria-pressed={airScrollActive}
                            title="Toggle Air-Scroll thumb-gesture scrolling"
                        >
                            <span className="pulseDot" />
                            <Icon kind="hand" size={13} />
                            <span>Air-Scroll</span>
                        </button>
                        <a
                            className="navCtaPill"
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollTo("contact");
                            }}
                        >
                            Contact
                        </a>
                        <button
                            type="button"
                            className="mobileMenuBtn"
                            onClick={() => setMobileNavOpen((v) => !v)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={mobileNavOpen}
                        >
                            <Icon kind={mobileNavOpen ? "close" : "menu"} size={18} />
                        </button>
                    </div>
                </div>

                {mobileNavOpen && (
                    <div className="mobileSheet">
                        <div className="container">
                            <div className="mobileSheetLinks">
                                {SECTIONS.map((s) => (
                                    <a
                                        key={s.id}
                                        href={`#${s.id}`}
                                        className={`mobileSheetLink ${activeSection === s.id ? "active" : ""}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollTo(s.id);
                                        }}
                                    >
                                        <span>{s.label}</span>
                                        <Icon kind="chevRight" size={16} />
                                    </a>
                                ))}
                            </div>
                            <div className="mobileSheetActions">
                                <button
                                    type="button"
                                    className={`pillBtn outline ${airScrollActive ? "airOn" : ""}`}
                                    onClick={() => {
                                        setAirScrollActive((v) => !v);
                                        setMobileNavOpen(false);
                                    }}
                                >
                                    <Icon kind="hand" size={15} />
                                    {airScrollActive ? "Stop Air-Scroll" : "Try Air-Scroll"}
                                </button>
                                <a
                                    className="pillBtn primary"
                                    href="#contact"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollTo("contact");
                                    }}
                                >
                                    Contact Me
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <main>
                {/* Apple / Samsung Centered Keynote Hero */}
                <section id="home" className="heroBand">
                    <div className="container">
                        <div className="heroHeader">
                            <div className="heroStatus heroAnim" style={{ "--anim-delay": "20ms" }}>
                                <span className="pulseDot emerald" />
                                <span>{PROFILE.availability}</span>
                            </div>

                            <p className="heroKicker heroAnim" style={{ "--anim-delay": "70ms" }}>
                                {PROFILE.kicker}
                            </p>

                            <h1 className="heroTitle heroAnim" style={{ "--anim-delay": "120ms" }}>
                                {PROFILE.headline}
                            </h1>

                            <p className="heroLead heroAnim" style={{ "--anim-delay": "180ms" }}>
                                {PROFILE.subheadline}
                            </p>

                            <div className="heroBtnRow heroAnim" style={{ "--anim-delay": "240ms" }}>
                                <button type="button" className="pillBtn primary" onClick={() => scrollTo("projects")}>
                                    Explore Work
                                </button>
                                <a className="pillBtn outline" href={PROFILE.resumePdf} download="Ifrad_Istiaque_Hossain_Resume.pdf">
                                    <Icon kind="download" size={15} />
                                    Download Resume
                                </a>
                            </div>

                            <div className="heroQuickLinks heroAnim" style={{ "--anim-delay": "290ms" }}>
                                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="appleTextLink">
                                    GitHub <Icon kind="chevRight" size={14} />
                                </a>
                                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="appleTextLink">
                                    LinkedIn <Icon kind="chevRight" size={14} />
                                </a>
                                <a href={PROFILE.handshake} target="_blank" rel="noopener noreferrer" className="appleTextLink">
                                    Handshake AI <Icon kind="chevRight" size={14} />
                                </a>
                            </div>
                        </div>

                        <div className="heroAnim" style={{ "--anim-delay": "330ms" }}>
                            <HeroPhotoDeck frames={HERO_FRAMES} onOpenGallery={() => scrollTo("gallery")} />
                        </div>
                    </div>
                </section>

                {/* Apple-Style "Get the highlights." Horizontal Snap Showcase */}
                <section id="highlights" className="bandDarkElevated">
                    <div className="container">
                        <div className="bandHeader reveal">
                            <h2 className="bandTitle">Get the highlights.</h2>
                            <button type="button" className="appleTextLink lg" onClick={() => scrollTo("resume")}>
                                View full specs <Icon kind="chevRight" size={16} />
                            </button>
                        </div>
                    </div>
                    <HighlightsCarousel items={HIGHLIGHTS} />
                </section>

                {/* Built to Ship — Apple/Samsung Bento Product Showcase */}
                <section id="projects" className="bandDark">
                    <div className="container">
                        <div className="bandHeader reveal">
                            <div>
                                <p className="bandKicker">Selected Engineering</p>
                                <h2 className="bandTitle">Built to ship.</h2>
                            </div>
                            <div className="searchFieldWrap">
                                <input
                                    id="project-search"
                                    name="projectSearch"
                                    type="search"
                                    className="appleSearch"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search projects or stack"
                                    aria-label="Search projects or stack"
                                />
                            </div>
                        </div>

                        <div className="segmentedBar reveal" role="tablist" aria-label="Project categories">
                            {projectCategories.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    role="tab"
                                    aria-selected={cat === c}
                                    className={`segBtn ${cat === c ? "active" : ""}`}
                                    onClick={() => setCat(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>

                        <div className="bentoProjects">
                            {(() => {
                                const wideFlags = filteredProjects.map((p) => Boolean(p.featured && cat === "All" && !query));
                                let singleCount = 0;
                                wideFlags.forEach((isWide, i) => {
                                    if (!isWide) {
                                        if (i === filteredProjects.length - 1 && singleCount % 2 === 0) {
                                            wideFlags[i] = true;
                                        } else {
                                            singleCount += 1;
                                        }
                                    }
                                });
                                return filteredProjects.map((p, idx) => (
                                    <article
                                        key={p.title}
                                        className={`bentoTile reveal ${wideFlags[idx] ? "spanFull" : ""}`}
                                        style={{ "--delay": `${idx * 45}ms` }}
                                    >
                                        <div className="bentoCopy">
                                            <span className="bentoCat">{p.category} · {p.year}</span>
                                            <h3>{p.title}</h3>
                                            <p className="bentoTagline">{p.tagline}</p>
                                            <p className="bentoDesc">{p.highlight}</p>

                                            <div className="tagList">
                                                {p.tags.map((t) => (
                                                    <span key={t} className="tagPill">{t}</span>
                                                ))}
                                            </div>

                                            <div className="bentoActions">
                                                {p.links.map((l, lIdx) =>
                                                    l.type === "link" ? (
                                                        <a
                                                            key={lIdx}
                                                            href={l.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className={lIdx === 0 ? "pillBtn primary sm" : "appleTextLink"}
                                                        >
                                                            {l.label}
                                                            {lIdx > 0 && <Icon kind="chevRight" size={14} />}
                                                        </a>
                                                    ) : (
                                                        <button
                                                            key={lIdx}
                                                            type="button"
                                                            className="appleTextLink"
                                                            onClick={() => setSelectedProject(p)}
                                                        >
                                                            {l.label} <Icon kind="chevRight" size={14} />
                                                        </button>
                                                    )
                                                )}
                                                {p.hasAirScrollDemo && (
                                                    <button
                                                        type="button"
                                                        className={`pillBtn outline sm ${airScrollActive ? "airOn" : ""}`}
                                                        onClick={() => setAirScrollActive((v) => !v)}
                                                    >
                                                        <Icon kind="hand" size={13} />
                                                        {airScrollActive ? "Stop Air-Scroll" : "Try Live"}
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        <div
                                            className={`bentoMedia ${p.coverFit === "contain" ? "fitContain" : ""}`}
                                            onClick={() => setSelectedProject(p)}
                                            role="button"
                                            tabIndex={0}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" || e.key === " ") {
                                                    e.preventDefault();
                                                    setSelectedProject(p);
                                                }
                                            }}
                                        >
                                            <img src={p.cover} alt={p.title} loading="lazy" decoding="async" />
                                        </div>
                                    </article>
                                ));
                            })()}
                        </div>

                        {filteredProjects.length === 0 && (
                            <div className="emptyState">
                                <p>No projects match "{query}".</p>
                                <button type="button" className="pillBtn outline sm" onClick={() => { setQuery(""); setCat("All"); }}>
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* Apple / Samsung Alternating Light Editorial Spec Band (#F5F5F7) */}
                <section id="resume" className="bandLight">
                    <div className="container">
                        <div className="bandHeader reveal">
                            <div>
                                <p className="bandKicker light">Experience &amp; Tech Specs</p>
                                <h2 className="bandTitle light">Designed for real-world impact.</h2>
                            </div>
                            <a className="pillBtn darkSolid" href={PROFILE.resumePdf} download="Ifrad_Istiaque_Hossain_Resume.pdf">
                                <Icon kind="download" size={15} />
                                Download Resume PDF
                            </a>
                        </div>

                        <p className="lightLead reveal">{RESUME_DATA.summary}</p>

                        {/* Crisp Architectural Toronto Photo Duo on Light Surface */}
                        <div className="lightPhotoDuo reveal">
                            <figure className="lightPhotoCard wide">
                                <img src="assets/img/gallery/toronto-dusk-towers.jpg" alt="Downtown Toronto Glass Towers at Dusk" loading="lazy" decoding="async" />
                                <figcaption>
                                    <strong>Toronto, Ontario</strong>
                                    <span>South Core · Full-Stack &amp; AI Engineering</span>
                                </figcaption>
                            </figure>
                            <figure className="lightPhotoCard">
                                <img src="assets/img/gallery/todmorden-mills.jpg" alt="Todmorden Mills Heritage Brick Spire" loading="lazy" decoding="async" />
                                <figcaption>
                                    <strong>Built to Last</strong>
                                    <span>Clean Architecture · Agile Delivery</span>
                                </figcaption>
                            </figure>
                        </div>

                        {/* Experience Cards (Clean Apple White Cards on #F5F5F7) */}
                        <div className="expGrid">
                            {RESUME_DATA.experience.map((exp, idx) => (
                                <article key={`${exp.company}-${exp.role}`} className="lightCard reveal" style={{ "--delay": `${idx * 50}ms` }}>
                                    <div className="lightCardTop">
                                        <span className="lightPeriod">{exp.period}</span>
                                        <span className="lightLoc">{exp.location}</span>
                                    </div>
                                    <h3>{exp.role}</h3>
                                    <div className="lightOrg">
                                        {exp.href ? (
                                            <a href={exp.href} target="_blank" rel="noopener noreferrer" className="appleTextLink lightMode">
                                                {exp.company} <Icon kind="chevRight" size={13} />
                                            </a>
                                        ) : (
                                            <span>{exp.company}</span>
                                        )}
                                    </div>
                                    <ul className="lightBullets">
                                        {exp.details.map((d, i) => (
                                            <li key={i}>{d}</li>
                                        ))}
                                    </ul>
                                </article>
                            ))}
                        </div>

                        {/* Tech Specs Matrix (Apple Specs Sheet Layout) */}
                        <div className="specsSheet reveal">
                            <h3 className="specsHeading">Technical Specifications</h3>
                            <div className="specsRows">
                                {Object.entries(RESUME_DATA.skills).map(([group, list]) => (
                                    <div key={group} className="specRow">
                                        <div className="specLabel">{group}</div>
                                        <div className="specValues">
                                            {list.map((skill) => (
                                                <span key={skill} className="lightSpecChip">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pure OLED #000000 "Shot by Ifrad" 20-Photo Flagship Gallery */}
                <section id="gallery" className="bandDark galleryBand">
                    <div className="container">
                        <div className="bandHeader reveal">
                            <div>
                                <p className="bandKicker">Shot by Ifrad · 20 Frames</p>
                                <h2 className="bandTitle">Every frame tells a story.</h2>
                            </div>
                            <p className="bandSub">
                                Bioluminescence, Toronto architecture, night skies, and quiet autumn light. Tap any photograph to view full-screen.
                            </p>
                        </div>

                        <div className="segmentedBar reveal" role="tablist" aria-label="Photography categories">
                            {galleryCategories.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    role="tab"
                                    aria-selected={galleryCat === c}
                                    className={`segBtn ${galleryCat === c ? "active" : ""}`}
                                    onClick={() => setGalleryCat(c)}
                                >
                                    {c}{c === "All" ? ` · ${GALLERY.length}` : ""}
                                </button>
                            ))}
                        </div>

                        <div className={`photoGrid20 ${galleryCat !== "All" ? "filteredMode" : ""}`}>
                            {filteredGallery.map((photo, idx) => (
                                <figure
                                    key={photo.id}
                                    className="photoTile reveal"
                                    style={{ "--delay": `${(idx % 6) * 40}ms` }}
                                    onClick={() => setLightboxIdx(idx)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            setLightboxIdx(idx);
                                        }
                                    }}
                                >
                                    <img src={photo.src} alt={photo.title} loading="lazy" decoding="async" />
                                    <div className="photoTileScrim" />
                                    <figcaption className="photoTileInfo">
                                        <div className="photoTileTop">
                                            <span className="photoIdx">{photo.id}</span>
                                            <span className="photoCat">{photo.category}</span>
                                        </div>
                                        <div className="photoTileBottom">
                                            <h4>{photo.title}</h4>
                                            <span>{photo.location}</span>
                                        </div>
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Education & Verified Industry Certifications */}
                <section id="education" className="bandDarkElevated">
                    <div className="container">
                        <div className="bandHeader reveal">
                            <div>
                                <p className="bandKicker">Education &amp; Credentials</p>
                                <h2 className="bandTitle">Verified foundations.</h2>
                            </div>
                        </div>

                        <div className="credGrid">
                            {RESUME_DATA.education.map((edu, idx) => (
                                <div key={idx} className="titaniumCard reveal">
                                    <div className="credTop">
                                        <span className="credBadge">
                                            <Icon kind="grad" size={14} /> Diploma
                                        </span>
                                        <span className="monoIndex">{edu.period}</span>
                                    </div>
                                    <h3>{edu.degree}</h3>
                                    <p className="credSchool">{edu.school} · {edu.location}</p>
                                    <span className="honorsPill">{edu.honors}</span>
                                    <p className="credBody">{edu.details}</p>
                                </div>
                            ))}

                            <div className="titaniumCard reveal" style={{ "--delay": "60ms" }}>
                                <div className="credTop">
                                    <span className="credBadge">Academic Records</span>
                                    <span className="monoIndex">GBP · TORONTO</span>
                                </div>
                                <h3>Transcripts &amp; Dean's List</h3>
                                <p className="credBody" style={{ marginBottom: 18 }}>
                                    Verified George Brown Polytechnic academic transcript and Dean's Honour List letters.
                                </p>
                                <div className="docList">
                                    <a href="assets/Documentations/Transcript.pdf" target="_blank" rel="noopener noreferrer" className="docRow">
                                        <span>Official Academic Transcript</span>
                                        <Icon kind="chevRight" size={15} />
                                    </a>
                                    <a href="assets/Documentations/deanslist/firstsemdeanslist.jpg" target="_blank" rel="noopener noreferrer" className="docRow">
                                        <span>Dean's List Letter — Semester 1</span>
                                        <Icon kind="chevRight" size={15} />
                                    </a>
                                    <a href="assets/Documentations/deanslist/secondsemdeanslist.jpg" target="_blank" rel="noopener noreferrer" className="docRow">
                                        <span>Dean's List Letter — Semester 2</span>
                                        <Icon kind="chevRight" size={15} />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="certsSection">
                            <p className="bandKicker reveal">5 Verified Industry Certifications</p>
                            <div className="certGrid">
                                {RESUME_DATA.certifications.map((c, idx) => (
                                    <a
                                        key={c.name}
                                        href={c.verifyUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="certCard reveal"
                                        style={{ "--delay": `${idx * 45}ms` }}
                                    >
                                        {c.image ? (
                                            <img src={c.image} alt={c.name} className="certImg" loading="lazy" decoding="async" />
                                        ) : (
                                            <div className="certAwsCard">
                                                <span className="certCode">{c.code}</span>
                                                <div className="certAwsTitle">{c.name}</div>
                                                <div className="certAwsSub">{c.issuer} · {c.date}</div>
                                            </div>
                                        )}
                                        <div className="certOverlay">
                                            <div className="certOverlayInner">
                                                <span className="certIssuerTag">{c.issuer} · {c.date}</span>
                                                <h4>{c.name}</h4>
                                                <span className="certVerifyPill">
                                                    Verify <Icon kind="link" size={12} />
                                                </span>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Pure OLED Keynote Finale & Contact */}
                <section id="contact" className="bandDark contactBand">
                    <div className="container">
                        <div className="contactStage reveal">
                            <img src="assets/img/gallery/oak-acorns-noir.jpg" alt="" className="contactBgImg" loading="lazy" decoding="async" />
                            <div className="contactScrim" />
                            <div className="contactContent">
                                <p className="bandKicker centered">Ready when you are</p>
                                <h2 className="contactTitle">Let's build what's next.</h2>
                                <p className="contactLead">
                                    Open to full-time software engineering, AI engineering, and freelance roles in Toronto and remote across Canada.
                                </p>
                                <div className="contactBtns">
                                    <a className="pillBtn primary" href={`mailto:${PROFILE.email}`}>
                                        <Icon kind="mail" size={16} />
                                        {PROFILE.email}
                                    </a>
                                    <button type="button" className="pillBtn outline" onClick={copyEmail}>
                                        <Icon kind={copied ? "check" : "copy"} size={15} />
                                        {copied ? "Copied" : "Copy Email"}
                                    </button>
                                </div>
                                <div className="contactSocials">
                                    <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="appleTextLink">
                                        GitHub <Icon kind="chevRight" size={14} />
                                    </a>
                                    <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="appleTextLink">
                                        LinkedIn <Icon kind="chevRight" size={14} />
                                    </a>
                                    <a href={PROFILE.handshake} target="_blank" rel="noopener noreferrer" className="appleTextLink">
                                        Handshake AI <Icon kind="chevRight" size={14} />
                                    </a>
                                    <a href={PROFILE.resumePdf} download="Ifrad_Istiaque_Hossain_Resume.pdf" className="appleTextLink">
                                        Resume PDF <Icon kind="chevRight" size={14} />
                                    </a>
                                </div>
                            </div>
                        </div>

                        <footer className="appleFooter">
                            <span>Copyright © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</span>
                            <div className="appleFooterRight">
                                <span>{PROFILE.location}</span>
                                <span className="sep">·</span>
                                <button type="button" className="footerTopBtn" onClick={() => scrollTo("home")}>
                                    Back to Top ↑
                                </button>
                            </div>
                        </footer>
                    </div>
                </section>
            </main>

            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

            <Lightbox
                items={filteredGallery}
                index={lightboxIdx}
                onClose={() => setLightboxIdx(null)}
                onNavigate={(next) => setLightboxIdx(next)}
            />

            {airScrollError && (
                <div className="toastError" role="alert">
                    <span>{airScrollError}</span>
                    <button type="button" onClick={() => setAirScrollError(null)} aria-label="Dismiss error">
                        <Icon kind="close" size={14} />
                    </button>
                </div>
            )}

            <AirScroll
                active={airScrollActive}
                onStop={() => setAirScrollActive(false)}
                onError={(msg) => {
                    setAirScrollError(msg);
                    setAirScrollActive(false);
                }}
            />
        </div>
    );
};
