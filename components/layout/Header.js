'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';

export const Header = () => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const foodItems = [
    { title: t('nav.breakfast'), href: '#' },
    { title: t('nav.weekendBrunch'), href: '#' },
    { title: t('nav.lunch'), href: '#' },
    { title: t('nav.dinner'), href: '#' },
    { title: t('nav.children'), href: '#' }
  ];

  const sleepingItems = [
    { title: t('nav.towerRoom'), href: '#' },
    { title: t('nav.parkRoom'), href: '#' },
    { title: t('nav.standardRoom'), href: '#' },
    { title: t('nav.longstayRoom'), href: '#' }
  ];

  const cultureItems = [
    { title: t('nav.events'), href: '#' },
    { title: t('nav.art'), href: '#' }
  ];

  const celebrateItems = [
    { title: t('nav.saal'), href: '#' },
    { title: t('nav.alteKueche'), href: '#' }
  ];

  const meetingItems = [
    { title: t('nav.rentARoom'), href: '#' },
    { title: t('nav.halfDayPackage'), href: '#' },
    { title: t('nav.fullDayPackage'), href: '#' },
    { title: t('nav.conferenceOvernight'), href: '#' }
  ];

  const ourHouseItems = [
    { title: t('nav.vouchers'), href: '#' },
    { title: t('nav.team'), href: '#' },
    { title: t('nav.jobs'), href: '#' },
    { title: t('nav.contact'), href: '#' }
  ];

  const philosophyItems = [
    { title: t('nav.commitment'), href: '#' },
    { title: t('nav.suppliers'), href: '#' },
    { title: t('nav.certificates'), href: '#' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-sm shadow-md' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <h1 className={`text-2xl md:text-3xl font-bold font-serif transition-colors ${
              isScrolled ? 'text-foreground' : 'text-white'
            }`}>
              {t('brand.name')}
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/" passHref legacyBehavior>
                    <NavigationMenuLink className={`px-4 py-2 hover:text-primary transition-colors ${
                      isScrolled ? 'text-foreground' : 'text-white'
                    }`}>
                      {t('nav.home')}
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={isScrolled ? 'text-foreground' : 'text-white'}>
                    {t('nav.food')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-3 p-4">
                      {foodItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link href={item.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={isScrolled ? 'text-foreground' : 'text-white'}>
                    {t('nav.sleeping')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-3 p-4">
                      {sleepingItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link href={item.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={isScrolled ? 'text-foreground' : 'text-white'}>
                    {t('nav.culture')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-3 p-4">
                      {cultureItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link href={item.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={isScrolled ? 'text-foreground' : 'text-white'}>
                    {t('nav.celebrate')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-3 p-4">
                      {celebrateItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link href={item.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={isScrolled ? 'text-foreground' : 'text-white'}>
                    {t('nav.meeting')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-3 p-4">
                      {meetingItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link href={item.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={isScrolled ? 'text-foreground' : 'text-white'}>
                    {t('nav.ourHouse')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-3 p-4">
                      {ourHouseItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link href={item.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className={isScrolled ? 'text-foreground' : 'text-white'}>
                    {t('nav.philosophy')}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[200px] gap-3 p-4">
                      {philosophyItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link href={item.href} className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="ml-4">
              <LanguageSwitcher />
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={isScrolled ? 'text-foreground' : 'text-white'}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t"
          >
            <div className="container mx-auto px-4 py-4 max-h-[80vh] overflow-y-auto">
              <nav className="space-y-1">
                <Link href="/" className="block px-4 py-3 hover:bg-accent rounded-md">
                  {t('nav.home')}
                </Link>
                <div className="space-y-1">
                  <div className="px-4 py-2 font-semibold text-primary">{t('nav.food')}</div>
                  {foodItems.map((item) => (
                    <Link key={item.title} href={item.href} className="block px-8 py-2 hover:bg-accent rounded-md text-sm">
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="px-4 py-2 font-semibold text-primary">{t('nav.sleeping')}</div>
                  {sleepingItems.map((item) => (
                    <Link key={item.title} href={item.href} className="block px-8 py-2 hover:bg-accent rounded-md text-sm">
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="px-4 py-2 font-semibold text-primary">{t('nav.culture')}</div>
                  {cultureItems.map((item) => (
                    <Link key={item.title} href={item.href} className="block px-8 py-2 hover:bg-accent rounded-md text-sm">
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="px-4 py-2 font-semibold text-primary">{t('nav.celebrate')}</div>
                  {celebrateItems.map((item) => (
                    <Link key={item.title} href={item.href} className="block px-8 py-2 hover:bg-accent rounded-md text-sm">
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="px-4 py-2 font-semibold text-primary">{t('nav.meeting')}</div>
                  {meetingItems.map((item) => (
                    <Link key={item.title} href={item.href} className="block px-8 py-2 hover:bg-accent rounded-md text-sm">
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="px-4 py-2 font-semibold text-primary">{t('nav.ourHouse')}</div>
                  {ourHouseItems.map((item) => (
                    <Link key={item.title} href={item.href} className="block px-8 py-2 hover:bg-accent rounded-md text-sm">
                      {item.title}
                    </Link>
                  ))}
                </div>
                <div className="space-y-1">
                  <div className="px-4 py-2 font-semibold text-primary">{t('nav.philosophy')}</div>
                  {philosophyItems.map((item) => (
                    <Link key={item.title} href={item.href} className="block px-8 py-2 hover:bg-accent rounded-md text-sm">
                      {item.title}
                    </Link>
                  ))}
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
