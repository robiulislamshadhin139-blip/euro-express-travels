/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, Grid, Info, Settings, HelpCircle, Phone, MessageCircle, LogOut, Shield, User as UserIcon, Users, Menu, X } from 'lucide-react';
import { auth } from '../lib/firebase';
import { signOut, User } from 'firebase/auth';

interface NavbarProps {
  siteName: string;
  whatsappNumber: string;
  onAdminClick: () => void;
  user: User | null;
  onLoginClick: () => void;
  onUserProfileClick: () => void;
  adminEmails?: string[];
  onAIAssistantClick?: () => void;
}

export default function Navbar({ 
  siteName, 
  whatsappNumber, 
  onAdminClick, 
  user, 
  onLoginClick, 
  onUserProfileClick, 
  adminEmails = [],
  onAIAssistantClick
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const defaultAdmins = [
    'taslimaakter2904@gmail.com',
    'taslimaakterr469@gmail.com',
    'hellofingenix@gmail.com',
    'euroexpresstravels65@gmail.com',
    'robiulshadhin139@gmail.com'
  ];
  const allAdminEmails = Array.from(new Set([...defaultAdmins, ...adminEmails.map(e => e.toLowerCase().trim())]));
  const isUserAdmin = Boolean(user?.email && allAdminEmails.includes(user.email.toLowerCase().trim()));

  const navItems = [
    { label: 'Home', to: '/', icon: <Home className="w-5 h-5" /> },
    { label: 'Services', to: '/services', icon: <Grid className="w-5 h-5" /> },
    { label: 'About', to: '/about', icon: <Info className="w-5 h-5" /> },
    { label: 'How It Works', to: '/how-it-works', icon: <Settings className="w-5 h-5" /> },
    { label: 'FAQ', to: '/faq', icon: <HelpCircle className="w-5 h-5" /> },
    { label: 'Contact', to: '/contact', icon: <Phone className="w-5 h-5" /> },
    { label: 'Our Team', to: '/team', icon: <Users className="w-5 h-5" /> },
  ];

  const bottomNavItems = [
    { label: 'Home', to: '/', icon: <Home className="w-[20px] h-[20px]" /> },
    { label: 'Services', to: '/services', icon: <Grid className="w-[20px] h-[20px]" /> },
    { label: 'FAQ', to: '/faq', icon: <HelpCircle className="w-[20px] h-[20px]" /> },
    { label: 'Contact', to: '/contact', icon: <Phone className="w-[20px] h-[20px]" /> },
  ];

  const extraMobileNavItems = [
    { label: 'How It Works', to: '/how-it-works', icon: <Settings className="w-5 h-5" /> },
    { label: 'About', to: '/about', icon: <Users className="w-5 h-5" /> },
    { label: 'Our Team', to: '/team', icon: <Users className="w-5 h-5" /> },
  ];

  return (
    <>
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-2.5 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand */}
        <div className="flex-shrink-0">
          <Link to="/" className="flex items-center whitespace-nowrap shrink-0">
            <img 
              src="https://res.cloudinary.com/lbbij0gf/image/upload/v1787572599/ChatGPT_Image_Aug_24_2026_05_55_44_PM.png" 
              alt={siteName} 
              fetchPriority="high"
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-12 md:h-14 w-auto object-contain"
            />
          </Link>
        </div>
        
        {/* Zone 2: Nav Links */}
        <div className="hidden md:flex flex-1 items-center justify-center gap-5 lg:gap-7 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `transition-colors duration-150 relative py-1 whitespace-nowrap shrink-0 ${
                  isActive ? 'text-blue-700 font-semibold' : 'text-slate-600 hover:text-slate-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-700 rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>
        
        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {isUserAdmin && (
            <button 
              type="button"
              onClick={onAdminClick}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              title="Open Admin Panel"
            >
              <Shield className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Admin</span>
            </button>
          )}

          {user ? (
            <button 
              id="user-profile-btn"
              type="button"
              onClick={onUserProfileClick}
              className="flex items-center justify-center w-9 h-9 sm:w-auto sm:h-auto sm:p-1 sm:pl-2.5 sm:pr-1.5 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-900 transition-colors duration-150 cursor-pointer shrink-0"
              title="View Profile & Requests"
            >
              <span className="hidden sm:inline text-xs font-semibold max-w-[110px] truncate mr-2">
                {user.displayName?.split(' ')[0] || 'Account'}
              </span>
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="Profile" 
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full border border-white object-cover" 
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-blue-700 text-white flex items-center justify-center">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
            </button>
          ) : (
            <button 
              id="user-login-btn"
              type="button"
              onClick={onLoginClick}
              className="flex items-center justify-center w-9 h-9 sm:w-auto sm:h-auto sm:px-3.5 sm:py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200/80 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              title="Login"
            >
              <UserIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="hidden sm:inline ml-1.5">Login</span>
            </button>
          )}

          <a 
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg items-center gap-1.5 transition-colors duration-150 font-semibold text-xs whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>

          {/* Mobile Hamburger Menu Button */}
          <button 
            type="button"
            aria-label="Open menu"
            className="md:hidden flex items-center justify-center w-9 h-9 bg-blue-700 text-white rounded-lg active:scale-95 transition-transform cursor-pointer"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Side Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[200] bg-white flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-slate-100">
            <span className="font-bold text-slate-900 text-base">Menu</span>
            <button 
              type="button"
              aria-label="Close menu"
              className="p-2 text-slate-500 bg-slate-50 rounded-full hover:bg-slate-100" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
            {extraMobileNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3.5 rounded-xl transition-colors font-semibold text-sm ${
                    isActive ? 'bg-blue-50 text-blue-700' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <div className="p-2 bg-white rounded-lg border border-slate-200/60">
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </NavLink>
            ))}

            {isUserAdmin && (
              <button 
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onAdminClick();
                }}
                className="flex items-center gap-3 p-3.5 rounded-xl transition-colors font-semibold text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 text-left cursor-pointer"
              >
                <div className="p-2 bg-white rounded-lg border border-blue-200/60">
                  <Shield className="w-5 h-5 text-blue-600" />
                </div>
                <span>Admin Panel</span>
              </button>
            )}

            {user && (
              <button 
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-3 p-3.5 rounded-xl transition-colors font-semibold text-sm bg-red-50 text-red-600 hover:bg-red-100 text-left mt-3 cursor-pointer"
              >
                <div className="p-2 bg-white rounded-lg border border-red-200/60">
                  <LogOut className="w-5 h-5 text-red-600" />
                </div>
                <span>Log Out</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[100] bg-white border-t border-slate-200/80 px-2 flex justify-between items-center pb-safe h-14">
        <div className="flex flex-1 justify-around">
          {bottomNavItems.slice(0, 2).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center pt-1.5 pb-1 px-3 w-16 transition-colors whitespace-nowrap ${
                  isActive ? 'text-blue-700 font-semibold' : 'text-slate-500 font-medium'
                }`
              }
            >
              <div className="mb-0.5">{item.icon}</div>
              <span className="text-[11px] tracking-tight">{item.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Center Floating Action Button (WhatsApp) */}
        <div className="relative w-14 flex justify-center -top-4">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-md border-[3px] border-white active:scale-95 transition-transform">
              <MessageCircle className="w-6 h-6 fill-current" />
            </div>
            <span className="text-[10px] font-semibold text-slate-600 mt-0.5 absolute -bottom-4 whitespace-nowrap">WhatsApp</span>
          </a>
        </div>

        <div className="flex flex-1 justify-around">
          {bottomNavItems.slice(2, 4).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center pt-1.5 pb-1 px-3 w-16 transition-colors whitespace-nowrap ${
                  isActive ? 'text-blue-700 font-semibold' : 'text-slate-500 font-medium'
                }`
              }
            >
              <div className="mb-0.5">{item.icon}</div>
              <span className="text-[11px] tracking-tight">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
}
