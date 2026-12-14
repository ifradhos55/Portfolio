function init() {
    const P = window.Portfolio;
    if (
        P &&
        P.App &&
        P.PROFILE &&
        P.PROJECTS &&
        P.SECTIONS &&
        P.HIGHLIGHTS &&
        P.RESUME_DATA &&
        P.GALLERY &&
        P.Icon &&
        P.HeroPhotoDeck &&
        P.HighlightsCarousel &&
        P.Lightbox &&
        P.useActiveSection &&
        P.useRevealOnScroll &&
        P.useScrollMetrics &&
        P.useSpotlight &&
        P.HandTracker
    ) {
        const App = P.App;
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(<App />);
    } else {
        setTimeout(init, 50);
    }
}
init();
