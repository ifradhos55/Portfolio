const { useEffect, useState, useCallback, useRef } = React;

window.Portfolio = window.Portfolio || {};

window.Portfolio.useRevealOnScroll = function (trigger) {
    useEffect(() => {
        const els = Array.from(document.querySelectorAll(".reveal"));
        if (!els.length) return;

        const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced || !("IntersectionObserver" in window)) {
            els.forEach((el) => el.classList.add("on"));
            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                for (let i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        entries[i].target.classList.add("on");
                        io.unobserve(entries[i].target);
                    }
                }
            },
            { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
        );

        for (let i = 0; i < els.length; i++) {
            if (!els[i].classList.contains("on")) {
                io.observe(els[i]);
            }
        }

        const raf = requestAnimationFrame(() => {
            const vh = window.innerHeight || 900;
            for (let i = 0; i < els.length; i++) {
                const rect = els[i].getBoundingClientRect();
                if (rect.top < vh * 1.05 && rect.bottom > 0) {
                    els[i].classList.add("on");
                    io.unobserve(els[i]);
                }
            }
        });

        return () => {
            cancelAnimationFrame(raf);
            io.disconnect();
        };
    }, [trigger]);
};

window.Portfolio.useActiveSection = function (sectionList) {
    const ids = sectionList.map((s) => (typeof s === "string" ? s : s.id));
    const [active, setActive] = useState(ids[0] || "home");
    const activeRef = useRef(ids[0] || "home");

    useEffect(() => {
        let ticking = false;
        const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);

        const update = () => {
            ticking = false;
            const offset = window.scrollY + Math.min(240, window.innerHeight * 0.32);
            let current = ids[0] || "home";
            for (let i = 0; i < elements.length; i++) {
                if (elements[i].offsetTop <= offset) {
                    current = elements[i].id;
                }
            }
            if (current !== activeRef.current) {
                activeRef.current = current;
                setActive(current);
            }
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [ids.join(",")]);

    return [active, setActive];
};

// Imperative DOM-only scroll effects: ZERO React re-renders while scrolling!
window.Portfolio.useScrollMetrics = function (progressRef, headerRef, heroBgRef) {
    useEffect(() => {
        let ticking = false;
        let isScrolled = false;
        const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

        const update = () => {
            ticking = false;
            const y = window.scrollY || 0;
            const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const progress = Math.min(1, Math.max(0, y / docHeight));

            if (progressRef?.current) {
                progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
            }

            const nextScrolled = y > 36;
            if (headerRef?.current && nextScrolled !== isScrolled) {
                isScrolled = nextScrolled;
                headerRef.current.classList.toggle("scrolled", nextScrolled);
            }

            // Lightweight single-element parallax ONLY on desktop while hero is visible
            if (heroBgRef?.current && canHover && !prefersReduced && y < window.innerHeight + 120) {
                const shift = Math.min(96, y * 0.16);
                heroBgRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
            }
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [progressRef, headerRef, heroBgRef]);
};

// Pointer spotlight only runs on fine-pointer desktop devices (zero work on phones/tablets)
window.Portfolio.useSpotlight = function () {
    const canHoverRef = useRef(null);
    return useCallback((e) => {
        if (canHoverRef.current === null) {
            canHoverRef.current = Boolean(
                window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches
            );
        }
        if (!canHoverRef.current) return;
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(0)}px`);
        el.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(0)}px`);
    }, []);
};
