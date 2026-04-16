import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import './Layout.css';

export function Layout() {
  return (
    <div className="sl-layout">
      <Header />
      <main className="sl-layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

