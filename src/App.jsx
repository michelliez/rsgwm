// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ArrowRight, ArrowUp } from 'lucide-react';
import Home from './pages/Home';
import Overview from './pages/Overview';
import Services from './pages/Services';
import AssetManagement from './pages/AssetManagement';
import Team from './pages/Team';
import Office from './pages/Office';
import Contact from './pages/Contact';
import MarketInsights from './pages/MarketInsights';
import { translations } from './translations';
import { useSmoothScroll } from './useSmoothScroll';
import wechatQR from './assets/wechat-qr.jpeg';

function Logo({ light }) {
  return (
    <Link to="/" className="flex flex-col">
      <span className="text-[1.4rem] font-medium leading-tight">RockyStream</span>
      <span className={`text-[0.7rem] ${light ? 'text-white/85' : 'text-muted'}`}>Global Wealth Management & Advisors</span>
    </Link>
  );
}

function Navigation({ language, setLanguage }) {
  // Remember where the menu was opened, so any page change closes it.
  const [menuPath, setMenuPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const location = useLocation();
  const menuOpen = menuPath === location.pathname;

  const t = translations[language];

  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (Math.abs(y - lastY) < 6) return;
      setHidden(y > lastY && y > 300);
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en');
  };

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/overview', label: t.nav.overview },
    { path: '/services', label: t.nav.services },
    { path: '/asset-management', label: t.nav.asset },
    { path: '/team', label: t.nav.team },
    { path: '/office', label: t.nav.office },
    { path: '/market-insights', label: t.nav.market }
  ];

  return (
    <nav className={`sticky top-0 z-50 bg-white text-ink transition-transform duration-500 focus-within:translate-y-0 xl:fixed xl:inset-x-0 xl:bg-transparent ${hidden && !menuOpen ? '-translate-y-[130%]' : ''}`}>
      {/* Desktop: floats over the hero photo, turns white once scrolled */}
      <div className={`mx-5 hidden items-center justify-between rounded-b-3xl px-10 transition-colors duration-300 xl:flex ${scrolled ? 'bg-white py-3 shadow-[0_8px_30px_rgba(35,35,24,0.10)]' : 'pb-4 pt-9 text-white'}`}>
        <Logo light={!scrolled} />
        <div className="flex items-center rounded-full bg-pine/95 p-1.5 text-white">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              aria-current={location.pathname === item.path ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${location.pathname === item.path ? 'bg-white text-ink' : 'hover:bg-white/15'}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${scrolled ? 'hover:bg-sand' : 'hover:bg-white/15'}`}
          >
            <Globe className="h-4 w-4" />
            {language === 'en' ? '中文' : 'EN'}
          </button>
          <Link
            to="/contact"
            aria-current={location.pathname === '/contact' ? 'page' : undefined}
            className={`flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${scrolled ? 'bg-pine text-white hover:bg-moss' : 'bg-white text-ink hover:bg-sand'}`}
          >
            {t.nav.contact}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Mobile */}
      <div className="flex items-center justify-between px-5 py-3 xl:hidden">
        <Logo />
        <button
          onClick={() => setMenuPath(menuOpen ? null : location.pathname)}
          aria-expanded={menuOpen}
          aria-label={language === 'en' ? 'Menu' : '菜单'}
          className="-mr-2.5 flex h-11 w-11 cursor-pointer items-center justify-center"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {menuOpen && (
        <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-white px-5 pb-6 shadow-xl xl:hidden">
          {[...navItems, { path: '/contact', label: t.nav.contact }].map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuPath(null)}
              aria-current={location.pathname === item.path ? 'page' : undefined}
              className={`block border-b border-line py-3.5 text-lg ${location.pathname === item.path ? 'font-medium text-moss' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={toggleLanguage}
            className="mt-5 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sand font-medium"
          >
            <Globe className="h-4 w-4" />
            {language === 'en' ? '切换到中文' : 'Switch to English'}
          </button>
        </div>
      )}
    </nav>
  );
}

function Footer({ language }) {
  const t = translations[language];
  const links = [
    ['/overview', t.nav.overview],
    ['/services', t.nav.services],
    ['/asset-management', t.nav.asset],
    ['/team', t.nav.team],
    ['/office', t.nav.office],
    ['/market-insights', t.nav.market],
    ['/contact', t.nav.contact]
  ];

  return (
    <footer className="mt-16 rounded-t-3xl bg-ink text-white md:mt-24">
      <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-14 md:px-10 md:pt-20 lg:px-15">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.2fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-xs text-lg leading-relaxed text-white/80">{t.footer.tagline}</p>
          </div>
          <div className="flex flex-col items-start gap-3 text-[0.9rem]">
            {links.map(([path, label]) => (
              <Link key={path} to={path} className="text-white/80 transition-colors hover:text-white">{label}</Link>
            ))}
          </div>
          <div className="space-y-6 text-[0.9rem] leading-relaxed text-white/80">
            <h2 className="font-medium text-white">{t.contact.office}</h2>
            <div>
              <p className="text-white">{t.contact.ny1}</p>
              <p>{t.contact.ny1address}</p>
              <p>{t.contact.ny1city}</p>
            </div>
            <div>
              <p className="text-white">{t.contact.nj}</p>
              <p>{t.contact.njaddress}</p>
              <p>{t.contact.njcity}</p>
            </div>
          </div>
          <div className="space-y-2 text-[0.9rem] text-white/80">
            <h2 className="mb-4 font-medium text-white">{t.nav.contact}</h2>
            <p>{t.contact.njphone}</p>
            <p><a href={`mailto:${t.contact.emailaddr}`} className="hover:text-white">{t.contact.emailaddr}</a></p>
            <p>{t.contact.website}</p>
            <p className="pt-4 text-white">{language === 'en' ? 'Connect on WeChat' : '微信联系'}</p>
            <img src={wechatQR} alt="WeChat QR Code" className="h-24 w-24 rounded-xl bg-white object-contain p-1.5" />
          </div>
        </div>
        <div className="mt-14 border-t border-white/15 pt-8 text-[13px] leading-relaxed text-white/70">
          <p className="max-w-4xl">{t.footer.disclosure}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p>{t.footer.rights}</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-white">
              {language === 'en' ? 'Back to top' : '返回顶部'}
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [language, setLanguage] = useState('en');
  useSmoothScroll();

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  }, [language]);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        <Navigation language={language} setLanguage={setLanguage} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home language={language} />} />
            <Route path="/overview" element={<Overview language={language} />} />
            <Route path="/services" element={<Services language={language} />} />
            <Route path="/asset-management" element={<AssetManagement language={language} />} />
            <Route path="/team" element={<Team language={language} />} />
            <Route path="/office" element={<Office language={language} />} />
            <Route path="/market-insights" element={<MarketInsights language={language} />} />
            <Route path="/contact" element={<Contact language={language} />} />
            <Route path="*" element={<Home language={language} />} />
          </Routes>
        </main>
        <Footer language={language} />
      </div>
    </Router>
  );
}