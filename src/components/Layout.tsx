import { ReactNode } from "react";
import { Link } from "react-router-dom";
import "./Layout.css";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="app-root">
      <header className="app-header">
        <div className="app-left">
          <Link to="/" className="logo">
            RateMyCourse ND
          </Link>
        </div>

        <nav className="nav-links">
          <Link to="/">Search</Link>
          <Link to="/compare">Compare</Link>
          <Link to="/profile">Profile</Link>
        </nav>

        <div className="app-right">
          <span className="powered">Powered by Foundry</span>
        </div>
      </header>

      <main className="app-main">{children}</main>
    </div>
  );
}
