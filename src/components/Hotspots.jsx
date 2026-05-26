import React, { useState, useEffect } from 'react';
import { Compass, ShieldCheck, Activity, DollarSign, Calendar, Globe, Trophy, Info, X } from 'lucide-react';
import { playSound } from '../utils/audio';

export default function Hotspots({ cars, onStartCustomGame }) {
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [wikiImages, setWikiImages] = useState([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const hotspots = [
    {
      id: "switzerland",
      name: "Switzerland",
      flag: "🇨🇭",
      location: "Geneva, St. Moritz & Grimsel Pass",
      vibe: "Mountain Pass Slayers & Alpine Cruisers",
      description: "Home of ultra-wealthy Alpine tourists, sheer mountain passes, and snowy hairpins. High-end all-wheel-drive (AWD) supercars and extreme performance wagons dominate the Swiss scene due to the Alpine climate and supreme road-trip geography.",
      carSelectors: [
        {
          make: "Porsche",
          model: "911 Turbo S (992)",
          query: (c) => c.make === "Porsche" && c.model.includes("Turbo S"),
          likelihood: 98,
          badge: "Extremely Common",
          reason: "The ultimate everyday Swiss pass-slayer. Combines extreme all-weather AWD traction with physics-defying acceleration."
        },
        {
          make: "Audi",
          model: "RS6 Avant (C8)",
          query: (c) => c.make === "Audi" && c.model.includes("RS6"),
          likelihood: 95,
          badge: "Extremely Common",
          reason: "Often called the unofficial 'national car' of Switzerland. The ultra-fast, widebody family cruiser of choice for St. Moritz ski trips."
        },
        {
          make: "Porsche",
          model: "Cayenne Turbo GT",
          query: (c) => c.make === "Porsche" && c.model.includes("Cayenne"),
          likelihood: 88,
          badge: "Very Common",
          reason: "The absolute peak of performance SUVs. Slices through snowy Swiss roads and highway commutes with sports-car agility."
        },
        {
          make: "Ferrari",
          model: "Roma",
          query: (c) => c.make === "Ferrari" && c.model.includes("Roma"),
          likelihood: 72,
          badge: "Common",
          reason: "Understated, elegant Italian design that blends beautifully into the sophisticated streets of Zurich and Geneva."
        },
        {
          make: "Aston Martin",
          model: "DBS Superleggera",
          query: (c) => c.make === "Aston Martin" && c.model.includes("DBS Superleggera"),
          likelihood: 68,
          badge: "Common",
          reason: "A front-engine V12 grand tourer built to swallow long European highway distances between Geneva and London effortlessly."
        },
        {
          make: "Bugatti",
          model: "Chiron",
          query: (c) => c.make === "Bugatti" && c.model.includes("Chiron"),
          likelihood: 25,
          badge: "Rare",
          reason: "An ultra-wealth symbol occasionally spotted parked in front of high-end lakeside luxury hotels in Geneva."
        }
      ]
    },
    {
      id: "monaco",
      name: "Monaco",
      flag: "🇲🇨",
      location: "Monte Carlo Casino Square",
      vibe: "Casino Valet Royalty & Hypercar Valleys",
      description: "The hypercar capital of the world. Monte Carlo's Casino Square is a constant high-end valet runway where multi-million dollar holy trinity hypercars and limited editions are the standard benchmark.",
      carSelectors: [
        {
          make: "Bugatti",
          model: "Chiron",
          query: (c) => c.make === "Bugatti" && c.model.includes("Chiron"),
          likelihood: 96,
          badge: "Extremely Common",
          reason: "The ultimate symbol of French hypercar prestige, almost permanently parked directly in front of the Monte Carlo Casino."
        },
        {
          make: "Ferrari",
          model: "LaFerrari",
          query: (c) => c.make === "Ferrari" && c.model.includes("LaFerrari"),
          likelihood: 85,
          badge: "Very Common",
          reason: "The hybrid V12 crown jewel of the Holy Trinity. A staple centerpiece in Monaco's extreme wealth valet circles."
        },
        {
          make: "McLaren",
          model: "P1",
          query: (c) => c.make === "McLaren" && c.model.includes("P1"),
          likelihood: 78,
          badge: "Very Common",
          reason: "A legendary British hypercar that frequently roars through the Monte Carlo F1 tunnel with active high wing downforce."
        },
        {
          make: "Porsche",
          model: "918 Spyder",
          query: (c) => c.make === "Porsche" && c.model.includes("918"),
          likelihood: 75,
          badge: "Common",
          reason: "Porsche's hyper-hybrid technological tour-de-force, combining silent electric cruising with a roaring V8 pass."
        },
        {
          make: "Pagani",
          model: "Huayra Roadster BC",
          query: (c) => c.make === "Pagani" && c.model.includes("Huayra"),
          likelihood: 55,
          badge: "Rare",
          reason: "A hand-crafted Italian rolling sculpture made of carbo-titanium. Attracts massive crowds of spotters in Casino Square."
        },
        {
          make: "Koenigsegg",
          model: "Jesko",
          query: (c) => c.make === "Koenigsegg" && c.model.includes("Jesko"),
          likelihood: 35,
          badge: "Ultra Rare",
          reason: "Swedish megacar royalty. Its extreme top-mounted wing and unique synchro-helix doors draw absolute crowds."
        }
      ]
    },
    {
      id: "uae",
      name: "United Arab Emirates",
      flag: "🇦🇪",
      location: "Dubai Marina & Palm Jumeirah",
      vibe: "Desert Mega-SUVs & High-Spec Wraps",
      description: "Dubai's car scene is defined by extreme scale, high-spec custom wraps, hyper-SUVs navigating multi-lane highways, and a legendary collection of high-horsepower sports cars patrolling modern marine boulevards.",
      carSelectors: [
        {
          make: "Lamborghini",
          model: "Urus Performante",
          query: (c) => c.make === "Lamborghini" && c.model.includes("Urus"),
          likelihood: 99,
          badge: "Extremely Common",
          reason: "The absolute sovereign king of Dubai Marina. Cruising JBR in a roaring twin-turbo Urus is a standard lifestyle."
        },
        {
          make: "Mercedes-AMG",
          model: "E63 S (W213)",
          query: (c) => c.make === "Mercedes-Benz" && c.model.includes("E-Class") || c.make === "Mercedes-AMG" && c.model.includes("E63"),
          likelihood: 90,
          badge: "Very Common",
          reason: "A super-sedan powerhouse offering ultimate executive highway presence across high-speed UAE travel."
        },
        {
          make: "Lamborghini",
          model: "Aventador SV",
          query: (c) => c.make === "Lamborghini" && c.model.includes("Aventador"),
          likelihood: 82,
          badge: "Common",
          reason: "Aggressive, high-spec V12s that love to rev-battle and cruise the massive highways of Dubai under flashing city lights."
        },
        {
          make: "Bugatti",
          model: "Veyron 16.4 Super Sport",
          query: (c) => c.make === "Bugatti" && c.model.includes("Veyron"),
          likelihood: 60,
          badge: "Common",
          reason: "A legendary hypercar that made global history, highly popular in UAE collection vaults and famous for police decals."
        },
        {
          make: "Lykan",
          model: "HyperSport",
          query: (c) => c.make === "W Motors" && c.model.includes("Lykan"),
          likelihood: 40,
          badge: "Rare",
          reason: "The legendary Middle-Eastern hypercar, famously associated with the elite Dubai Police fleet of supercars."
        },
        {
          make: "Rimac",
          model: "Nevera",
          query: (c) => c.make === "Rimac" && c.model.includes("Nevera"),
          likelihood: 20,
          badge: "Ultra Rare",
          reason: "The silent, lightning-fast 1,914 HP electric drag-stripper representing the absolute peak of modern Dubai tech luxury."
        }
      ]
    },
    {
      id: "japan",
      name: "Japan",
      flag: "🇯🇵",
      location: "Tokyo Daikoku PA & Shinjuku",
      vibe: "Daikoku Tuners & Neon-Glowing Supercars",
      description: "The home of JDM tuning culture. Tokyo's legendary Daikoku Parking Area is a Friday-night wonderland where clean Skyline GT-Rs, high-revving rotary RX-7s, and pristine Supras sit alongside flashing custom Lamborghinis.",
      carSelectors: [
        {
          make: "Nissan",
          model: "Skyline GT-R (R34)",
          query: (c) => c.make === "Nissan" && c.model.includes("Skyline GT-R") && c.model.includes("R34"),
          likelihood: 95,
          badge: "Extremely Common",
          reason: "The absolute holy grail of JDM culture, regularly gathered in pristine tuner specs at Daikoku PA."
        },
        {
          make: "Toyota",
          model: "Supra Turbo (Mk4)",
          query: (c) => c.make === "Toyota" && c.model.includes("Supra Turbo"),
          likelihood: 92,
          badge: "Extremely Common",
          reason: "A straight-six icon of tuner performance that dominates local highway runs and car meets."
        },
        {
          make: "Mazda",
          model: "RX-7 (FD)",
          query: (c) => c.make === "Mazda" && c.model.includes("RX-7") && c.model.includes("FD"),
          likelihood: 88,
          badge: "Very Common",
          reason: "Mazda's rotary masterpiece, celebrated for its lightweight balance and iconic exhaust redline."
        },
        {
          make: "Honda",
          model: "NSX (NA1)",
          query: (c) => c.make === "Honda" && c.model.includes("NSX") && c.model.includes("NA1"),
          likelihood: 76,
          badge: "Common",
          reason: "The classic Senna-refined mid-engine VTEC classic, revered for its analog steering and reliability."
        },
        {
          make: "Lamborghini",
          model: "Aventador SV",
          query: (c) => c.make === "Lamborghini" && c.model.includes("Aventador"),
          likelihood: 70,
          badge: "Common",
          reason: "Tokyo's custom V12 scene features flashing neon lights, custom chrome wraps, and booming exhaust pipes."
        },
        {
          make: "Porsche",
          model: "911 GT3 (992)",
          query: (c) => c.make === "Porsche" && c.model.includes("GT3") && c.model.includes("992"),
          likelihood: 68,
          badge: "Common",
          reason: "Highly popular among Tokyo's metropolitan loop (C1) pass runners for high-revving direct feedback."
        }
      ]
    },
    {
      id: "uk",
      name: "United Kingdom",
      flag: "🇬🇧",
      location: "London Knightsbridge",
      vibe: "Knightsbridge Summer Supercar Season",
      description: "Every summer, London's Sloane Street and Harrods valet bays transform into a roaring parade. Wealthy international car owners fly in extreme hypercars and bespoke V12 supercars, echoing through narrow brick residential streets.",
      carSelectors: [
        {
          make: "Lamborghini",
          model: "Aventador SV",
          query: (c) => c.make === "Lamborghini" && c.model.includes("Aventador"),
          likelihood: 92,
          badge: "Extremely Common",
          reason: "Its thunderous V12 roar bouncing off Belgravia brick walls is the defining sound of London's summer supercar season."
        },
        {
          make: "Ferrari",
          model: "488 Pista",
          query: (c) => c.make === "Ferrari" && c.model.includes("Pista"),
          likelihood: 88,
          badge: "Very Common",
          reason: "The track-focused V8 special edition of choice for elite London spotters. Seen daily around Knightsbridge hotels."
        },
        {
          make: "McLaren",
          model: "720S Coupe",
          query: (c) => c.make === "McLaren" && c.model.includes("720S"),
          likelihood: 85,
          badge: "Very Common",
          reason: "McLaren's local pride. The visual speed king of London streets, utilizing carbon monocoque doors to attract crowds."
        },
        {
          make: "Aston Martin",
          model: "DBS Superleggera",
          query: (c) => c.make === "Aston Martin" && c.model.includes("DBS Superleggera"),
          likelihood: 78,
          badge: "Common",
          reason: "British grand touring majesty. The ultimate refined V12 package seen cruising past luxury shops in Mayfair."
        },
        {
          make: "Bugatti",
          model: "Chiron",
          query: (c) => c.make === "Bugatti" && c.model.includes("Chiron"),
          likelihood: 42,
          badge: "Rare",
          reason: "Bespoke Chiron editions flown in from the Middle East for London's summer season, causing absolute traffic stops."
        }
      ]
    },
    {
      id: "usa",
      name: "United States",
      flag: "🇺🇸",
      location: "Los Angeles Beverly Hills & Malibu",
      vibe: "Sun-Drenched Boulevards & High-Power EVs",
      description: "Southern California's car culture is legendary. Beverly Hills boulevards and Malibu's Pacific Coast Highway feature sun-drenched convertibles, silent hyper-EVs, and high-performance SUVs carving sweeping canyon hairpins.",
      carSelectors: [
        {
          make: "Tesla",
          model: "Model S Plaid",
          query: (c) => c.make === "Tesla" && c.model.includes("Model S"),
          likelihood: 98,
          badge: "Extremely Common",
          reason: "LA's silent daily dragstrip rocket. Dominates highway commuting and silent street stoplight pulls."
        },
        {
          make: "Lamborghini",
          model: "Urus Performante",
          query: (c) => c.make === "Lamborghini" && c.model.includes("Urus"),
          likelihood: 95,
          badge: "Extremely Common",
          reason: "The ultimate Beverly Hills status symbol. The high-performance family transport of choice for SoCal celebrities."
        },
        {
          make: "Porsche",
          model: "718 Boxster Spyder",
          query: (c) => c.make === "Porsche" && c.model.includes("Boxster Spyder"),
          likelihood: 86,
          badge: "Very Common",
          reason: "An open-top convertible naturally aspirated purist cruiser built for Pacific Coast Highway canyon carving."
        },
        {
          make: "Ferrari",
          model: "Roma",
          query: (c) => c.make === "Ferrari" && c.model.includes("Roma"),
          likelihood: 80,
          badge: "Common",
          reason: "Understated, gorgeous lines designed to cruise down Sunset Boulevard and Rodeo Drive under the California sun."
        },
        {
          make: "Chevrolet",
          model: "Corvette Z06 (C8)",
          query: (c) => c.make === "Chevrolet" && c.model.includes("Corvette Z06") && c.model.includes("C8"),
          likelihood: 78,
          badge: "Common",
          reason: "America's high-performance mid-engine flat-plane V8 marvel, highly popular in Malibu canyon meets."
        }
      ]
    }
  ];

  // Resolve matching cars dynamically from database
  const getHotspotCars = (hotspot) => {
    return hotspot.carSelectors
      .map(sel => {
        const matchedCar = cars.find(sel.query);
        if (matchedCar) {
          return {
            ...matchedCar,
            likelihood: sel.likelihood,
            badge: sel.badge,
            reason: sel.reason
          };
        }
        return null;
      })
      .filter(c => c !== null);
  };

  // Query Wikipedia API for gallery images when modal opens
  useEffect(() => {
    if (selectedCar) {
      setWikiImages([]);
      setActiveSlideIndex(0);
      
      const fetchWikiImages = async () => {
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=images&titles=${encodeURIComponent(selectedCar.wikiTitle)}&prop=imageinfo&iiprop=url&format=json&formatversion=2&origin=*`;
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          const data = await res.json();
          if (data.query && data.query.pages) {
            const urls = data.query.pages
              .map(page => page.imageinfo && page.imageinfo[0] ? page.imageinfo[0].url : null)
              .filter(u => u !== null)
              .filter(u => {
                const low = u.toLowerCase();
                const isJpg = low.endsWith('.jpg') || low.endsWith('.jpeg') || low.endsWith('.png');
                const isTrash = low.includes('logo') || low.includes('flag') || low.includes('map') || 
                                low.includes('icon') || low.includes('svg') || low.includes('stub') || 
                                low.includes('symbol') || low.includes('edit') || low.includes('infobox') ||
                                low.includes('license') || low.includes('sign') || low.includes('drawing') ||
                                low.includes('silhouette');
                return isJpg && !isTrash;
              });

            const combined = Array.from(new Set([
              selectedCar.heroImage,
              ...selectedCar.fallbackImages,
              ...urls
            ]));
            setWikiImages(combined);
          } else {
            setWikiImages([selectedCar.heroImage, ...selectedCar.fallbackImages]);
          }
        } catch (err) {
          console.error("Wikipedia image fetch failed:", err);
          setWikiImages([selectedCar.heroImage, ...selectedCar.fallbackImages]);
        }
      };

      fetchWikiImages();
    }
  }, [selectedCar]);

  const handleOpenSpotlight = (car) => {
    playSound.click();
    setSelectedCar(car);
  };

  const handleCloseSpotlight = () => {
    playSound.click();
    setSelectedCar(null);
  };

  const handleStartHotspotQuiz = (hotspot) => {
    playSound.success();
    const quizCars = getHotspotCars(hotspot);
    onStartCustomGame(quizCars);
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      {!activeHotspot ? (
        <div>
          {/* Main Select View */}
          <header className="catalog-header" style={{ marginBottom: '3rem' }}>
            <div>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #39FF14)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Global Spotting Hotspots
              </h1>
              <p style={{ color: 'hsl(var(--text-secondary))' }}>
                Where are you travelling? Select a country to master the localized high-end car scene!
              </p>
            </div>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
            {hotspots.map(hotspot => (
              <div 
                key={hotspot.id} 
                className="glass-card green-accent" 
                style={{ 
                  cursor: 'pointer', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justifyContent: 'space-between',
                  padding: '2rem',
                  border: '1px solid hsl(var(--border-glass))',
                  transition: 'transform 0.3s ease, border-color 0.3s ease',
                  background: 'linear-gradient(135deg, rgba(20,20,25,0.8), rgba(10,10,12,0.95))'
                }}
                onClick={() => { playSound.click(); setActiveHotspot(hotspot); }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = 'hsla(var(--neon-green-hsl), 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'hsl(var(--border-glass))';
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontSize: '2.25rem' }}>{hotspot.flag}</span>
                      <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff' }}>{hotspot.name}</h2>
                    </div>
                    <Globe size={24} style={{ color: 'hsl(var(--text-muted))' }} />
                  </div>
                  
                  <span style={{ display: 'inline-block', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#39FF14', background: 'rgba(57,255,20,0.1)', padding: '0.25rem 0.75rem', borderRadius: '4px', marginBottom: '1rem', fontWeight: 700 }}>
                    {hotspot.vibe}
                  </span>
                  
                  <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {hotspot.description.substring(0, 140)}...
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#39FF14', fontWeight: 700, fontSize: '0.9rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.25rem', marginTop: '1rem' }}>
                  <span>Explore Spotter Guide</span>
                  <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          {/* Active Hotspot View */}
          <button 
            className="filter-pill" 
            style={{ marginBottom: '2rem' }}
            onClick={() => { playSound.click(); setActiveHotspot(null); }}
          >
            ← Back to Global Hotspots
          </button>

          <header className="catalog-header" style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ maxWidth: '700px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '3rem' }}>{activeHotspot.flag}</span>
                <div>
                  <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff' }}>{activeHotspot.name} Spotting Guide</h1>
                  <span style={{ fontSize: '0.9rem', color: 'hsl(var(--text-muted))', fontFamily: 'var(--font-mono)' }}>📍 {activeHotspot.location}</span>
                </div>
              </div>
              <p style={{ color: 'hsl(var(--text-secondary))', lineHeight: '1.6', fontSize: '1.05rem' }}>
                {activeHotspot.description}
              </p>
            </div>

            {/* Launch Hotspot Quiz */}
            <div className="glass-card green-accent" style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(57,255,20,0.05)', border: '1px dashed #39FF14' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Trophy size={20} style={{ color: '#39FF14' }} />
                <span style={{ fontWeight: 800, color: '#fff' }}>Hotspot Challenge</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', maxWidth: '240px' }}>
                Test your skills with a specialized spotting quiz consisting strictly of cars likely to be seen in {activeHotspot.name}!
              </p>
              <button 
                className="filter-pill active" 
                style={{ background: '#39FF14', color: '#000', fontWeight: 800, display: 'flex', gap: '0.5rem', justifyContent: 'center' }}
                onClick={() => handleStartHotspotQuiz(activeHotspot)}
              >
                <Trophy size={16} />
                <span>Play {activeHotspot.name} Quiz</span>
              </button>
            </div>
          </header>

          {/* Likely Spotted Cars Grid */}
          <h2 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Likely Spotted Vehicles ({getHotspotCars(activeHotspot).length})
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {getHotspotCars(activeHotspot).map(car => (
              <div 
                key={car.id} 
                className="glass-card" 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '300px 1fr', 
                  gap: '2.5rem', 
                  padding: '2.5rem', 
                  alignItems: 'center',
                  background: 'linear-gradient(90deg, rgba(20,20,25,0.6), rgba(10,10,12,0.9))',
                  border: '1px solid hsl(var(--border-glass))'
                }}
              >
                {/* Car Hero Image */}
                <div 
                  style={{ 
                    width: '100%', 
                    height: '180px', 
                    borderRadius: '8px', 
                    overflow: 'hidden', 
                    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                    position: 'relative'
                  }}
                >
                  <img 
                    src={car.heroImage} 
                    alt={car.model} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.75)', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.75rem', color: '#00E5FF', fontFamily: 'var(--font-mono)' }}>
                    {car.category}
                  </div>
                </div>

                {/* Spotting Metadata */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                      <span style={{ fontSize: '0.9rem', color: 'hsl(var(--text-muted))', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{car.make}</span>
                      <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', marginTop: '0.25rem' }}>{car.model}</h3>
                    </div>

                    {/* Likelihood Gauge */}
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'hsl(var(--text-secondary))', letterSpacing: '0.05em' }}>
                        Spotting Likelihood
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <span style={{ fontWeight: 800, color: car.likelihood > 90 ? '#39FF14' : car.likelihood > 60 ? '#FF6700' : '#00E5FF', fontSize: '1.1rem' }}>
                          {car.likelihood}%
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'hsl(var(--text-muted))', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                          {car.badge}
                        </span>
                      </div>
                      <div style={{ width: '160px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden', marginTop: '0.25rem' }}>
                        <div 
                          style={{ 
                            height: '100%', 
                            width: `${car.likelihood}%`, 
                            background: car.likelihood > 90 ? '#39FF14' : car.likelihood > 60 ? '#FF6700' : '#00E5FF',
                            boxShadow: `0 0 8px ${car.likelihood > 90 ? '#39FF14' : car.likelihood > 60 ? '#FF6700' : '#00E5FF'}`
                          }} 
                        />
                      </div>
                    </div>
                  </div>

                  <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '1.05rem', lineHeight: '1.6', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '6px', borderLeft: '3px solid #39FF14' }}>
                    <strong>Why you'll spot it:</strong> {car.reason}
                  </p>

                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                    <button 
                      className="filter-pill active" 
                      style={{ background: 'rgba(0,229,255,0.1)', color: '#00E5FF', borderColor: '#00E5FF' }}
                      onClick={() => handleOpenSpotlight(car)}
                    >
                      <Info size={16} style={{ display: 'inline', marginRight: '6px' }} />
                      Inspect Spotting Keys & Telemetry
                    </button>
                    
                    <span style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', fontFamily: 'var(--font-mono)' }}>
                      V-Max: {car.specs.topSpeed} | 0-60: {car.specs.zeroToSixty} | Value: {car.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Spotlight Details Modal */}
      {selectedCar && (
        <div className="modal-overlay" onClick={handleCloseSpotlight}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseSpotlight}>
              <X size={20} />
            </button>

            {/* Slider / Image Gallery */}
            <div className="spotlight-carousel">
              {wikiImages.length > 0 ? (
                <img 
                  src={wikiImages[activeSlideIndex]} 
                  alt={selectedCar.model} 
                  className="spotlight-slide" 
                />
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: '#0b0b0d', color: 'hsl(var(--text-muted))' }}>
                  Loading high-fidelity slide deck...
                </div>
              )}
              
              {/* Dot Indicators */}
              <div className="carousel-nav">
                {wikiImages.slice(0, 10).map((_, index) => (
                  <button 
                    key={index} 
                    className={`carousel-dot ${activeSlideIndex === index ? 'active' : ''}`}
                    onClick={() => { playSound.click(); setActiveSlideIndex(index); }}
                  />
                ))}
              </div>
            </div>

            <div className="spotlight-body">
              {/* Header Title Block */}
              <div className="spotlight-meta">
                <div>
                  <span className="spotlight-badge">{selectedCar.category}</span>
                  <h1 style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '0.25rem' }}>
                    {selectedCar.make}
                  </h1>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 600, color: 'hsl(var(--text-secondary))' }}>
                    {selectedCar.model}
                  </h2>
                </div>
              </div>

              {/* 2-Column Specs and Spotters Guide */}
              <div className="spotlight-grid">
                {/* Spotting Guide */}
                <div>
                  <h3 className="spotlight-section-title">
                    <Compass size={18} style={{ color: '#00E5FF' }} />
                    <span>Spotter's Recognition Guide</span>
                  </h3>
                  <div className="spotting-guide-list">
                    {selectedCar.spottingFeatures.map((feat, i) => (
                      <div key={i} className="spotting-guide-item">
                        <div className="spotting-guide-num">{i + 1}</div>
                        <div className="spotting-guide-text">
                          {feat}
                        </div>
                      </div>
                    ))}
                  </div>

                  <h3 className="spotlight-section-title">
                    <ShieldCheck size={18} style={{ color: '#39FF14' }} />
                    <span>Academy Fact Sheet</span>
                  </h3>
                  <ul style={{ paddingLeft: '1.25rem', color: 'hsl(var(--text-secondary))', lineHeight: '1.6', fontSize: '0.95rem' }}>
                    {selectedCar.funFacts.map((fact, i) => (
                      <li key={i} style={{ marginBottom: '0.75rem' }}>
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Telemetry Panel */}
                <div>
                  <h3 className="spotlight-section-title">
                    <Activity size={18} style={{ color: '#FF6700' }} />
                    <span>Tech Telemetry</span>
                  </h3>
                  <div className="telemetry-grid">
                    <div className="telemetry-item">
                      <span className="telemetry-label">Est. Value</span>
                      <span className="telemetry-value" style={{ color: '#39FF14' }}>{selectedCar.price}</span>
                    </div>
                    <div className="telemetry-item">
                      <span className="telemetry-label">Generation</span>
                      <span className="telemetry-value">{selectedCar.year}</span>
                    </div>
                    <div className="telemetry-item">
                      <span className="telemetry-label">Engine Block</span>
                      <span className="telemetry-value">{selectedCar.specs.engine}</span>
                    </div>
                    <div className="telemetry-item">
                      <span className="telemetry-label">Net Power</span>
                      <span className="telemetry-value">{selectedCar.specs.hp} hp</span>
                    </div>
                    <div className="telemetry-item" style={{ borderBottom: 'none' }}>
                      <span className="telemetry-label">0-60 mph</span>
                      <span className="telemetry-value" style={{ color: '#FF6700' }}>{selectedCar.specs.zeroToSixty}</span>
                    </div>
                    <div className="telemetry-item" style={{ borderBottom: 'none' }}>
                      <span className="telemetry-label">V-Max Speed</span>
                      <span className="telemetry-value" style={{ color: '#00E5FF' }}>{selectedCar.specs.topSpeed}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
