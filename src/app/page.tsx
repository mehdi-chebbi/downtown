'use client';

import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Share2, Link2, Coffee, BookOpen, HomeIcon, Star } from 'lucide-react';

const menuItems = [
  // Nos Desserts
  { name: 'Assiette Fruits De Saisons', description: 'Fruit de saison', price: '29 DT', category: 'desserts' },
  { name: 'Cheesecake Saint Sébastien Dubai', description: 'Cheesecake Saint Sébastien Dubai', price: '27 DT', category: 'desserts' },
  { name: 'Cheesecake Saint Sébastien Fruits Rouges', description: 'Cheesecake Saint Sébastien Fruits Rouges', price: '24 DT', category: 'desserts' },
  { name: 'Trilicci & Glace', description: 'Trilicci & Glace', price: '24 DT', category: 'desserts' },
  { name: 'Pêche Melba', description: '3 boules de glace vanille, tranche de pêche', price: '24 DT', category: 'desserts' },
  { name: 'Banana Split', description: 'Banana split avec sauce chocolat', price: '24 DT', category: 'desserts' },
  { name: 'Cheesecake Saint Sébastien Noisette', description: 'Cheesecake Saint Sébastien Noisette', price: '23 DT', category: 'desserts' },
  { name: 'Cheesecake Saint Sébastien Nutella', description: 'Cheesecake Saint Sébastien Nutella', price: '22 DT', category: 'desserts' },
  { name: 'Brésilienne', description: '2 boules glace noisette, boule glace chocolat, biscuit, chantilly', price: '22 DT', category: 'desserts' },
  { name: 'Tiramisu Maison', description: 'Tiramisu Maison', price: '22 DT', category: 'desserts' },
  { name: 'Creme brulée', description: 'Creme brulée', price: '22 DT', category: 'desserts' },
  { name: 'Sorbet Citron', description: '3 boules glace citron, colis menthe, zeste citron', price: '21 DT', category: 'desserts' },
  { name: 'Cheesecake du Jour', description: 'Cheesecake du Jour', price: '20 DT', category: 'desserts' },
  { name: 'Fondant Chocolat', description: 'Fondant Chocolat', price: '20 DT', category: 'desserts' },
  { name: 'Gâteau du jour', description: 'Gâteau du jour', price: '20 DT', category: 'desserts' },

  // Petits Déjeuners
  { name: 'Downtown (pour 2 personnes)', description: '2 Café/thé, 2 jus, 2 yaourts, 2 croissants farcies, eau 1L, trilicci, fondu chocolat, charcuterie fromage, 2 boulettes poulet, 2 toasts, ojja, omelette, potatoes, 2 tortilla thon, 2 fricassés, Melaoui', price: '79 DT', category: 'petitdej' },
  { name: 'Petit Déjeuner Tunisien (2P)', description: '2 Café/thé, 2 jus, 2 yaourts, 2 croissants, eau 1L, assida zgougou, charcuterie fromage, huile olive, harissa, gouta, confiture, olives, beurre, miel, Melaoui, bssissa, refissa, 2 fricassé, plat tunisien, ojja', price: '59 DT', category: 'petitdej' },
  { name: 'Petit Déjeuner Américain', description: 'Café/thé, jus frais, yaourt, eau 0.5l, viennoiserie, mini hamburger, fromage, œuf, sauce barbecue, bresaola, saucisses, haricots rouges, pepperoni, bowl salade, potatoes, fromage pané', price: '39 DT', category: 'petitdej' },
  { name: 'Healthy', description: 'Café/thé, toast protéiné (poulet fumé, avocat, fromage), bowl yaourt granola fruits, omelette végétarienne, eau détox', price: '34 DT', category: 'petitdej' },
  { name: 'Prestige', description: 'Café/thé, jus frais, yaourt, eau 0.5l, toast salé (œuf, jambon), charcuterie fromage, pain perdu caramel, omelette, boulettes poulet', price: '29 DT', category: 'petitdej' },
  { name: 'Parisien', description: 'Café/thé, jus frais, yaourt, eau 0.5l, croissant sucré farcie, trilicci, pain perdu caramel, omelette', price: '24 DT', category: 'petitdej' },
  { name: 'Petit Déjeuner Kids', description: 'Chocolat lait ou céréales, jus frais, mini pancake, boulettes poulet pané', price: '17 DT', category: 'petitdej' },
  { name: 'Express', description: 'Café/thé, yaourt, eau 0.5l, jus frais, viennoiserie au choix', price: '14 DT', category: 'petitdej' },

  // Sweet Dishes
  { name: 'Pain Perdu pistache', description: 'Pâte pistache, pistache concassée, colis fruits rouges, boule glace', price: '32 DT', category: 'sweet' },
  { name: 'Avocado Saumon', description: 'Fromage, avocat, œuf poché, roquette, tomates cerises, saumon fumé', price: '32 DT', category: 'sweet' },
  { name: 'Energy Toast', description: 'Fromage frais, œuf poché, roquette, tomates cerises, graines sésame, huile olive, chevrettes soja miel, avocat', price: '32 DT', category: 'sweet' },
  { name: 'Toast burrata', description: 'Burrata, roquette, tomates cerises, crème balsamique', price: '32 DT', category: 'sweet' },
  { name: 'Pain Perdu Nutella', description: 'Nutella, glace vanille, fruits secs', price: '30 DT', category: 'sweet' },
  { name: 'Pain Perdu Tiramisu', description: 'Crème mascarpone, granola, fruits rouges', price: '29 DT', category: 'sweet' },
  { name: 'Toast Exotique', description: 'Fromage bleu, fruits saison, miel, noix', price: '29 DT', category: 'sweet' },
  { name: 'Pain Perdu Noisette', description: 'Caramel, pâte noisette, noisette praliné, fruits saison', price: '28 DT', category: 'sweet' },
  { name: 'Smoked Chicken Toast', description: 'Fromage maison, guacamole, œuf poché, roquette, tomate cerise, poulet fumé', price: '28 DT', category: 'sweet' },
  { name: 'Tuna Wrap', description: 'Tortilla, thon, concombre, fromage, laitue', price: '28 DT', category: 'sweet' },
  { name: 'Banana Protein French Toast', description: 'Beurre cacahuète, rondelles banane, graines chia, filet miel', price: '26 DT', category: 'sweet' },
  { name: 'Chia Pudding', description: 'Graines chia, lait amande, chocolat, miel, yaourt, granola, fruits frais', price: '26 DT', category: 'sweet' },
  { name: 'Pain Perdu Caramel', description: 'Caramel beurre salé, granola, glace, fruits caramélisés', price: '25 DT', category: 'sweet' },
  { name: 'Toast Œufs Brouillés', description: 'Guacamole, œufs brouillés, bœuf fumé', price: '25 DT', category: 'sweet' },
  { name: 'Toast Italienne', description: 'Mozzarella, tomates, jambon sec, huile olive, feuilles basilic', price: '25 DT', category: 'sweet' },
  { name: 'Croissant Salé', description: 'Croissant, laitue, fromage, jambon fumé, tomates', price: '18 DT', category: 'sweet' },

  // Savory Dishes
  { name: 'Crispy Chicken Sandwich', description: 'Croque-monsieur, œuf poché, poulet pané, bacon, champignons, gruyère, sauce fromagère, oignons caramélisés', price: '28 DT', category: 'sale' },

  // Bowls
  { name: 'Smoothie Bowl', description: 'Base smoothie au choix (banane, mangue, ananas), granola, fruits saison', price: '28 DT', category: 'bowls' },
  { name: 'Yoghurt Bowl', description: 'Yaourt parfumé maison, granola, fruits saison', price: '24 DT', category: 'bowls' },

  // Cafe (boissons chaudes au cafe)
  { name: 'Dalgona Coffee (chaud ou glacé)', description: 'Café fouetté coréen tendance sur lait chaud ou froid', price: '17 DT', category: 'cafes' },
  { name: 'Mocha', description: 'Café chocolaté', price: '16 DT', category: 'cafes' },
  { name: 'Café Turc avec biscuits secs', description: 'Café Turc avec assortiments biscuits secs', price: '11 DT', category: 'cafes' },
  { name: 'Cappuccino', description: 'Cappuccino', price: '8.5 DT', category: 'cafes' },
  { name: 'Café Latte', description: 'Café Latte', price: '7.5 DT', category: 'cafes' },
  { name: 'Chocolat au lait', description: 'Chocolat au lait', price: '7.5 DT', category: 'cafes' },
  { name: 'Capucin', description: 'Capucin', price: '6.5 DT', category: 'cafes' },
  { name: 'Espresso', description: 'Espresso', price: '6 DT', category: 'cafes' },
  { name: 'Americano', description: 'Americano', price: '6 DT', category: 'cafes' },

  // Hot Coffee
  { name: 'Chocolat Chaud DownTown', description: 'Cookies, chocolat chaud, crème chantilly, caramel beurre salé, fruits secs', price: '29 DT', category: 'hotcoffee' },
  { name: 'Chocolat Chaud Snikers', description: 'Chocolat Chaud Snikers', price: '20.5 DT', category: 'hotcoffee' },
  { name: 'Chocolat Chaud Framboise', description: 'Chocolat Chaud Framboise', price: '20.5 DT', category: 'hotcoffee' },
  { name: 'Zebra Mocha', description: 'Espresso, lait, chocolat blanc, chocolat noir', price: '19.5 DT', category: 'hotcoffee' },
  { name: 'Pistachio Latte', description: 'Espresso, lait, pâte pistache, arôme pistache', price: '19 DT', category: 'hotcoffee' },
  { name: 'Noisette Latte', description: 'Espresso, lait, sirop noisette, arôme pistache', price: '18 DT', category: 'hotcoffee' },
  { name: 'Macchiato Brownies', description: 'Espresso, arôme brownies, mousse de lait', price: '18 DT', category: 'hotcoffee' },
  { name: 'Chocolat Chaud Classique', description: 'Chocolat Chaud Classique', price: '17 DT', category: 'hotcoffee' },
  { name: 'Amande Vanille Latte', description: 'Espresso, lait amande, sirop vanille', price: '15 DT', category: 'hotcoffee' },

  // Cold Coffee
  { name: 'Frappé amande moka', description: 'Lait, espresso, sirop amande, sauce chocolat, glace pilée, chantilly, amande', price: '21 DT', category: 'coldcoffee' },
  { name: 'White Mocha dalgona', description: 'Lait, glaçons, sauce chocolat blanc, crème café dalgona, chantilly, pépites chocolat blanc', price: '20.5 DT', category: 'coldcoffee' },
  { name: 'Iced Nutella Latte', description: 'Lait, espresso, nutella, glaçons', price: '20 DT', category: 'coldcoffee' },
  { name: 'Red Mocha Coffee', description: 'Lait, espresso, chocolat blanc, fruits rouges, glaçons', price: '20 DT', category: 'coldcoffee' },
  { name: 'Iced pistachio latte', description: 'Lait, espresso, sirop/pâte pistache, glaçons', price: '19 DT', category: 'coldcoffee' },
  { name: 'Lotus dalgona', description: 'Lait, glaçons, pâte/sirop Lotus, crème café dalgona, biscuits Lotus', price: '19 DT', category: 'coldcoffee' },
  { name: 'Iced Caramel Latte', description: 'Lait, espresso, sirop vanille, glaçons, sauce caramel', price: '18 DT', category: 'coldcoffee' },
  { name: 'Iced coconut Macchiato', description: 'Lait, sirop coco, espresso, glaçons, sirop vanille, mousse de lait', price: '18 DT', category: 'coldcoffee' },
  { name: 'Iced Coffee', description: 'Café Américain, boule glace vanille, arôme', price: '15.5 DT', category: 'coldcoffee' },
  { name: 'Affogato', description: 'Espresso, boule glace vanille', price: '13.5 DT', category: 'coldcoffee' },

  // Jus
  { name: 'Lemon Mint Juice', description: 'Lemon, eau', price: '18 DT', category: 'jus' },
  { name: 'Citronnade Aux Amandes', description: 'Citron, eau', price: '16 DT', category: 'jus' },
  { name: 'Fraise', description: 'Fraise, eau', price: '14.5 DT', category: 'jus' },
  { name: 'Orange', description: 'Orange, eau', price: '12 DT', category: 'jus' },
  { name: 'Citronnade', description: 'Citron, eau', price: '11 DT', category: 'jus' },

  // Mojitos
  { name: 'Royal Mojito', description: '2 Boule glace, citron, menthe fraîche, glaçon pilée, sirop mojito, curaçao bleu', price: '28 DT', category: 'mojitos' },
  { name: 'Dragon Mojito', description: 'Dragon Fruit', price: '26 DT', category: 'mojitos' },
  { name: 'Power Mojito', description: 'Shark', price: '24 DT', category: 'mojitos' },
  { name: 'Mojito Schweppes', description: 'Mojito Schweppes', price: '20 DT', category: 'mojitos' },
  { name: 'Mojito sunset', description: 'Mint citron, orange, grenadine, ananas', price: '20 DT', category: 'mojitos' },
  { name: 'Mojito fruit de la passion', description: 'Mojito fruit de la passion', price: '17 DT', category: 'mojitos' },
  { name: 'Mojito fruits rouge', description: 'Mojito fruits rouge', price: '17 DT', category: 'mojitos' },
  { name: 'Mojito Classic', description: 'Lemon, boisson', price: '16 DT', category: 'mojitos' },
];

