import React from "react";
import { Link } from "react-router-dom";
import css from "./Layout.module.css";

interface LayoutProps {
  children?: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={css.appRoot}>
      {/* HEADER */}
      <header className={css.header}>
        <div className={css.logoGroup}>
          <Link to="/" className={css.title}>
            RateMyCourse ND
          </Link>
        </div>

        <nav className={css.nav}>
          <Link to="/" className={css.navLink}>Search</Link>
          <Link to="/compare" className={css.navLink}>Compare</Link>
          <Link to="/profile" className={css.navLink}>Profile</Link>
        </nav>
      </header>

      {/* PAGE CONTENT */}
      <main className={css.main}>{children}</main>
    </div>
  );
}
