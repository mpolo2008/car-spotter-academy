import React, { useState, useEffect } from 'react';
import { Search, Info, X, Compass, Activity, ShieldCheck, FlameKindling, DollarSign, Calendar } from 'lucide-react';
import { playSound } from '../utils/audio';

export default function Catalog({ cars }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeBrand, setActiveBrand] = useState('All');
  const [selectedCar, setSelectedCar] = useState(null);
  const [wikiImages, setWikiImages] = useState([]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  // Extract all unique brands for filter buttons
  const brands = ['All', ...Array.from(new Set(cars.map(c => c.make)))];
  const categories = ['All', 'Supercars', 'Hypercars', 'JDM Legends', 'Classic Icons'];

  // Query Wikipedia API for authentic images when a car spotlight is opened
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
              // Highly strict filters to extract ONLY gorgeous photos of the actual car!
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

            // Combine with initial high-res Wikimedia fallbacks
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

  // Filter cars based on search, category, and brand
  const filteredCars = cars.filter(car => {
    const matchesSearch = 
      car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.spottingFeatures.some(f => f.toLowerCase().includes(searchTerm.toLowerCase()));
      
    const matchesCategory = activeCategory === 'All' || car.category === activeCategory;
    const matchesBrand = activeBrand === 'All' || car.make === activeBrand;
    
    return matchesSearch && matchesCategory && matchesBrand;
  });

  const handleOpenSpotlight = (car) => {
    playSound.click();
    setSelectedCar(car);
  };

  const handleCloseSpotlight = () => {
    playSound.click();
    setSelectedCar(null);
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <header className="catalog-header">
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #fff, #00E5FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Spotter Directory
          </h1>
          <p style={{ color: 'hsl(var(--text-secondary))' }}>
            Explore specifications, spotting keys, and telemetry on {cars.length} absolute automotive legends.
          </p>
        </div>

        {/* Dynamic Search Box */}
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search make, model, wing, headlights..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {/* Category Pills & Brand Selector */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em', fontWeight: 700 }}>
            Class:
          </span>
          <div className="filter-pills">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => { playSound.click(); setActiveCategory(cat); }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'hsl(var(--text-muted))', letterSpacing: '0.05em', fontWeight: 700 }}>
            Brand:
          </span>
          <div className="filter-pills" style={{ maxHeight: '120px', overflowY: 'auto', paddingRight: '0.5rem' }}>
            {brands.map(brand => (
              <button 
                key={brand} 
                className={`filter-pill ${activeBrand === brand ? 'active' : ''}`}
                onClick={() => { playSound.click(); setActiveBrand(brand); }}
                style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '1.5rem', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
        Showing {filteredCars.length} of {cars.length} cars matched
      </p>

      {/* Responsive Grid */}
      <div className="car-grid">
        {filteredCars.map(car => (
          <div key={car.id} className="car-card" onClick={() => handleOpenSpotlight(car)}>
            <div className="car-card-img-wrapper">
              <img src={car.heroImage} alt={car.model} className="car-card-img" />
              <div className="car-card-overlay"></div>
              <span className="car-card-category">{car.category}</span>
            </div>
            
            <div className="car-card-body">
              <span className="car-card-make">{car.make}</span>
              <h3 className="car-card-title">{car.model}</h3>
              <p className="car-card-desc">{car.description}</p>
              
              <div className="car-card-footer">
                <span className="car-card-year">Est. {car.year}</span>
                <span className="car-card-price">{car.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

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
                      <span className="telemetry-label">
                        <DollarSign size={10} style={{ display: 'inline', marginRight: '2px' }} /> Est. Value
                      </span>
                      <span className="telemetry-value" style={{ color: '#39FF14' }}>{selectedCar.price}</span>
                    </div>
                    <div className="telemetry-item">
                      <span className="telemetry-label">
                        <Calendar size={10} style={{ display: 'inline', marginRight: '2px' }} /> Generation
                      </span>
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
