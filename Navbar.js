
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Activity, Database, Upload, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home', icon: Leaf },
    { path: '/dataset', label: 'Dataset Explorer', icon: Database },
    { path: '/identify', label: 'Identify Disease', icon: Upload },
    { path: '/monitor', label: 'Health Monitor', icon: Activity },
  ];

  return (
    <nav className=\"bg-white/80 backdrop-blur-md border-b border-border/60 sticky top-0 z-50\">
      <div className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">
        <div className=\"flex justify-between items-center h-16\">
          <Link to=\"/\" className=\"flex items-center space-x-2\" data-testid=\"nav-logo\">
            <div className=\"w-10 h-10 bg-primary rounded-xl flex items-center justify-center\">
              <Leaf className=\"w-6 h-6 text-white\" />
            </div>
            <span className=\"text-xl font-bold text-primary font-serif\">PlantVillage</span>
          </Link>

          {/* Desktop Navigation */}
          <div className=\"hidden md:flex items-center space-x-1\">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  data-testid={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-foreground hover:bg-secondary hover:text-primary'
                  }`}
                >
                  <Icon className=\"w-4 h-4\" />
                  <span className=\"text-sm font-medium\">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <div className=\"md:hidden\">
            <button
              data-testid=\"mobile-menu-button\"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className=\"p-2 rounded-lg hover:bg-secondary transition-colors duration-200\"
            >
              {mobileMenuOpen ? (
                <X className=\"w-5 h-5 text-foreground\" />
              ) : (
                <Menu className=\"w-5 h-5 text-foreground\" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div
            data-testid=\"mobile-menu-dropdown\"
            className=\"md:hidden py-4 space-y-2 border-t border-border/60\"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  data-testid={`mobile-nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-foreground hover:bg-secondary hover:text-primary'
                  }`}
                >
                  <Icon className=\"w-5 h-5\" />
                  <span className=\"text-sm font-medium\">{link.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
};