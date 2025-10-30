import './styles/global.css';

import { initLayout } from './layout';
import { renderHome } from './pages/home';
import { renderAboutPage, renderContactPage } from './pages/static';

type PageId = 'home' | 'about' | 'contact';

function getPageId(): PageId {
  const page = document.body.dataset.page;
  if (page === 'about' || page === 'contact') {
    return page;
  }
  return 'home';
}

function bootstrap(): void {
  const { main } = initLayout({ currentPath: window.location.pathname });
  const pageId = getPageId();

  switch (pageId) {
    case 'about':
      renderAboutPage(main);
      break;
    case 'contact':
      renderContactPage(main);
      break;
    case 'home':
    default:
      renderHome(main);
      break;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
