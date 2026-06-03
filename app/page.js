'use client'

import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import { Header } from '@/components/layout/Header';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Leaf, Award, Users } from 'lucide-react';

const HomePage = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1651842462716-9829733957b6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbCUyMHJlc3RhdXJhbnR8ZW58MHx8fHwxNzgwNDc4NjQ1fDA&ixlib=rb-4.1.0&q=85"
            alt="Militärkantine"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-serif">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-primary font-semibold">
              {t('hero.subtitle')}
            </p>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
              {t('hero.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-foreground font-semibold">
                {t('hero.ctaFood')} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-primary text-white hover:bg-primary/20">
                {t('hero.ctaRoom')}
              </Button>
            </div>
            <p className="mt-8 text-sm opacity-90">{t('hero.openingHours')}</p>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
                {t('sections.introduction.title')}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {t('sections.introduction.description')}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our commitment to regional products, seasonal cuisine, and sustainable practices makes us more than just a restaurant—we are part of the community.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-lg overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1553787434-45e1d245bfbb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwaW5ncmVkaWVudHN8ZW58MHx8fHwxNzgwNDc4NjU4fDA&ixlib=rb-4.1.0&q=85"
                alt="Organic ingredients"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Food Experience Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4 font-serif"
            >
              {t('sections.food.title')}
            </motion.h2>
            <p className="text-xl text-muted-foreground">{t('sections.food.subtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Breakfast',
                image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nfGVufDB8fHx8MTc4MDQ3ODY0NXww&ixlib=rb-4.1.0&q=85',
                desc: 'Start your day with our selection of organic breakfast options'
              },
              {
                title: 'Weekend Brunch',
                image: 'https://images.unsplash.com/photo-1663530761401-15eefb544889?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwyfHxmaW5lJTIwZGluaW5nfGVufDB8fHx8MTc4MDQ3ODY0NXww&ixlib=rb-4.1.0&q=85',
                desc: 'Enjoy our abundant weekend brunch buffet'
              },
              {
                title: 'Lunch',
                image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nfGVufDB8fHx8MTc4MDQ3ODY0NXww&ixlib=rb-4.1.0&q=85',
                desc: 'Fresh, seasonal dishes for lunch'
              },
              {
                title: 'Dinner',
                image: 'https://images.unsplash.com/photo-1663530761401-15eefb544889?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwyfHxmaW5lJTIwZGluaW5nfGVufDB8fHx8MTc4MDQ3ODY0NXww&ixlib=rb-4.1.0&q=85',
                desc: 'Fine dining featuring regional specialties'
              }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-serif font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sleeping Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-lg overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MHx8fHwxNzgwNDc4NjUyfDA&ixlib=rb-4.1.0&q=85"
                alt="Boutique hotel room"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
                {t('sections.sleeping.title')}
              </h2>
              <p className="text-xl text-primary mb-4 font-semibold">
                {t('sections.sleeping.subtitle')}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our carefully designed rooms offer a perfect blend of comfort and style. Each room tells its own story while providing modern amenities with traditional charm.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-foreground">
                {t('sections.sleeping.viewRooms')} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4 font-serif"
            >
              {t('sections.culture.title')}
            </motion.h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="relative h-80">
                  <Image
                    src="https://images.unsplash.com/photo-1623625434531-d130448273c1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxnYXJkZW4lMjB0ZXJyYWNlfGVufDB8fHx8MTc4MDQ3ODY1Mnww&ixlib=rb-4.1.0&q=85"
                    alt="Events"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-serif font-bold mb-4">Events</h3>
                  <p className="text-muted-foreground mb-6">
                    Experience our curated cultural events, from garden concerts to art exhibitions, bringing the community together.
                  </p>
                  <Button variant="outline" className="w-full">
                    {t('sections.culture.explore')}
                  </Button>
                </div>
              </Card>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
                <div className="relative h-80">
                  <Image
                    src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MHx8fHwxNzgwNDc4NjUyfDA&ixlib=rb-4.1.0&q=85"
                    alt="Art"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-serif font-bold mb-4">Art</h3>
                  <p className="text-muted-foreground mb-6">
                    Our rotating art exhibitions showcase local and international artists, making culture accessible to all.
                  </p>
                  <Button variant="outline" className="w-full">
                    {t('sections.culture.explore')}
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Celebrate & Meeting Sections Combined */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Celebrate */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 font-serif">
                {t('sections.celebrate.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                From intimate gatherings to grand celebrations, our unique event spaces provide the perfect backdrop for unforgettable moments.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-foreground">
                {t('sections.celebrate.viewSpaces')}
              </Button>
            </motion.div>
            
            {/* Meeting */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 font-serif">
                {t('sections.meeting.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our fully equipped meeting rooms provide the ideal environment for productive business meetings, conferences, and corporate events.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-foreground">
                {t('sections.meeting.viewPackages')}
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-primary/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-4 font-serif"
            >
              {t('sections.philosophy.title')}
            </motion.h2>
            <p className="text-xl text-muted-foreground">{t('sections.philosophy.subtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: 'Sustainable Practices', desc: 'Committed to environmental responsibility' },
              { icon: Users, title: 'Regional Suppliers', desc: 'Supporting local producers and farmers' },
              { icon: Award, title: 'Certified Organic', desc: 'Maintaining highest quality standards' }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-8 text-center hover:shadow-lg transition-shadow h-full">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-2 border-primary">
              {t('sections.philosophy.learnMore')} <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6 font-serif"
            >
              {t('sections.contact.title')}
            </motion.h2>
            <p className="text-xl text-muted-foreground mb-8">
              Militärkantine St.Gallen AG<br />
              Kreuzbleicheweg 2<br />
              9000 St.Gallen, Switzerland
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-foreground">
                Get in Touch
              </Button>
              <Button size="lg" variant="outline">
                View Map
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4 text-primary">Militärkantine</h3>
              <p className="text-sm opacity-80">
                Premier Swiss hospitality in St.Gallen since generations.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Vouchers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Jobs</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Imprint</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Contact</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>+41 71 123 45 67</li>
                <li>info@militaerkantine.ch</li>
                <li>Kreuzbleicheweg 2<br />9000 St.Gallen</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
            © 2025 Militärkantine St.Gallen AG. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

const App = () => {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  );
};

export default App;