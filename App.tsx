
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Benefits } from './components/Benefits';
import { Products } from './components/Products';
import { ClaimsSection } from './components/ClaimsSection';
import { MobileAppSection } from './components/MobileAppSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Benefits />
        <section className="py-12 bg-white text-center">
            <div className="max-w-6xl mx-auto px-4">
                <img 
                    src="https://picsum.photos/id/10/1200/400" 
                    alt="Scenic Road" 
                    className="w-full rounded-3xl object-cover h-[300px] md:h-[400px] shadow-lg"
                />
            </div>
        </section>
        <Products />
        <ClaimsSection />
        <MobileAppSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
