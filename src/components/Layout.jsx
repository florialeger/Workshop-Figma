import React from 'react';
import { Link } from 'react-router-dom';

export function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">{children}</main>
      <footer className="bg-fill-primary py-3">
        <div className="max-w-lg mx-auto flex justify-between gap-8 text-caption-regular text-label-secondary">
          <Link to="/" className="hover:text-label-primary transition-colors">
            Created by Floria Leger
          </Link>
          <a href="#" className="hover:text-label-primary transition-colors">
            Report a Bug
          </a>
          <a href="#" className="hover:text-label-primary transition-colors">
            Say Hello
          </a>
        </div>
      </footer>
    </div>
  );
}
