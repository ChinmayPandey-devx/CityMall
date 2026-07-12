import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, MessageSquare, TrendingUp, Search, Calendar, MapPin, Award, ChevronDown, Plus, LayoutDashboard } from 'lucide-react';

export default function Module3Insights({ isProposed }) {
  const [view, setView] = useState('leader'); // leader, dashboard
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [expandedArchive, setExpandedArchive] = useState(null);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setShowConfirmModal(false);
    setIsAdded(false);
    setExpandedArchive(null);
    if (!isProposed) setView('leader');
  }, [isProposed, view]);

  const handleAnswerSubmit = () => {
    if (selectedAnswer) {
      setIsSubmitted(true);
    }
  };

  const LeaderBefore = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ backgroundColor: 'var(--text-charcoal)', color: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
        <div style={{ fontSize: '16px', fontWeight: '700' }}>Sunita Devi</div>
        <div style={{ fontSize: '13px', color: '#D1D5DB', marginBottom: '12px' }}>Community Leader, Gorakhpur</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #4B5563', paddingTop: '12px' }}>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: '700' }}>12</div><div style={{ fontSize: '11px', color: '#9CA3AF' }}>Orders</div></div>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: '700', color: '#FCD34D' }}>₹340</div><div style={{ fontSize: '11px', color: '#9CA3AF' }}>Earnings</div></div>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: '700' }}>28</div><div style={{ fontSize: '11px', color: '#9CA3AF' }}>Customers</div></div>
        </div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0', backgroundColor: '#FFF' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <MessageSquare size={18} color="var(--text-grey)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '13px', color: 'var(--text-grey)', fontStyle: 'italic' }}>
            "My customers keep asking for 5L sunflower oil. I've told CityMall 4 times through support chat. Nobody responds."
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <AlertTriangle size={16} style={{ flexShrink: 0 }} />
        <span>Current — 20,000 Leaders sit inside every neighborhood in India. CityMall isn't listening.</span>
      </div>
    </div>
  );

  const LeaderAfter = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ backgroundColor: 'var(--text-charcoal)', color: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
        <div style={{ fontSize: '16px', fontWeight: '700' }}>Sunita Devi</div>
        <div style={{ fontSize: '13px', color: '#D1D5DB', marginBottom: '12px' }}>Community Leader, Gorakhpur</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #4B5563', paddingTop: '12px' }}>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: '700' }}>12</div><div style={{ fontSize: '11px', color: '#9CA3AF' }}>Orders</div></div>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: '700', color: '#FCD34D' }}>₹340</div><div style={{ fontSize: '11px', color: '#9CA3AF' }}>Earnings</div></div>
          <div style={{ textAlign: 'center' }}><div style={{ fontSize: '16px', fontWeight: '700' }}>28</div><div style={{ fontSize: '11px', color: '#9CA3AF' }}>Customers</div></div>
        </div>
      </div>

      {!isSubmitted ? (
        <div className="card" style={{ margin: '0 0 16px 0', border: '2px solid var(--accent-primary)', backgroundColor: '#FFF' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <span className="pill-badge pill-accent" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <MessageSquare size={12} /> This Week's Question
            </span>
          </div>
          
          <div style={{ fontSize: '18px', fontWeight: '700', textAlign: 'center', marginBottom: '8px', lineHeight: '1.3' }}>
            Which product do your customers ask for most that we don't have in stock?
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-light)', textAlign: 'center', marginBottom: '16px' }}>
            Posted: Monday, July 14 | 623 Leaders have answered so far
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '16px' }}>
            {['🛢️ Sunflower Oil 5L', '🧴 Dettol Refill 750ml', '🥛 Amul Milk 1L', '🍚 Basmati Rice 5kg'].map(ans => (
              <div 
                key={ans}
                onClick={() => setSelectedAnswer(ans)}
                style={{ 
                  padding: '12px 8px', 
                  borderRadius: '8px', 
                  border: selectedAnswer === ans ? '2px solid var(--accent-primary)' : '1px solid #E5E7EB',
                  backgroundColor: selectedAnswer === ans ? 'var(--accent-secondary)' : '#FFF',
                  fontSize: '12px',
                  fontWeight: '600',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transform: selectedAnswer === ans ? 'scale(1.02)' : 'scale(1)',
                  transition: 'all 0.2s'
                }}
              >
                {ans}
              </div>
            ))}
            <div style={{ gridColumn: 'span 2', padding: '12px 8px', borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px', color: 'var(--text-grey)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              ✏️ <input type="text" placeholder="Other (type your answer)" style={{ border: 'none', outline: 'none', width: '100%', fontSize: '12px' }} onFocus={() => setSelectedAnswer('Other')} />
            </div>
          </div>

          <div style={{ fontSize: '12px', fontWeight: '600', color: '#D97706', textAlign: 'center', marginBottom: '12px' }}>
            💰 Answer to earn ₹5 in your Leader wallet
          </div>

          {selectedAnswer && (
            <button className="btn-primary fade-in" onClick={handleAnswerSubmit}>Submit Answer</button>
          )}
        </div>
      ) : (
        <div className="fade-in">
          <div className="card" style={{ margin: '0 0 16px 0', border: '1px solid var(--success)', backgroundColor: '#F0FDF4' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
              <CheckCircle size={18} color="var(--success)" />
              <span style={{ fontWeight: '700', fontSize: '14px', color: '#166534' }}>Answer submitted!</span>
            </div>
            <div style={{ fontSize: '12px', color: '#15803D', textAlign: 'center' }}>₹5 added to your wallet.</div>
          </div>

          <div className="card slide-left-right" style={{ margin: '0 0 16px 0' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginBottom: '4px' }}>You answered: <span style={{ fontWeight: '600', color: 'var(--text-charcoal)' }}>{selectedAnswer}</span> ✅</div>
            <div style={{ fontSize: '11px', color: 'var(--text-light)', marginBottom: '12px' }}>847 Leaders answered this week</div>
            
            <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '12px' }}>Top answer: Sunflower Oil 5L pack (37%)</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '80px', fontSize: '11px', color: 'var(--text-grey)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Sunflower Oil</div>
                <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '24px' }}>
                  <div className="bar-chart-bar" style={{ width: '37%', backgroundColor: 'var(--accent-primary)' }}>37%</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '80px', fontSize: '11px', color: 'var(--text-grey)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Dettol Wash</div>
                <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '24px' }}>
                  <div className="bar-chart-bar" style={{ width: '24%', backgroundColor: '#9CA3AF' }}>24%</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '80px', fontSize: '11px', color: 'var(--text-grey)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Amul Milk</div>
                <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '24px' }}>
                  <div className="bar-chart-bar" style={{ width: '19%', backgroundColor: '#9CA3AF' }}>19%</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '80px', fontSize: '11px', color: 'var(--text-grey)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Basmati Rice</div>
                <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '24px' }}>
                  <div className="bar-chart-bar" style={{ width: '12%', backgroundColor: '#9CA3AF' }}>12%</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card slide-left-right" style={{ margin: '0 0 16px 0', animationDelay: '0.2s', animationFillMode: 'both' }}>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '12px' }}>
              <Award size={16} color="var(--accent-primary)" />
              <span style={{ fontWeight: '700', fontSize: '14px' }}>Your answers shape CityMall</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '12px', borderLeft: '2px solid #E5E7EB', paddingLeft: '8px' }}>
                <div style={{ fontWeight: '600' }}>Atta 10kg pack</div>
                <div style={{ color: 'var(--text-grey)', fontSize: '11px' }}>Added after 1,200 requests — July 2026</div>
              </div>
              <div style={{ fontSize: '12px', borderLeft: '2px solid #E5E7EB', paddingLeft: '8px' }}>
                <div style={{ fontWeight: '600' }}>Cold Press Mustard Oil 1L</div>
                <div style={{ color: 'var(--text-grey)', fontSize: '11px' }}>Added after 890 requests — June 2026</div>
              </div>
            </div>
          </div>

          <div className="card slide-left-right" style={{ margin: '0 0 16px 0', animationDelay: '0.3s', animationFillMode: 'both' }}>
            <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={14} color="var(--text-grey)" /> New question every Monday
            </div>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
              <div style={{ flex: 1, height: '24px', backgroundColor: '#DCFCE7', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#166534', fontWeight: '600' }}>Wk 1 ✅</div>
              <div style={{ flex: 1, height: '24px', backgroundColor: '#DCFCE7', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#166534', fontWeight: '600' }}>Wk 2 ✅</div>
              <div style={{ flex: 1, height: '24px', backgroundColor: '#FEE2E2', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: '#B91C1C', fontWeight: '600' }}>Wk 3 ✅</div>
              <div style={{ flex: 1, height: '24px', backgroundColor: '#F3F4F6', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', color: 'var(--text-grey)', fontWeight: '600' }}>Wk 4</div>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-grey)', textAlign: 'center' }}>
              <span style={{ fontWeight: '600', color: '#D97706' }}>3 week streak 🔥</span> — Keep going to earn a bonus ₹20
            </div>
          </div>
        </div>
      )}

      <div style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <CheckCircle size={16} style={{ flexShrink: 0 }} color="#16A34A" />
        <span>Proposed — One question, one tap, one week. 20,000 Leaders become a live product research engine.</span>
      </div>
    </div>
  );

  const DashboardAfter = () => (
    <div className="fade-in" style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, bottom: '60px', 
      backgroundColor: '#f0f2f5', zIndex: 50, overflowY: 'auto',
      padding: '24px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-charcoal)' }}>Leader Insights Dashboard</h1>
            <div style={{ color: 'var(--text-grey)', fontSize: '14px', marginTop: '4px' }}>Week of July 14, 2026 | 847 of 20,000 Leaders responded (4.2%)</div>
          </div>
          <button className="btn-secondary" style={{ width: 'auto', padding: '8px 16px' }} onClick={() => setView('leader')}>
            Exit Dashboard View
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div className="card" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--accent-secondary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <TrendingUp size={24} color="var(--accent-primary)" />
            </div>
            <div>
              <div style={{ color: 'var(--text-grey)', fontSize: '13px', fontWeight: '600' }}>Top Unmet Demand</div>
              <div style={{ fontSize: '18px', fontWeight: '700' }}>Sunflower Oil 5L</div>
              <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>312 Leaders (37%)</div>
            </div>
          </div>
          <div className="card" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', backgroundColor: '#FEF3C7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MapPin size={24} color="#D97706" />
            </div>
            <div>
              <div style={{ color: 'var(--text-grey)', fontSize: '13px', fontWeight: '600' }}>Top Requesting Region</div>
              <div style={{ fontSize: '18px', fontWeight: '700' }}>Uttar Pradesh</div>
              <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>284 responses</div>
            </div>
          </div>
          <div className="card" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', backgroundColor: '#DCFCE7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Award size={24} color="#16A34A" />
            </div>
            <div>
              <div style={{ color: 'var(--text-grey)', fontSize: '13px', fontWeight: '600' }}>Avg Leader Reward</div>
              <div style={{ fontSize: '18px', fontWeight: '700' }}>₹5 / respondent</div>
              <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>Total disbursed: ₹4,235</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <div className="card" style={{ margin: 0, flex: '1 1 400px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Top Unmet Products</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }} className="demand-table">
              <thead>
                <tr style={{ borderBottom: '2px solid #E5E7EB', color: 'var(--text-grey)', textAlign: 'left' }}>
                  <th style={{ padding: '12px 8px' }}>Product</th>
                  <th style={{ padding: '12px 8px' }}>Requests</th>
                  <th style={{ padding: '12px 8px' }}>Top Region</th>
                  <th style={{ padding: '12px 8px' }}>In Catalog</th>
                  <th style={{ padding: '12px 8px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  <td style={{ padding: '12px 8px', fontWeight: '600' }}>Sunflower Oil 5L</td>
                  <td style={{ padding: '12px 8px' }}>312</td>
                  <td style={{ padding: '12px 8px' }}>UP</td>
                  <td style={{ padding: '12px 8px' }}>❌ No</td>
                  <td style={{ padding: '12px 8px' }}>
                    {isAdded ? (
                      <span style={{ color: 'var(--success)', fontWeight: '600', fontSize: '12px' }}>Added</span>
                    ) : (
                      <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px', width: 'auto' }} onClick={() => setShowConfirmModal(true)}>Add to Catalog</button>
                    )}
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  <td style={{ padding: '12px 8px', fontWeight: '600' }}>Dettol Refill 750ml</td>
                  <td style={{ padding: '12px 8px' }}>203</td>
                  <td style={{ padding: '12px 8px' }}>Bihar</td>
                  <td style={{ padding: '12px 8px' }}>❌ No</td>
                  <td style={{ padding: '12px 8px' }}>
                    <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px', width: 'auto' }}>Add to Catalog</button>
                  </td>
                </tr>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  <td style={{ padding: '12px 8px', fontWeight: '600' }}>Amul Milk 1L</td>
                  <td style={{ padding: '12px 8px' }}>161</td>
                  <td style={{ padding: '12px 8px' }}>MP</td>
                  <td style={{ padding: '12px 8px' }}><span className="pill-badge" style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '2px 6px', fontSize: '10px' }}>✅ Yes</span></td>
                  <td style={{ padding: '12px 8px' }}><span style={{ color: 'var(--text-light)', fontSize: '12px' }}>Already stocked</span></td>
                </tr>
                <tr style={{ borderBottom: '1px solid #E5E7EB' }}>
                  <td style={{ padding: '12px 8px', fontWeight: '600' }}>Basmati Rice 5kg</td>
                  <td style={{ padding: '12px 8px' }}>102</td>
                  <td style={{ padding: '12px 8px' }}>Rajasthan</td>
                  <td style={{ padding: '12px 8px' }}>❌ No</td>
                  <td style={{ padding: '12px 8px' }}>
                    <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '12px', width: 'auto' }}>Add to Catalog</button>
                  </td>
                </tr>
                <tr>
                  <td style={{ padding: '12px 8px', fontWeight: '600' }}>Horlicks 500g</td>
                  <td style={{ padding: '12px 8px' }}>89</td>
                  <td style={{ padding: '12px 8px' }}>Maharashtra</td>
                  <td style={{ padding: '12px 8px' }}><span className="pill-badge" style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '2px 6px', fontSize: '10px' }}>✅ Yes</span></td>
                  <td style={{ padding: '12px 8px' }}><span style={{ color: 'var(--text-light)', fontSize: '12px' }}>Already stocked</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="card" style={{ margin: 0, flex: '1 1 300px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Unmet Demand by Region</div>
            <div style={{ flex: 1, backgroundColor: '#F9FAFB', borderRadius: '8px', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '250px' }}>
              <svg viewBox="0 0 400 400" width="100%" height="100%" style={{ opacity: 0.2 }}>
                <path d="M 150 50 L 250 50 L 300 150 L 250 300 L 150 350 L 50 250 Z" fill="#9CA3AF" />
              </svg>
              <div title="UP — 284 responses — Top ask: Sunflower Oil 5L" className="pulsing-map-circle" style={{ position: 'absolute', top: '35%', left: '55%', width: '60px', height: '60px', backgroundColor: 'var(--accent-primary)', borderRadius: '50%', opacity: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>UP</div>
              <div title="Bihar — 203 responses" className="pulsing-map-circle" style={{ position: 'absolute', top: '45%', left: '70%', width: '45px', height: '45px', backgroundColor: '#F87171', borderRadius: '50%', opacity: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '11px', fontWeight: '700', cursor: 'pointer', animationDelay: '0.2s' }}>BH</div>
              <div title="MP — 161 responses" className="pulsing-map-circle" style={{ position: 'absolute', top: '60%', left: '50%', width: '40px', height: '40px', backgroundColor: '#FBBF24', borderRadius: '50%', opacity: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '10px', fontWeight: '700', cursor: 'pointer', animationDelay: '0.4s' }}>MP</div>
              <div title="Rajasthan — 102 responses" className="pulsing-map-circle" style={{ position: 'absolute', top: '40%', left: '30%', width: '30px', height: '30px', backgroundColor: '#FCD34D', borderRadius: '50%', opacity: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1A1A1A', fontSize: '9px', fontWeight: '700', cursor: 'pointer', animationDelay: '0.6s' }}>RJ</div>
              <div title="Maharashtra — 89 responses" className="pulsing-map-circle" style={{ position: 'absolute', top: '75%', left: '35%', width: '25px', height: '25px', backgroundColor: '#9CA3AF', borderRadius: '50%', opacity: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '8px', fontWeight: '700', cursor: 'pointer', animationDelay: '0.8s' }}>MH</div>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-grey)', textAlign: 'center', marginTop: '12px' }}>Hover circles for details</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
          <div className="card" style={{ margin: 0, flex: '2 1 500px' }}>
            <div style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Previous Questions Archive</div>
            
            <div style={{ border: '1px solid #E5E7EB', borderRadius: '8px', marginBottom: '12px' }}>
              <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', backgroundColor: '#F9FAFB' }} onClick={() => setExpandedArchive(expandedArchive === 1 ? null : 1)}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginBottom: '4px' }}>Week of July 7</div>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>Which price point makes customers hesitate?</div>
                </div>
                <ChevronDown size={20} color="var(--text-grey)" style={{ transform: expandedArchive === 1 ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
              </div>
              {expandedArchive === 1 && (
                <div style={{ padding: '16px', borderTop: '1px solid #E5E7EB' }}>
                  <div style={{ fontSize: '13px', color: 'var(--text-grey)', marginBottom: '12px' }}>1,240 responses</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ width: '120px', fontSize: '12px' }}>Above ₹200 / item</div>
                    <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '20px' }}>
                      <div className="bar-chart-bar" style={{ width: '45%', backgroundColor: 'var(--text-charcoal)', height: '100%' }}>45%</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '120px', fontSize: '12px' }}>Delivery fee &gt; ₹30</div>
                    <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '20px' }}>
                      <div className="bar-chart-bar" style={{ width: '32%', backgroundColor: '#9CA3AF', height: '100%' }}>32%</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ border: '1px solid #E5E7EB', borderRadius: '8px', marginBottom: '12px' }}>
              <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', backgroundColor: '#F9FAFB' }} onClick={() => setExpandedArchive(expandedArchive === 2 ? null : 2)}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginBottom: '4px' }}>Week of June 30</div>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>Which category do you sell most?</div>
                </div>
                <ChevronDown size={20} color="var(--text-grey)" style={{ transform: expandedArchive === 2 ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
              </div>
              {expandedArchive === 2 && (
                <div style={{ padding: '16px', borderTop: '1px solid #E5E7EB' }}>
                  <div style={{ fontSize: '13px', color: 'var(--text-grey)', marginBottom: '12px' }}>2,100 responses</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ width: '120px', fontSize: '12px' }}>Daily staples</div>
                    <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '20px' }}>
                      <div className="bar-chart-bar" style={{ width: '62%', backgroundColor: 'var(--text-charcoal)', height: '100%' }}>62%</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ border: '1px solid #E5E7EB', borderRadius: '8px' }}>
              <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', backgroundColor: '#F9FAFB' }} onClick={() => setExpandedArchive(expandedArchive === 3 ? null : 3)}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginBottom: '4px' }}>Week of June 23</div>
                  <div style={{ fontSize: '14px', fontWeight: '600' }}>What do customers complain about most?</div>
                </div>
                <ChevronDown size={20} color="var(--text-grey)" style={{ transform: expandedArchive === 3 ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
              </div>
              {expandedArchive === 3 && (
                <div style={{ padding: '16px', borderTop: '1px solid #E5E7EB' }}>
                  <div style={{ fontSize: '13px', color: 'var(--text-grey)', marginBottom: '12px' }}>1,870 responses</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ width: '120px', fontSize: '12px' }}>Delivery takes too long</div>
                    <div style={{ flex: 1, backgroundColor: '#F3F4F6', borderRadius: '4px', height: '20px' }}>
                      <div className="bar-chart-bar" style={{ width: '51%', backgroundColor: 'var(--accent-primary)', height: '100%' }}>51%</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="card" style={{ margin: 0, flex: '1 1 300px', border: '2px solid var(--accent-primary)', backgroundColor: '#FFFBEB' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '16px' }}>
              <TrendingUp size={24} color="var(--accent-primary)" />
              <span style={{ fontWeight: '700', fontSize: '16px', color: '#92400E' }}>Private Label Signal</span>
            </div>
            
            <div style={{ fontSize: '14px', color: '#92400E', fontWeight: '600', marginBottom: '8px' }}>
              Sunflower Oil 5L has been the #1 unmet request for 3 consecutive weeks across UP and Bihar
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-charcoal)', marginBottom: '8px' }}>
              Estimated weekly demand if stocked: <span style={{ fontWeight: '700' }}>8,400 units</span>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-grey)', marginBottom: '24px', backgroundColor: '#FEF3C7', padding: '12px', borderRadius: '8px' }}>
              <span style={{ fontWeight: '600' }}>Suggested action:</span> Evaluate private label SKU — 40% of CityMall revenue is already private label.
            </div>

            <button className="btn-primary" style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
              Brief Sourcing Team
            </button>
          </div>
        </div>
        
        <div style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '16px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', display: 'flex', gap: '8px', marginTop: '24px' }}>
          <CheckCircle size={20} style={{ flexShrink: 0 }} color="#16A34A" />
          <span>Proposed Dashboard — 20,000 embedded researchers. Real-time demand intelligence. No competitor can replicate this.</span>
        </div>
      </div>

      {showConfirmModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="card slide-left-right" style={{ width: '100%', maxWidth: '400px', margin: 0, padding: '24px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px' }}>Add Sunflower Oil 5L to CityMall catalog?</div>
            <div style={{ fontSize: '14px', color: 'var(--text-charcoal)', marginBottom: '8px' }}>Requested by 312 Leaders across 8 states.</div>
            <div style={{ fontSize: '14px', color: 'var(--text-charcoal)', marginBottom: '24px', fontWeight: '600' }}>Estimated demand: High.</div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-ghost" onClick={() => setShowConfirmModal(false)} style={{ flex: 1 }}>Review Later</button>
              <button className="btn-primary" onClick={() => {
                setShowConfirmModal(false);
                setIsAdded(true);
              }} style={{ flex: 1 }}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div>
      <div className="sub-tabs">
        <div className={`sub-tab ${view === 'leader' ? 'active' : ''}`} onClick={() => setView('leader')}>👥 Leader View</div>
        {isProposed && <div className={`sub-tab ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')} style={{ display: 'flex', gap: '4px', alignItems: 'center' }}><LayoutDashboard size={14} /> CityMall Dashboard</div>}
      </div>

      {view === 'leader' && (isProposed ? <LeaderAfter /> : <LeaderBefore />)}
      {view === 'dashboard' && isProposed && <DashboardAfter />}

      {view === 'leader' && (
        <div style={{ padding: '0 16px 24px' }}>
          <table className="impact-table">
            <thead>
              <tr>
                <th colSpan="3">Module 3 — Leader Insights Loop</th>
              </tr>
              <tr style={{ backgroundColor: '#F3F4F6', color: 'var(--text-charcoal)' }}>
                <th>Metric</th>
                <th>Before</th>
                <th>After</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: '600' }}>Unmet demand visibility</td>
                <td>🔴 Unknown — support chat noise</td>
                <td>🟢 Weekly structured signal</td>
              </tr>
              <tr>
                <td style={{ fontWeight: '600' }}>Private label intelligence</td>
                <td>🔴 Guesswork</td>
                <td>🟢 Region-level demand data</td>
              </tr>
              <tr>
                <td style={{ fontWeight: '600' }}>Leader engagement</td>
                <td>🔴 Transactional only</td>
                <td>🟢 Voice + reward = loyalty</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
