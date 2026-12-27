import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "01 自我介绍", href: "#cover-demo" },
  { label: "02 作品展示", href: "#works" },
  { label: "03 总结", href: "#summary" },
];

export default function Navbar() {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const intro = document.getElementById("cover-demo");
      const introTop = intro ? intro.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
      setVisible(introTop <= 2);

      let index = 0;
      [
        ["cover-demo", 0],
        ["works", 1],
        ["summary", 2],
      ].forEach(([id, nextIndex]) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.5) index = nextIndex;
      });
      setActiveIndex(index);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {visible && (
        <header className="gooey-site-header">
          <div className="gooey-header-shell">
            <nav className="site-header-nav" aria-label="作品集导航">
              <ul className="site-header-nav__list">
                {NAV_ITEMS.map((item, index) => (
                  <li className="site-header-nav__item" key={item.href}>
                    <a
                      className={`site-header-nav__link${activeIndex === index ? " is-active" : ""}`}
                      href={item.href}
                      aria-current={activeIndex === index ? "page" : undefined}
                      onClick={() => setActiveIndex(index)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <button
              type="button"
              className={`nav-cta nav-music gooey-music ${playing ? "is-playing" : ""}`}
              onClick={toggleMusic}
              aria-label={playing ? "暂停音乐" : "播放音乐"}
              title="Every Summertime — NIKI"
            >
              <span className="nav-music__icon" aria-hidden="true">
                {playing ? (
                  <span className="nav-music__bars">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                ) : (
                  <svg className="nav-music__play" viewBox="0 0 24 24" focusable="false">
                    <path d="M8.2 5.35a1 1 0 0 1 1.53-.85l10.05 6.65a1 1 0 0 1 0 1.7L9.73 19.5a1 1 0 0 1-1.53-.85V5.35Z" />
                  </svg>
                )}
              </span>
            </button>
          </div>
        </header>
      )}
      <audio
        ref={audioRef}
        src="/music/every-summertime.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </>
  );
}
