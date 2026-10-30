import { useEffect, useRef, useState } from 'react';
import monogram from '../assets/monogram.svg';
import background from '../assets/hero-background.jpg';
import identityStudy from '../assets/identity-study.webp';

const navigation = [
  { key: 'programme', label: 'The programme' },
  { key: 'experience', label: 'Experiences' },
  { key: 'approach', label: 'Our approach' },
];

const interfaceLabels = {
  en: { programme: 'The programme', experience: 'Experiences', approach: 'Our approach', enquire: 'Enquire', menu: 'Menu', language: 'Select language' },
  zh: { programme: '课程介绍', experience: '课程体验', approach: '项目理念', enquire: '联系我们', menu: '菜单', language: '选择语言' },
};

function InterfaceIcon({ name }) {
  const paths = {
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18" /></>,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M5 19 19 5" />,
    chevron: <path d="m9 5 7 7-7 7" />,
    check: <path d="m5 12 4 4L19 6" />,
  };
  return <svg className="interface-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

function Brand({ className = 'brand', onClick }) {
  return (
    <a className={className} href="#hero" aria-label="Thailand Privé home" onClick={onClick}>
      <img src={monogram} width="58" height="60" alt="" />
      <span>Thailand Privé</span>
    </a>
  );
}

const panelContent = {
  programme: {
    title: 'Lorem ipsum',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  experience: {
    title: 'Dolor sit amet',
    text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  approach: {
    title: 'Consectetur adipiscing',
    text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  enquire: {
    title: 'Lorem ipsum dolor',
    text: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  },
  menu: { title: 'Thailand Privé', text: '' },
};

function Navigation({ onOpen, className, mobile = false, language = 'en' }) {
  const items = mobile
    ? [...navigation, { key: 'enquire', label: 'Enquire' }]
    : navigation;

  return (
    <nav className={className} aria-label={mobile ? 'Mobile navigation' : 'Main navigation'}>
      {items.map(({ key, label }) => (
        <button key={key} className="text-button" data-panel={key} onClick={() => onOpen(key)}>
          <span lang={language === 'zh' ? 'zh-Hans' : 'en'}>{interfaceLabels[language][key] ?? label}</span>
          {mobile && <InterfaceIcon name="chevron" />}
        </button>
      ))}
    </nav>
  );
}

function Header({ onOpen, headerRef, activePanel, language }) {
  return (
    <header ref={headerRef} className="masthead">
      <button className="language-toggle utility-button text-button" aria-label="Choose language" aria-haspopup="dialog" aria-controls="content-panel" aria-expanded={activePanel === 'language'} onClick={() => onOpen('language')}>
        <InterfaceIcon name="globe" />
        <span className="utility-caption">{language === 'en' ? 'EN' : '中文'}</span>
      </button>
      <Brand />
      <button className="enquire text-button" data-panel="enquire" onClick={() => onOpen('enquire')}>
        {interfaceLabels[language].enquire}
        <span className="circle-arrow" aria-hidden="true">
          <svg viewBox="0 0 32 32"><path d="M8 16h16m-7-7 7 7-7 7" /></svg>
        </span>
      </button>
      <button className="menu-toggle utility-button text-button" aria-label="Open menu" aria-haspopup="dialog" aria-controls="content-panel" aria-expanded={activePanel === 'menu'} data-panel="menu" onClick={() => onOpen('menu')}>
        <InterfaceIcon name="menu" />
      </button>
      <Navigation className="navigation" onOpen={onOpen} language={language} />
    </header>
  );
}

function MotionControl({ paused, onToggle }) {
  return (
    <button
      className="motion-toggle text-button"
      aria-label={paused ? 'Resume background motion' : 'Pause background motion'}
      aria-pressed={paused}
      onClick={onToggle}
    >
      <svg className="pause-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg>
      <svg className="play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6Z" /></svg>
    </button>
  );
}

function ContentPanel({ activePanel, onOpen, onClose, language, onLanguageChange }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const menu = activePanel === 'menu';
  const languagePicker = activePanel === 'language';
  const navigationPanel = menu || languagePicker;
  const content = panelContent[activePanel] ?? panelContent.programme;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activePanel) {
      if (!dialog.open) dialog.showModal();
      closeRef.current.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activePanel]);

  function handleBackdropClick(event) {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id="content-panel"
      lang={navigationPanel && language === 'zh' ? 'zh-Hans' : 'en'}
      className={`panel${menu ? ' menu-open' : ''}${navigationPanel ? ' navigation-open' : ''}`}
      aria-labelledby="panel-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {navigationPanel && <div className="menu-masthead">
        <button className="menu-language utility-button text-button" aria-label="Choose language" onClick={() => onOpen(languagePicker ? 'menu' : 'language')}>
          <InterfaceIcon name="globe" />
        </button>
        <Brand className="menu-brand" onClick={onClose} />
      </div>}
      <button ref={closeRef} className="panel-close utility-button text-button" aria-label="Close" onClick={onClose}>
        <InterfaceIcon name="close" />
      </button>
      {!navigationPanel && <img className="panel-logo" src={monogram} alt="" width="45" height="47" />}
      <h2 id="panel-title" className={navigationPanel ? 'visually-hidden' : undefined}>
        {navigationPanel ? interfaceLabels[language][languagePicker ? 'language' : 'menu'] : content.title}
      </h2>
      {!navigationPanel && <p className="panel-copy">{content.text}</p>}
      {menu && <div className="menu-body">
        <Navigation className="panel-menu" mobile onOpen={onOpen} language={language} />
        <div className="menu-utilities">
          <button className="text-button" onClick={() => onOpen('language')}>
            <InterfaceIcon name="globe" /><span>{language === 'en' ? 'English' : '中文'}</span><InterfaceIcon name="chevron" />
          </button>
        </div>
      </div>}
      {languagePicker && <div className="language-options" role="group" aria-label="Select language">
        {[
          { code: 'en', label: 'English', lang: 'en' },
          { code: 'zh', label: '中文', lang: 'zh-Hans' },
        ].map(option => <button key={option.code} className="text-button" aria-pressed={language === option.code} lang={option.lang} onClick={() => { onLanguageChange(option.code); onClose(); }}>
          <span>{option.label}</span>{language === option.code && <InterfaceIcon name="check" />}
        </button>)}
      </div>}
    </dialog>
  );
}

function ScrollSections({ onOpen }) {
  return (
    <>
      <section className="introduction" id="introduction" aria-labelledby="introduction-title">
        <div className="introduction-title">
          <h2 id="introduction-title">Lorem ipsum<br />dolor sit amet.</h2>
        </div>
        <div className="introduction-copy">
          <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          <button className="editorial-link text-button" onClick={() => onOpen('programme')}>Lorem ipsum dolor</button>
        </div>
      </section>

      <section className="image-panels" aria-label="Lorem ipsum">
        <article className="image-panel place-panel" aria-labelledby="place-title">
          <div className="panel-photo" aria-hidden="true">
            <img data-scroll-image src={background} alt="" loading="lazy" width="1672" height="941" />
          </div>
          <div className="image-panel-copy">
            <h2 id="place-title">Lorem ipsum<br />dolor sit amet.</h2>
            <button className="editorial-link text-button" onClick={() => onOpen('experience')}>Consectetur adipiscing</button>
          </div>
        </article>
        <article className="image-panel folio-panel" aria-labelledby="folio-title">
          <div className="panel-photo" aria-hidden="true">
            <div className="folio-crop" data-scroll-image style={{ backgroundImage: `url(${identityStudy})` }} />
          </div>
          <div className="image-panel-copy">
            <h2 id="folio-title">Sed do eiusmod<br />tempor incididunt.</h2>
            <button className="editorial-link text-button" onClick={() => onOpen('approach')}>Ut labore et dolore</button>
          </div>
        </article>
      </section>

      <div className="closing-surface">
      <section className="closing-section" aria-labelledby="closing-title">
        <img src={monogram} width="60" height="62" alt="" />
        <h2 id="closing-title">Lorem ipsum dolor.<br />Consectetur adipiscing elit.</h2>
        <button className="editorial-link text-button" onClick={() => onOpen('enquire')}>Lorem ipsum</button>
      </section>
      <footer className="page-footer">
        <a href="#hero">Thailand Privé</a>
        <button className="text-button back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </footer>
      </div>
    </>
  );
}

export default function App() {
  const heroRef = useRef(null);
  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const [activePanel, setActivePanel] = useState(null);
  const [language, setLanguage] = useState('en');
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPaused(query.matches);
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!activePanel) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [activePanel]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const images = [...pageRef.current.querySelectorAll('[data-scroll-image]')];
    let frame = 0;

    function update() {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const heroHeight = heroRef.current.offsetHeight;
      const moving = !paused && !query.matches;
      const imageOffsets = images.map(image => {
        const bounds = image.parentElement.getBoundingClientRect();
        return Math.max(-38, Math.min(38, (window.innerHeight / 2 - bounds.top - bounds.height / 2) * .12));
      });

      headerRef.current.classList.toggle('is-scrolled', y > 60);
      heroRef.current.style.setProperty('--scroll-shift', moving ? `${Math.min(y, heroHeight) * .2}px` : '0px');
      images.forEach((image, index) => image.style.setProperty('--section-shift', moving ? `${imageOffsets[index]}px` : '0px'));
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [paused]);

  function handlePointerMove(event) {
    if (paused || event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero = heroRef.current;
    const bounds = hero.getBoundingClientRect();
    hero.style.setProperty('--pointer-x', `${((event.clientX - bounds.left) / bounds.width - .5) * -10}px`);
    hero.style.setProperty('--pointer-y', `${((event.clientY - bounds.top) / bounds.height - .5) * -6}px`);
  }

  function resetPointer() {
    heroRef.current.style.setProperty('--pointer-x', '0px');
    heroRef.current.style.setProperty('--pointer-y', '0px');
  }

  return (
    <div ref={pageRef} className={`page${paused ? ' motion-paused' : ''}`}>
      <Header headerRef={headerRef} onOpen={setActivePanel} activePanel={activePanel} language={language} />
      <main>
      <section ref={heroRef} className={`hero${paused ? ' paused' : ''}`} id="hero" aria-labelledby="hero-title" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
        <div className="scene" aria-hidden="true">
          <img className="scene-image" src={background} alt="" fetchPriority="high" width="1672" height="941" />
        </div>
        <div className="veil" aria-hidden="true" />
        <section className="hero-copy" aria-labelledby="hero-title">
          <h1 id="hero-title">Lorem ipsum dolor sit amet.</h1>
          <p>Consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
          <button className="discover text-button" data-panel="programme" onClick={() => setActivePanel('programme')}>Lorem ipsum dolor</button>
        </section>
        <div className="hero-bottom">
          <span className="bottom-mark" aria-hidden="true">TP</span>
          <MotionControl paused={paused} onToggle={() => setPaused(value => !value)} />
        </div>
      </section>
      <ScrollSections onOpen={setActivePanel} />
      </main>
      <ContentPanel activePanel={activePanel} onOpen={setActivePanel} onClose={() => setActivePanel(null)} language={language} onLanguageChange={setLanguage} />
    </div>
  );
}
