import { useEffect, useState } from 'react';
import Homepage from './Homepage';
import AppsPage from './AppsPage';
import PrintsPage from './PrintsPage';

const readPage = () => {
  if (window.location.hash === '#/apps') return 'apps';
  if (window.location.hash === '#/prints') return 'prints';
  return 'home';
};

function App() {
  const [page, setPage] = useState(readPage);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const onHashChange = () => setPage(readPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = page === 'apps'
      ? (lang === 'fa' ? 'اپلیکیشن‌ها — محمدحسین دولت‌آبادی' : 'Applications — Mohammad Hossein Dolatabadi')
      : page === 'prints'
        ? (lang === 'fa' ? 'چاپ سه‌بعدی — محمدحسین دولت‌آبادی' : '3D Prints — Mohammad Hossein Dolatabadi')
        : 'Mohammad Hossein Dolatabadi';
  }, [page, lang]);

  if (page === 'apps') return <AppsPage lang={lang} setLang={setLang} />;
  if (page === 'prints') return <PrintsPage lang={lang} setLang={setLang} />;
  return <Homepage lang={lang} setLang={setLang} />;
}

export default App