const locations = [
  { name: 'L\'Aouina', address: '36°51\'30.1"N 10°15\'22.8"E', phone: '71 760 110' },
  { name: 'Bardo', address: '55 Av Habib Bourguiba Bardo-Tunis', phone: '71 584 800' },
];

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activeFilter, setActiveFilter] = useState('petitdej');
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const logoUrl = "https://i.ibb.co/gMxRHN6q/327145644-5635979886510345-4210725703326957932-n.jpg";
  const heroBgUrl = "https://i.ibb.co/GQvyPxCd/469575805-596730789496048-3398227875327955344-n.jpg";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const filtered = activeFilter === 'all' ? menuItems : menuItems.filter(i => i.category === activeFilter);

  const scrollTo = (id: string, tab: string) => {
    setActiveTab(tab);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: '#080604', color: '#f0e6d3', minHeight: '100vh', overflowX: 'hidden' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
        body { overflow-x: hidden; }
        .sans { font-family: 'Montserrat', sans-serif; }
        .arabic { font-family: 'Amiri', 'Traditional Arabic', serif; }

        /* Cosmic Background Elements */
        .cosmic-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.35;
          pointer-events: none;
          animation: float 25s infinite ease-in-out alternate;
        }
        .orb-1 { width: 700px; height: 700px; background: radial-gradient(circle, rgba(200,149,90,0.25), transparent 60%); top: -250px; left: -200px; }
        .orb-2 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(180,130,60,0.15), transparent 60%); bottom: 5%; right: -150px; animation-delay: -8s; }
        
        @keyframes float {
          0% { transform: translate(0, 0) scale(1) rotate(0deg); }
          100% { transform: translate(40px, 60px) scale(1.1) rotate(10deg); }
        }

        /* Glitter Stars Effect */
        .star-layer {
          position: absolute; inset: 0; pointer-events: none;
          background-image: 
            radial-gradient(1px 1px at 20px 30px, rgba(255,255,255,0.9), transparent),
            radial-gradient(1.5px 1.5px at 40px 70px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 90px 40px, rgba(255,255,255,1), transparent),
            radial-gradient(1.2px 1.2px at 130px 80px, rgba(255,255,255,0.6), transparent),
            radial-gradient(1.4px 1.4px at 160px 120px, rgba(255,255,255,0.8), transparent);
          background-size: 250px 250px;
          opacity: 0.5;
          animation: twinkle 15s infinite linear;
        }
        @keyframes twinkle { from { background-position: 0 0; } to { background-position: -250px 0; } }

        /* HEADER */
        .bb-header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          height: 70px; display: flex; align-items: center; justify-content: space-between;
          padding: 0 24px;
          transition: background 0.4s, border-color 0.4s;
        }
        .bb-header.scrolled {
          background: rgba(8,6,4,0.85);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(200,149,90,0.15);
        }

        /* BOTTOM NAV */
        .bottom-nav {
          position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
          height: 65px; background: rgba(8,6,4,0.92);
          border-top: 1px solid rgba(200,149,90,0.18);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          display: flex; align-items: stretch;
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }
        .bnav-btn {
          flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 4px; background: none; border: none; cursor: pointer;
          color: rgba(240,230,211,0.35); transition: color 0.25s, transform 0.2s;
          -webkit-tap-highlight-color: transparent; touch-action: manipulation; padding: 0;
        }
        .bnav-btn.active { color: #d4a373; transform: translateY(-2px); }
        .bnav-label { font-family: 'Montserrat', sans-serif; font-size: 9px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }

        /* HERO GRAIN */
        .hero-grain {
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E");
          pointer-events: none; opacity: 0.6;
        }

        /* MENU CARD */
        .menu-card {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid rgba(200,149,90,0.08);
          transition: background 0.3s, transform 0.2s;
          -webkit-tap-highlight-color: transparent;
          background: rgba(255,255,255,0.01);
        }
        .menu-card:active { background: rgba(200,149,90,0.08); }
        
        /* FILTER CHIPS */
        .filter-chip {
          font-family: 'Montserrat', sans-serif; font-size: 10px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          border: 1px solid rgba(200,149,90,0.3); background: rgba(8,6,4,0.6);
          color: rgba(240,230,211,0.6); padding: 10px 16px; border-radius: 30px;
          cursor: pointer; transition: all 0.3s; white-space: nowrap;
          -webkit-tap-highlight-color: transparent; touch-action: manipulation;
          flex-shrink: 0;
        }
        .filter-chip.active { background: linear-gradient(45deg, #c8955a, #a67c45); border-color: transparent; color: #080604; box-shadow: 0 4px 15px rgba(200,149,90,0.3); }
        
        /* Filter container for mobile */
        .filter-scroll {
          display: flex; gap: 10px; padding: 0 24px 32px;
          overflow-x: auto; scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x mandatory;
        }
        .filter-scroll::-webkit-scrollbar { display: none; }
        
        /* Scroll fade indicators */
        .filter-wrapper { position: relative; }
        .filter-wrapper::before, .filter-wrapper::after {
          content: ''; position: absolute; top: 0; bottom: 32px; width: 30px;
          pointer-events: none; z-index: 2;
        }
        .filter-wrapper::before {
          left: 0; background: linear-gradient(to right, #080604 0%, transparent 100%);
        }
        .filter-wrapper::after {
          right: 0; background: linear-gradient(to left, #080604 0%, transparent 100%);
        }

        /* INPUTS */
        .bb-input {
          width: 100%; background: rgba(255,255,255,0.03);
          border: 1px solid rgba(200,149,90,0.15); border-radius: 8px;
          color: #f0e6d3; font-family: 'Montserrat', sans-serif; font-size: 15px;
          padding: 16px; outline: none; transition: all 0.3s;
          -webkit-appearance: none;
        }
        .bb-input:focus { border-color: #d4a373; background: rgba(255,255,255,0.05); box-shadow: 0 0 0 3px rgba(200,149,90,0.1); }
        .bb-input::placeholder { color: rgba(240,230,211,0.22); }
        textarea.bb-input { resize: none; }

        /* CTA BUTTON */
        .btn-cta {
          font-family: 'Montserrat', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.15em; text-transform: uppercase;
          border: 1px solid #d4a373; background: transparent; color: #d4a373; border-radius: 50px;
          padding: 16px 34px; cursor: pointer; transition: all 0.3s;
          text-decoration: none; display: inline-flex; align-items: center; gap: 10px;
          min-height: 48px; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
          position: relative; overflow: hidden;
        }
        .btn-cta:active { transform: scale(0.98); }
        .btn-cta.filled { background: linear-gradient(45deg, #d4a373, #c8955a); border: none; color: #080604; box-shadow: 0 4px 20px rgba(200,149,90,0.4); }
        .btn-cta.full { width: 100%; justify-content: center; }

        /* INFO ROW */
        .info-row {
          display: flex; align-items: center; gap: 16px;
          padding: 20px 0; border-bottom: 1px solid rgba(200,149,90,0.08);
          text-decoration: none; color: inherit; min-height: 60px;
          transition: opacity 0.2s;
        }
        .info-row:active { opacity: 0.7; }
        .info-row:last-child { border-bottom: none; }

        /* SOCIAL BTN */
        .social-btn {
          width: 50px; height: 50px; border: 1px solid rgba(200,149,90,0.2);
          display: flex; align-items: center; justify-content: center;
          color: #d4a373; text-decoration: none; transition: all 0.3s; border-radius: 50%;
          background: rgba(255,255,255,0.03);
          -webkit-tap-highlight-color: transparent; touch-action: manipulation;
        }
        .social-btn:active { background: #d4a373; color: #080604; }

        /* ANIMATIONS */
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        .fu  { animation: fadeUp 1.2s 0s    cubic-bezier(0.16, 1, 0.3, 1) both; }
        .fu2 { animation: fadeUp 1.2s 0.2s  cubic-bezier(0.16, 1, 0.3, 1) both; }
        .fu3 { animation: fadeUp 1.2s 0.4s  cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes rotateSlow { to { transform: rotate(360deg); } }
        .spin { animation: rotateSlow 40s linear infinite; }
        @keyframes pulse { 0%,100%{opacity:0.4; transform:scale(1)} 50%{opacity:0.6; transform:scale(1.05)} }
        .pulse-glow { animation: pulse 4s infinite ease-in-out; }

        /* DESKTOP OVERRIDES */
        @media (min-width: 768px) {
          .bb-header { height: 75px; padding: 0 48px; }
          .d-nav { display: flex !important; gap: 40px; }
          .bottom-nav { display: none !important; }
          .page-body { padding-bottom: 0 !important; }
          .sp { padding-left: 48px !important; padding-right: 48px !important; }
          .menu-grid { display: grid !important; grid-template-columns: 1fr 1fr; gap: 20px; padding: 0 48px !important; }
          .hl-grid { display: grid !important; grid-template-columns: 1fr 1fr; gap: 0; }
          .ct-grid { display: grid !important; grid-template-columns: 1fr 1fr; gap: 56px; }
          .hero-h1 { font-size: clamp(82px, 16vw, 140px) !important; }
          .menu-card { border-radius: 12px; border-bottom: none; margin-bottom: 0; background: rgba(255,255,255,0.02); border: 1px solid rgba(200,149,90,0.05); }
          .menu-card:hover { background: rgba(200,149,90,0.05); transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
          .btn-cta:hover { transform: translateY(-2px); box-shadow: 0 5px 20px rgba(200,149,90,0.3); }
          .social-btn:hover { background: #d4a373; color: #080604; transform: translateY(-2px); }
          .nav-link {
            font-family: 'Montserrat', sans-serif; font-size: 10px; font-weight: 500;
            letter-spacing: 0.2em; text-transform: uppercase;
            color: #f0e6d3; text-decoration: none; position: relative; padding-bottom: 5px; transition: color 0.3s;
          }
          .nav-link::after { content:''; position:absolute; bottom:0; left:0; width:0; height:1px; background:#d4a373; transition:width .35s ease; }
          .nav-link:hover { color: #d4a373; }
          .nav-link:hover::after { width: 100%; }
          .filter-scroll { justify-content: center !important; overflow-x: visible !important; }
          .filter-wrapper::before, .filter-wrapper::after { display: none !important; }
          .filter-chip { padding: 10px 20px !important; font-size: 11px !important; }
        }
      `}</style>

      {/* Cosmic Background Elements */}
      <div className="cosmic-orb orb-1" />
      <div className="cosmic-orb orb-2" />

      {/* ── HEADER ── */}
      <header className={`bb-header${scrolled ? ' scrolled' : ''}`}>
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img 
            src={logoUrl} 
            alt="Downtown Lounge Logo" 
            style={{ height: '42px', width: '42px', borderRadius: '50%', objectFit: 'cover', border: '1px solid rgba(200,149,90,0.4)', boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }} 
          />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: 400, letterSpacing: '0.1em', color: '#f0e6d3' }}>
            Downtown <span style={{ color: '#d4a373' }}>Lounge</span>
          </span>
        </a>
        <nav className="d-nav" style={{ display: 'none' }}>
          {[['#menu','Menu'],['#location','Emplacement'],['#contact','Contact']].map(([href, label]) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </nav>
      </header>

      {/* ── PAGE BODY ── */}
      <div className="page-body" style={{ paddingBottom: '65px' }}>

        {/* ─── HERO ─── */}
        <section id="hero" style={{ position: 'relative', minHeight: '100svh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '80px 24px 48px' }}>
          {/* Background Image */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${heroBgUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />
          {/* Dark overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,6,4,0.75)' }} />
          <div className="star-layer" />
          <div className="hero-grain" />

          {/* Rotating ring text */}
          <div className="spin" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 'min(420px, 95vw)', height: 'min(420px, 95vw)', pointerEvents: 'none' }}>
            <svg viewBox="0 0 360 360" style={{ width: '100%', height: '100%', opacity: 0.15 }}>
              <defs><path id="cp" d="M180,180 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0" /></defs>
              <text style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '11px', letterSpacing: '0.25em', fill: '#d4a373' }}>
                <textPath href="#cp">DOWNTOWN LOUNGE · L'AOUINA & BARDO · TUNIS · EST. 2015 ·&nbsp;</textPath>
              </text>
            </svg>
          </div>

          {/* Central Glow */}
          <div className="pulse-glow" style={{ position: 'absolute', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(200,149,90,0.15) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }} />

          {/* Text content */}
          <div style={{ position: 'relative', textAlign: 'center', zIndex: 1, width: '100%' }}>
            <span className="fu sans" style={{ fontSize: '10px', letterSpacing: '0.5em', textTransform: 'uppercase', color: '#d4a373', fontWeight: 600, display: 'block', marginBottom: '24px', opacity: 0.9 }}>Depuis 2015</span>
            <h1 className="fu2 hero-h1" style={{ fontSize: 'clamp(60px, 18vw, 100px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 0.9, color: '#f0e6d3', marginBottom: '20px', textShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
              Downtown<br /><em style={{ color: '#d4a373', fontStyle: 'italic', fontFamily: "'Cormorant Garamond', serif" }}>Lounge</em>
            </h1>
            <p className="fu3 arabic" style={{ fontSize: '18px', fontWeight: 400, color: '#d4a373', marginBottom: '30px', lineHeight: 1.6, fontStyle: 'italic' }}>
              الدار الكبيرة تلم الناس الكل
            </p>
            <div className="fu3" style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
              <a href="#menu" className="btn-cta filled full" style={{ maxWidth: '300px' }} onClick={() => setActiveTab('menu')}>Explorer le Menu</a>
              <a href="#location" className="btn-cta full" style={{ maxWidth: '300px' }} onClick={() => setActiveTab('location')}>Nous Trouver</a>
            </div>
          </div>

          {/* Scroll cue */}
          <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
             <div style={{ width: '24px', height: '40px', borderRadius: '15px', border: '1px solid rgba(200,149,90,0.4)', position: 'relative', display: 'flex', justifyContent: 'center', paddingTop: '8px' }}>
                <div style={{ width: '4px', height: '8px', borderRadius: '2px', background: '#d4a373', animation: 'scrollBounce 2s infinite' }} />
             </div>
          </div>
          <style>{`@keyframes scrollBounce { 0%, 100% { transform: translateY(0); opacity: 1; } 50% { transform: translateY(10px); opacity: 0.3; } }`}</style>
        </section>

        {/* ─── TICKER STRIP ─── */}
        <div style={{ background: '#d4a373', padding: '14px 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="sans" style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#080604', fontWeight: 700, marginRight: '50px' }}>
              Café & Pâtisserie &nbsp;·&nbsp; Déjeuner Gourmand &nbsp;·&nbsp; Ambiance Lounge &nbsp;·
            </span>
          ))}
        </div>

        {/* ─── ABOUT US ─── */}
        <section id="about" style={{ padding: '60px 24px', position: 'relative' }}>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '32px',
            alignItems: 'center',
          }}>
            {/* Text Section */}
            <div style={{ textAlign: 'center' }}>
              <span className="sans" style={{ 
                fontSize: '10px', 
                fontWeight: 600, 
                letterSpacing: '0.4em', 
                textTransform: 'uppercase', 
                color: '#d4a373', 
                display: 'block', 
                marginBottom: '16px' 
              }}>À Propos</span>
              <h2 style={{ 
                fontSize: 'clamp(36px, 10vw, 52px)', 
                fontWeight: 300, 
                letterSpacing: '0.02em', 
                lineHeight: 1.1, 
                marginBottom: '20px',
                color: '#f0e6d3',
              }}>
                Notre <em style={{ color: '#d4a373', fontStyle: 'italic' }}>Histoire</em>
              </h2>
              <p style={{ 
                fontSize: '16px', 
                fontWeight: 300, 
                color: 'rgba(240,230,211,0.7)', 
                lineHeight: 1.8, 
                marginBottom: '16px',
              }}>
                Depuis 2015, Downtown Lounge accueille ses clients dans une ambiance chaleureuse et conviviale. Notre équipe passionnée prépare chaque plat avec soin pour vous offrir une expérience inoubliable.
              </p>
              <p style={{ 
                fontSize: '16px', 
                fontWeight: 300, 
                color: 'rgba(240,230,211,0.7)', 
                lineHeight: 1.8,
              }}>
                Que vous veniez pour un café rapide, un petit déjeuner copieux, ou une soirée détente entre amis, Downtown Lounge est l'endroit idéal pour savourer des moments de qualité.
              </p>
            </div>
            
            {/* Image Grid */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '12px',
              width: '100%',
              maxWidth: '500px',
            }}>
              <div style={{
                borderRadius: '12px',
                overflow: 'hidden',
                aspectRatio: '1',
              }}>
                <img 
                  src="https://i.ibb.co/5g6PmJ0P/487729754-708048881546747-6201516446898254244-n.jpg"
                  alt="Downtown Lounge"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
              <div style={{
                borderRadius: '12px',
                overflow: 'hidden',
                aspectRatio: '1',
              }}>
                <img 
                  src="https://i.ibb.co/JwzJcVXC/494698584-739304771754491-3819355766911230065-n.jpg"
                  alt="Ambiance"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
              <div style={{
                borderRadius: '12px',
                overflow: 'hidden',
                aspectRatio: '1',
              }}>
                <img 
                  src="https://i.ibb.co/JjtRHvzf/649158412-973482475003385-1407048570529022256-n.jpg"
                  alt="Café"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>
              <div style={{
                borderRadius: '12px',
                overflow: 'hidden',
                aspectRatio: '1',
                background: 'rgba(200,149,90,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '8px',
              }}>
                <span style={{ fontSize: '32px', fontWeight: 300, color: '#d4a373' }}>☕</span>
                <span className="sans" style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(240,230,211,0.6)' }}>Depuis 2015</span>
              </div>
            </div>
          </div>
          
          {/* Desktop styles */}
          <style>{`
            @media (min-width: 768px) {
              #about > div {
                flex-direction: row;
                align-items: center;
                gap: 60px;
                max-width: 1100px;
                margin: 0 auto;
              }
              #about > div > div:first-child {
                flex: 1;
                text-align: left;
              }
              #about > div > div:last-child {
                flex: 1;
                max-width: 450px;
              }
            }
          `}</style>
        </section>

        {/* ─── MENU ─── */}
        <section id="menu" style={{ padding: '80px 0 48px', position: 'relative' }}>
          <div className="sp" style={{ padding: '0 24px', marginBottom: '36px', textAlign: 'center' }}>
            <span className="sans" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#d4a373', display: 'block', marginBottom: '12px' }}>Nos Offres</span>
            <h2 style={{ fontSize: 'clamp(44px, 12vw, 68px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1, marginBottom: '24px' }}>Menu</h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '30px' }}>
              <div style={{ width: '40px', height: '1px', background: 'rgba(200,149,90,0.3)' }} />
              <Star size={12} color="#d4a373" style={{ marginTop: '-5px' }} />
              <div style={{ width: '40px', height: '1px', background: 'rgba(200,149,90,0.3)' }} />
            </div>
          </div>

          {/* Filter chips */}
          <div className="filter-wrapper">
            <div className="filter-scroll" style={{ justifyContent: 'flex-start' }}>
              {[
                ['all','Tout'],
                ['petitdej','Petit Déj'],
                ['desserts','Desserts'],
                ['sweet','Sucré'],
                ['cafes','Cafés'],
                ['hotcoffee','Chaud'],
                ['coldcoffee','Froid'],
                ['jus','Jus'],
                ['mojitos','Mojitos'],
                ['sale','Salé'],
                ['bowls','Bowls']
              ].map(([val, label]) => (
                <button key={val} className={`filter-chip${activeFilter === val ? ' active' : ''}`} onClick={() => setActiveFilter(val)} style={{ scrollSnapAlign: 'start' }}>{label}</button>
              ))}
            </div>
          </div>

          {/* Menu items */}
          <div className="menu-grid sp" style={{ padding: '0 24px' }}>
            {filtered.map(item => (
              <div key={item.name} className="menu-card">
                <div style={{ flex: 1, paddingRight: '20px' }}>
                  <p style={{ fontSize: '22px', fontWeight: 400, color: '#f0e6d3', marginBottom: '6px', letterSpacing: '0.01em' }}>{item.name}</p>
                  <p className="sans" style={{ fontSize: '12px', color: 'rgba(240,230,211,0.45)', letterSpacing: '0.02em', lineHeight: 1.5 }}>{item.description}</p>
                </div>
                <span className="sans" style={{ fontSize: '15px', fontWeight: 600, color: '#d4a373', flexShrink: 0, background: 'rgba(200,149,90,0.1)', padding: '4px 10px', borderRadius: '4px' }}>{item.price}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ─── QUOTE ─── */}
        <div style={{ background: 'linear-gradient(180deg, rgba(200,149,90,0.03) 0%, transparent 100%)', borderTop: '1px solid rgba(200,149,90,0.08)', padding: '70px 32px', textAlign: 'center', position: 'relative' }}>
           <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', width: '6px', height: '6px', background: '#d4a373', borderRadius: '50%' }} />
          <p className="arabic" style={{ fontSize: 'clamp(22px, 6vw, 36px)', fontWeight: 300, color: 'rgba(240,230,211,0.85)', lineHeight: 1.5, letterSpacing: '0.02em', maxWidth: '600px', margin: '0 auto' }}>
            "الدار الكبيرة تلم الناس الكل"
          </p>
          <p className="sans" style={{ marginTop: '20px', fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#d4a373', fontWeight: 600 }}>— Downtown Lounge</p>
        </div>

        {/* ─── LOCATIONS ─── */}
        <section id="location" style={{ padding: '80px 0 48px' }}>
          <div className="sp" style={{ padding: '0 24px', marginBottom: '36px', textAlign: 'center' }}>
            <span className="sans" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#d4a373', display: 'block', marginBottom: '12px' }}>Nous Trouver</span>
            <h2 style={{ fontSize: 'clamp(44px, 12vw, 68px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1 }}>Nos Emplacements</h2>
          </div>

          <div style={{ padding: '0 24px' }}>
            {locations.map((loc, idx) => (
              <div key={idx} style={{ 
                marginBottom: '40px', 
                padding: '24px', 
                borderRadius: '12px', 
                background: 'rgba(200,149,90,0.03)', 
                border: '1px solid rgba(200,149,90,0.08)' 
              }}>
                <h3 style={{ 
                  fontSize: '24px', 
                  fontWeight: 400, 
                  color: '#d4a373', 
                  marginBottom: '16px',
                  letterSpacing: '0.02em' 
                }}>
                  {loc.name}
                </h3>
                <div className="info-row">
                  <MapPin size={20} color="#d4a373" style={{ flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '15px', color: '#f0e6d3', marginBottom: '4px' }}>Adresse</p>
                    <p className="sans" style={{ fontSize: '13px', color: 'rgba(240,230,211,0.5)' }}>{loc.address}</p>
                  </div>
                </div>
                <div className="info-row" style={{ borderBottom: 'none' }}>
                  <Phone size={20} color="#d4a373" style={{ flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '15px', color: '#f0e6d3', marginBottom: '4px' }}>{loc.phone}</p>
                    <p className="sans" style={{ fontSize: '13px', color: 'rgba(240,230,211,0.5)' }}>Téléphone</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── FOOTER ── */}
        <footer style={{ 
          padding: '40px 24px 80px', 
          textAlign: 'center',
          borderTop: '1px solid rgba(200,149,90,0.08)' 
        }}>
          <p className="sans" style={{ 
            fontSize: '10px', 
            letterSpacing: '0.2em', 
            textTransform: 'uppercase', 
            color: 'rgba(240,230,211,0.4)', 
            marginBottom: '16px' 
          }}>
            © 2024 Downtown Lounge · Tous droits réservés
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a href="#" className="social-btn" aria-label="Facebook">
              <Share2 size={20} />
            </a>
            <a href="#" className="social-btn" aria-label="Instagram">
              <Link2 size={20} />
            </a>
          </div>
        </footer>

        {/* ─── BOTTOM NAV ── */}
        <nav className="bottom-nav">
          {[
            { id: 'home', label: 'Accueil', icon: HomeIcon },
            { id: 'menu', label: 'Menu', icon: Coffee },
            { id: 'location', label: 'Lieux', icon: MapPin },
          ].map((item) => (
            <button
              key={item.id}
              className={`bnav-btn${activeTab === item.id ? ' active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                if (item.id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
                else if (item.id === 'menu') document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                else if (item.id === 'location') document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <item.icon size={20} />
              <span className="bnav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
