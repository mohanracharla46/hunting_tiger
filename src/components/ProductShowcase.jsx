import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { AgarbattiIcon, MosquitoBatIcon, CoilIcon } from './CustomIcons';

function ProductCard({ prod, isSingle }) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);

  const current = prod.variants ? prod.variants[selectedVariantIndex] : prod;
  const currentBadge = current.badge || prod.badge;
  const currentWarranty = current.warranty || prod.warranty;
  const currentStat = current.stat || prod.stat;
  const currentName = current.name || prod.name;
  const currentMrp = current.mrp || prod.mrp;
  const currentBenefit = current.benefit || prod.benefit;
  const currentSpecs = current.specs || prod.specs;
  const currentImage = current.image || prod.image;

  return (
    <div
      style={{
        color: 'var(--cream)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        width: '100%',
      }}
    >
      {/* Body: Split 2-col on laptop for single-product view, vertical stack otherwise */}
      <div className={`product-card-body ${isSingle ? 'product-card-body-split' : ''}`}>
        {/* Product Media (One side in laptop view) */}
        <div
          className="product-media-container"
          style={{
            padding: isSingle ? '1.5rem' : '1rem',
            textAlign: 'center',
            backgroundColor: 'var(--white)',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.img
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.2 }}
            src={currentImage}
            alt={currentName}
            style={{
              maxHeight: isSingle ? '360px' : '320px',
              width: '100%',
              margin: '0 auto',
              objectFit: 'contain',
            }}
          />
        </div>

        {/* Product Content (One side in laptop view) */}
        <div
          className="product-content-container"
          style={{
            padding: isSingle ? '0.5rem 0 0.5rem 2rem' : '1.25rem 0 0 0',
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            {(currentBadge || currentWarranty || currentStat) && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '0.75rem',
                }}
              >
                {currentBadge && <span className="flat-badge badge-yellow">{currentBadge}</span>}
                {(currentWarranty || currentStat) && (
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: 'var(--golden-yellow)',
                    }}
                  >
                    {currentWarranty || currentStat}
                  </span>
                )}
              </div>
            )}

            {/* Price & Pack Selector Options if variants exist */}
            {prod.variants && prod.variants.length > 1 && (
              <div style={{ marginBottom: '1.1rem' }}>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-display)',
                    color: 'var(--golden-yellow)',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    marginBottom: '0.5rem',
                  }}
                >
                  SELECT PACK / PRICE:
                </div>
                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  {prod.variants.map((v, vIdx) => {
                    const isSelected = vIdx === selectedVariantIndex;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariantIndex(vIdx)}
                        style={{
                          padding: '0.5rem 0.95rem',
                          borderRadius: '4px',
                          border: isSelected ? '2px solid var(--golden-yellow)' : '1px solid rgba(255, 255, 255, 0.25)',
                          backgroundColor: isSelected ? 'var(--golden-yellow)' : 'rgba(255, 255, 255, 0.08)',
                          color: isSelected ? 'var(--charcoal)' : 'var(--cream)',
                          fontFamily: 'var(--font-display)',
                          fontSize: '0.88rem',
                          fontWeight: 700,
                          letterSpacing: '0.03em',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          boxShadow: isSelected ? '0 2px 8px rgba(245, 166, 35, 0.35)' : 'none',
                        }}
                      >
                        {v.optionLabel || v.mrp}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.6rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ fontSize: isSingle ? '1.5rem' : '1.35rem', color: 'var(--white)', margin: 0 }}>{currentName}</h3>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isSingle ? '1.6rem' : '1.4rem',
                  fontWeight: 700,
                  color: 'var(--golden-yellow)',
                  flexShrink: 0,
                }}
              >
                {currentMrp}
              </div>
            </div>

            {currentBenefit && (
              <p style={{ fontSize: '0.98rem', color: 'var(--cream)', opacity: 0.9, marginBottom: '1.25rem', lineHeight: 1.5 }}>
                {currentBenefit}
              </p>
            )}

            {currentSpecs && currentSpecs.length > 0 && (
              <div style={{ paddingTop: '0.25rem' }}>
                {currentSpecs.map((sp, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', marginBottom: '0.4rem' }}>
                    <Check size={16} color="var(--golden-yellow)" />
                    <span>{sp}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const categories = [
    { id: 'incense', prefix: '', label: 'Anti Mosquito Agarbatti', icon: AgarbattiIcon },
    { id: 'bats', prefix: '', label: 'Mosquito Bats & Racquets', icon: MosquitoBatIcon },
    { id: 'coils', prefix: '', label: 'Mosquito Coils', icon: CoilIcon },
  ];

  const productsData = {
    bats: [
      {
        id: 'bat-ht111',
        name: 'Hunting Tiger Rechargeable Bat (Model HT-111)',
        mrp: '₹399.00',
        specs: ['Model No. HT-111', '3 Months Warranty', '8 Hours Recharge • ISO 9001:2015'],
        image: '/images/mosquito-bat-ht111.jpg',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
      },
      {
        id: 'bat-ht222',
        name: 'Hunting Tiger Rechargeable Bat (Model HT-222)',
        mrp: '₹499.00',
        specs: ['Model No. HT-222', '6 Months Warranty', '8 Hours Charge • ISO 9001:2015'],
        image: '/images/mosquito-bat-ht222.jpg',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
      },
      {
        id: 'bat-ht500',
        name: 'Hunting Tiger Rechargeable Bat (Model HT500)',
        mrp: '₹595.00',
        specs: ['Model No. HT500', '6 Months Warranty', '8 Hours Recharge • ISO 9001:2015'],
        image: '/images/mosquito-bat-ht500.jpg',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
      },
      {
        id: 'bat-boxed',
        name: 'Hunting Tiger Anti-Mosquito Racquet Set',
        mrp: '₹599.00',
        specs: ['1 Year Full Warranty', 'FREE 2 Pcs Herbal Incense', 'Heavy-Duty Battery'],
        image: '/images/mosquito-bat-boxed.jpg',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
      },
    ],
    coils: [
      {
        id: 'mosquito-coils',
        name: 'Hunting Tiger Mosquito Coils',
        image: '/images/mosquito-coils.png',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
        variants: [
          {
            id: 'coil-10-4',
            name: 'Hunting Tiger 10+4 FREE Mosquito Coils',
            mrp: '₹40.00',
            optionLabel: '₹40.00 (10+4 Coils)',
            specs: ['Coils - 10+4 Free Promo', 'Full Night Protection', 'Slow Smoke Diffusion'],
          },
          {
            id: 'coil-30',
            name: 'Hunting Tiger 30-Coil Power Booster',
            mrp: '₹99.00',
            optionLabel: '₹99.00 (30 Coils)',
            specs: ['Coils - 30 Power Booster', 'Full Night Protection', 'Wind Resistant Formula'],
          },
        ],
      },
    ],
    incense: [
      {
        id: 'anti-mosquito-agarbatti',
        name: 'Hunting Tiger Anti-Mosquito Agarbatti',
        mrp: '₹5 / ₹130',
        specs: ['Sticks 4 — MRP: ₹5', 'Strips 26 — MRP: ₹130', 'Government Approved Formula'],
        image: '/images/anti-mosquito-agarbatti.jpg',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
      },
      {
        id: 'anti-mosquito-agarbatti-10',
        name: 'Hunting Tiger Anti-Mosquito Agarbatti (₹10 Pack)',
        mrp: '₹10 / ₹130',
        specs: ['Sticks 9 — MRP: ₹10.00', 'Strips 13 — MRP: ₹130.00', 'Government Approved Formula'],
        image: '/images/anti-mosquito-agarbatti-10.jpg',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
      },
      {
        id: 'anti-mosquito-agarbatti-20',
        name: 'Hunting Tiger Anti-Mosquito Agarbatti (₹20 Pack)',
        mrp: '₹20 / ₹300',
        specs: ['Sticks 10 — MRP: ₹20.00', 'Strips 15 — MRP: ₹300.00', 'Government Approved Formula'],
        image: '/images/anti-mosquito-agarbatti-20.jpg',
        color: 'var(--deep-navy)',
        textColor: 'var(--cream)',
      },
    ],
  };

  return (
    <section id="products" className="section-padding bg-cream">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="section-title-wrapper"
          style={{ textAlign: 'center' }}
        >
          <div className="section-tag section-tag-red">PRODUCT CATALOG</div>
          <h2 className="section-heading">
            RUGGED PRODUCTS. <span className="text-tiger-red">ZERO PESTS.</span>
          </h2>
          <p style={{ maxWidth: '650px', margin: '0.5rem auto 0', fontSize: '1.05rem' }}>
            Tested and distributed across thousands of retail counters by KSM AND CO., Vijayawada. Select a category below to explore official packaging and specs.
          </p>
        </motion.div>

        {/* All Product Category Sections One by One */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', marginTop: '2.5rem' }}>
          {categories.map((cat) => {
            const Icon = cat.icon;
            const items = productsData[cat.id];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35 }}
                className="category-section-container"
                style={{
                  backgroundColor: 'var(--deep-navy)',
                  color: 'var(--cream)',
                  borderRadius: '10px',
                  padding: '2.5rem',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
                }}
              >
                {/* Category Section Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    marginBottom: '2.25rem',
                    paddingBottom: '0.9rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={24} color="var(--golden-yellow)" />
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                      fontWeight: 700,
                      color: 'var(--white)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      margin: 0,
                    }}
                  >
                    {cat.label}
                  </h3>
                </div>

                {/* Product Cards Grid */}
                <div
                  className={`product-showcase-grid product-grid-${cat.id} product-grid-count-${items.length}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns:
                      items.length === 1
                        ? '1fr'
                        : items.length === 4
                        ? 'repeat(2, 1fr)'
                        : 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
                    gap: '2rem',
                    maxWidth:
                      items.length === 1
                        ? '960px'
                        : items.length === 4
                        ? '1140px'
                        : 'none',
                    margin:
                      items.length === 1 || items.length === 4
                        ? '0 auto'
                        : '0',
                    width: '100%',
                  }}
                >
                  {items.map((prod) => (
                    <ProductCard
                      key={prod.id}
                      prod={prod}
                      isSingle={items.length === 1}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .product-card-body-split {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          flex-grow: 1;
        }

        @media (max-width: 850px) {
          .product-grid-count-4 {
            grid-template-columns: 1fr !important;
          }
          .product-card-body-split {
            grid-template-columns: 1fr !important;
          }
          .product-content-container {
            padding: 1.25rem 0 0 0 !important;
          }
        }

        @media (max-width: 600px) {
          .category-section-container {
            padding: 1.25rem 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
