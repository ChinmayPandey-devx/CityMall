import React, { useState, useEffect } from 'react';
import { Star, MessageCircle, AlertTriangle, CheckCircle, Clock, Info, ShieldAlert, Navigation } from 'lucide-react';

export default function Module1Delivery({ isProposed }) {
  const [view, setView] = useState('customer'); // customer, leader, side
  const [isDelayed, setIsDelayed] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);

  // Reset state when toggling
  useEffect(() => {
    setIsDelayed(false);
    setMessageSent(false);
    setShowMessageModal(false);
  }, [isProposed, view]);

  const handleSimulateDelay = () => {
    setIsDelayed(true);
  };

  const CustomerBefore = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>← My Orders</div>
      
      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div style={{ fontWeight: '700', marginBottom: '8px' }}>Order #CM-8847</div>
        <div style={{ color: 'var(--text-grey)', fontSize: '13px', marginBottom: '4px' }}>Tata Salt 1kg + Fortune Oil 1L + Parle-G 800g</div>
        <div style={{ color: 'var(--text-grey)', fontSize: '13px', marginBottom: '4px' }}>Ordered: July 10, 2026</div>
        <div style={{ fontWeight: '600', marginTop: '8px' }}>Total: ₹487</div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
          <Clock size={16} color="var(--text-grey)" />
          <span style={{ color: 'var(--text-grey)', fontWeight: '600', fontSize: '14px' }}>Expected Delivery: 3 to 8 days</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
          <span className="dot" style={{ backgroundColor: 'var(--text-grey)' }}></span>
          <span style={{ fontWeight: '600' }}>Processing</span>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>Last updated: July 10 — 2 days ago</div>
        
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Order placed</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 10, 2:14 PM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Payment confirmed</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 10, 2:15 PM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Clock size={16} color="var(--text-grey)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-grey)' }}>Packing in progress</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 10, 4:00 PM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Clock size={16} color="var(--text-light)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-light)' }}>Out for delivery</div>
            </div>
          </div>
        </div>

        <button className="btn-secondary" style={{ marginTop: '16px', color: 'var(--text-grey)', borderColor: 'var(--text-light)' }}>Contact Support</button>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0', backgroundColor: '#FFF' }}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
          {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={i===1 ? '#E8341A' : 'none'} color={i===1 ? '#E8341A' : '#9CA3AF'} />)}
        </div>
        <div style={{ fontSize: '13px', color: 'var(--text-grey)', fontStyle: 'italic', marginBottom: '8px' }}>
          "Delivery date changed 6 times and delivery time postponed 15 times. Finally the order was cancelled. Worst experience."
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-light)', fontWeight: '600' }}>— Google Play Review, Verified Purchase</div>
      </div>

      <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <AlertTriangle size={16} style={{ flexShrink: 0 }} />
        <span>Current — Delivery window is a guess. Customer has no warning when things slip. Community Leader is blindsided.</span>
      </div>
    </div>
  );

  const CustomerAfter = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>← My Orders</div>
      
      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div style={{ fontWeight: '700', marginBottom: '8px' }}>Order #CM-8847</div>
        <div style={{ color: 'var(--text-grey)', fontSize: '13px', marginBottom: '4px' }}>Tata Salt 1kg + Fortune Oil 1L + Parle-G 800g</div>
        <div style={{ fontWeight: '600', marginTop: '8px' }}>Total: ₹487</div>
      </div>

      {isDelayed && (
        <div className="slide-left-right" style={{ backgroundColor: '#FFFBEB', border: '1px solid #FCD34D', padding: '12px', borderRadius: '8px', marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <Info size={18} color="var(--warning)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#92400E', marginBottom: '4px' }}>We've informed your Community Leader Sunita Devi about this delay</div>
            <div style={{ fontSize: '12px', color: '#B45309' }}>She is monitoring your order closely.</div>
          </div>
        </div>
      )}

      <div className="card" style={{ margin: '0 0 16px 0', border: isDelayed ? '2px solid var(--warning)' : '2px solid var(--success)', transition: 'all 0.3s' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
          {isDelayed ? <AlertTriangle size={18} color="var(--warning)" /> : <ShieldAlert size={18} color="var(--text-charcoal)" />}
          <span style={{ fontWeight: '700', fontSize: '15px' }}>{isDelayed ? 'Delivery at risk' : 'Committed Delivery Window'}</span>
        </div>
        
        <div style={{ color: isDelayed ? 'var(--warning)' : 'var(--accent-primary)', fontSize: '20px', fontWeight: '700', marginBottom: '8px', lineHeight: '1.2' }}>
          {isDelayed ? 'Thursday, 17 July 2026\nby 2:00 PM' : 'Wednesday, 16 July 2026\nby 7:00 PM'}
        </div>
        
        {isDelayed ? (
          <div className="pill-badge" style={{ backgroundColor: '#FEF3C7', color: '#92400E', marginBottom: '8px' }}>Reason: Logistics delay at Gorakhpur hub</div>
        ) : (
          <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginBottom: '12px' }}>This date is locked. We'll alert you immediately if anything changes.</div>
        )}
        
        {!isDelayed && (
          <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-start', backgroundColor: '#F3F4F6', padding: '8px', borderRadius: '6px' }}>
            <Info size={14} color="var(--text-grey)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '11px', color: 'var(--text-grey)' }}>Powered by CityMall Delivery Commitment — we hold our logistics partners accountable to this window.</div>
          </div>
        )}

        {isDelayed && (
          <button className="btn-primary" style={{ marginTop: '12px', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
            <Navigation size={16} /> Track Live
          </button>
        )}
      </div>

      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div className={`timeline animated`} style={{ '--progress': isDelayed ? '60%' : '50%' }}>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Order confirmed</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 10, 2:14 PM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Packed at warehouse</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 12, 9:30 AM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Navigation size={16} color="var(--accent-primary)" className={isDelayed ? "spinner" : ""} /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-charcoal)' }}>Out for delivery</div>
              <div style={{ fontSize: '11px', color: 'var(--accent-primary)', fontWeight: '500' }}>In transit — Gorakhpur hub</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Clock size={16} color="var(--text-light)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-light)' }}>Delivered</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>{isDelayed ? 'Thursday by 2 PM' : 'Wednesday by 7 PM'}</div>
            </div>
          </div>
        </div>
      </div>

      {isDelayed && (
        <div className="card slide-left-right" style={{ margin: '0 0 16px 0' }}>
          <div style={{ fontWeight: '700', marginBottom: '12px' }}>We kept you informed</div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', alignItems: 'flex-start' }}>
            <span className="dot green" style={{ marginTop: '6px' }}></span>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-grey)' }}>July 10, 2:15 PM</div>
              <div style={{ fontSize: '13px', fontWeight: '500' }}>Order confirmed. Delivery committed for July 16</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', alignItems: 'flex-start' }}>
            <span className="dot" style={{ backgroundColor: '#FBBF24', marginTop: '6px' }}></span>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-grey)' }}>July 14, 4:30 PM</div>
              <div style={{ fontSize: '13px', fontWeight: '500' }}>Minor delay detected. We're monitoring</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <span className="dot red" style={{ marginTop: '6px' }}></span>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-grey)' }}>July 15, 11:00 AM</div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--accent-primary)' }}>Delay confirmed. New window: July 17 by 2 PM. Reason sent.</div>
            </div>
          </div>
        </div>
      )}

      {!isDelayed && (
        <button className="btn-secondary" onClick={handleSimulateDelay} style={{ marginBottom: '16px' }}>
          Simulate Delay
        </button>
      )}

      <div style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <CheckCircle size={16} style={{ flexShrink: 0 }} color="#16A34A" />
        <span>Proposed — Locked window. Proactive alerts. No surprises for customer or Leader.</span>
      </div>
    </div>
  );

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

      <div style={{ fontWeight: '700', marginBottom: '12px' }}>Customer Orders</div>
      
      <div className="card" style={{ margin: '0 0 12px 0', padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Priya Sharma</span>
          <span className="pill-badge" style={{ backgroundColor: '#F3F4F6', color: 'var(--text-grey)' }}>Processing</span>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>Order #CM-8847</div>
      </div>
      
      <div className="card" style={{ margin: '0 0 12px 0', padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Ramesh Kumar</span>
          <span className="pill-badge" style={{ backgroundColor: '#DCFCE7', color: '#166534' }}>Delivered</span>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>Order #CM-8821</div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0', padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Meena Devi</span>
          <span className="pill-badge" style={{ backgroundColor: '#F3F4F6', color: 'var(--text-grey)' }}>Processing</span>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>Order #CM-8835</div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0', backgroundColor: '#FFF' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
          <MessageCircle size={18} color="var(--text-grey)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ fontSize: '13px', color: 'var(--text-grey)', fontStyle: 'italic' }}>
            "Priya just called asking where her order is. You have no information to give her. She trusted your recommendation."
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <AlertTriangle size={16} style={{ flexShrink: 0 }} />
        <span>Current — Leader is the last to know. Trust damage lands on them, not the app.</span>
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

      <div style={{ fontWeight: '700', marginBottom: '12px' }}>Customer Orders</div>
      
      {isDelayed && (
        <div className="card slide-left-right" style={{ margin: '0 0 16px 0', border: '2px solid var(--warning)', backgroundColor: '#FFFBEB' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
            <AlertTriangle size={18} color="var(--warning)" />
            <span style={{ fontWeight: '700', fontSize: '14px', color: '#92400E' }}>Priya Sharma's order is delayed</span>
          </div>
          <div style={{ fontSize: '13px', color: '#B45309', marginBottom: '4px' }}>New delivery window: Thursday, July 17 by 2 PM</div>
          <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginBottom: '12px' }}>Reason: Logistics delay at Gorakhpur hub</div>
          
          <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
            <button className="btn-primary" onClick={() => setShowMessageModal(true)} style={{ padding: '10px', fontSize: '13px' }}>
              Send Priya a message
            </button>
            <button className="btn-ghost" style={{ padding: '8px', fontSize: '13px' }}>
              Escalate to CityMall
            </button>
          </div>
        </div>
      )}

      <div className="card" style={{ margin: '0 0 12px 0', padding: '12px', borderLeft: isDelayed ? '4px solid var(--warning)' : 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Priya Sharma</span>
          <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>Order #CM-8847</span>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '4px' }}>
          {isDelayed ? (
             <><span className="pill-badge" style={{ backgroundColor: '#FEF3C7', color: '#92400E', padding: '2px 8px', fontSize: '11px' }}>At Risk</span>
             <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--warning)' }}>July 17 by 2 PM</span></>
          ) : (
            <><ShieldAlert size={14} color="var(--text-charcoal)" />
            <span style={{ fontSize: '12px', fontWeight: '600' }}>Committed: July 16 by 7 PM</span></>
          )}
        </div>
      </div>
      
      <div className="card" style={{ margin: '0 0 12px 0', padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Ramesh Kumar</span>
          <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>Order #CM-8821</span>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '4px' }}>
          <CheckCircle size={14} color="var(--success)" />
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--success)' }}>Delivered July 14</span>
        </div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0', padding: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Meena Devi</span>
          <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>Order #CM-8835</span>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '4px' }}>
          <ShieldAlert size={14} color="var(--text-charcoal)" />
          <span style={{ fontSize: '12px', fontWeight: '600' }}>Committed: July 17 by 5 PM</span>
        </div>
      </div>

      {!isDelayed && (
        <button className="btn-secondary" onClick={handleSimulateDelay} style={{ marginBottom: '16px' }}>
          Simulate Customer Issue
        </button>
      )}

      <div style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <CheckCircle size={16} style={{ flexShrink: 0 }} color="#16A34A" />
        <span>Proposed — Leader gets alerts before customers do. They can reassure, not apologize.</span>
      </div>

      {showMessageModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div className="card slide-left-right" style={{ width: '100%', maxWidth: '350px', margin: 0, padding: '20px' }}>
            <div style={{ fontWeight: '700', marginBottom: '16px' }}>Message Priya</div>
            <textarea 
              style={{ width: '100%', height: '100px', padding: '12px', borderRadius: '8px', border: '1px solid #D1D5DB', fontSize: '14px', fontFamily: 'inherit', marginBottom: '16px', resize: 'none' }}
              defaultValue="Hi Priya! I just got an alert that your order is slightly delayed. New delivery: Thursday by 2 PM. Sorry for the trouble!"
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn-ghost" onClick={() => setShowMessageModal(false)} style={{ flex: 1, padding: '10px' }}>Cancel</button>
              <button className="btn-primary" onClick={() => {
                setShowMessageModal(false);
                setMessageSent(true);
                setTimeout(() => setMessageSent(false), 3000);
              }} style={{ flex: 1, padding: '10px', backgroundColor: '#25D366' }}>
                Send via WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {messageSent && (
        <div className="toast">
          <CheckCircle size={18} color="var(--success)" />
          Message sent to Priya. She'll appreciate the heads-up.
        </div>
      )}
    </div>
  );

  const SideBySide = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', position: 'relative' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '14px', fontWeight: '700', textAlign: 'center', color: 'var(--text-grey)' }}>Customer View</div>
          <div className="card" style={{ margin: 0, border: isDelayed ? '2px solid var(--warning)' : '2px solid var(--success)', padding: '12px' }}>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center', marginBottom: '8px' }}>
              {isDelayed ? <AlertTriangle size={14} color="var(--warning)" /> : <ShieldAlert size={14} color="var(--text-charcoal)" />}
              <span style={{ fontWeight: '700', fontSize: '12px' }}>{isDelayed ? 'Delivery at risk' : 'Committed Delivery'}</span>
            </div>
            <div style={{ color: isDelayed ? 'var(--warning)' : 'var(--accent-primary)', fontSize: '14px', fontWeight: '700' }}>
              {isDelayed ? 'July 17, 2:00 PM' : 'July 16, 7:00 PM'}
            </div>
          </div>
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '14px', fontWeight: '700', textAlign: 'center', color: 'var(--text-grey)' }}>Leader View</div>
          <div className="card" style={{ margin: 0, padding: '12px', borderLeft: isDelayed ? '4px solid var(--warning)' : 'none', backgroundColor: isDelayed ? '#FFFBEB' : '#FFF' }}>
            <div style={{ fontWeight: '600', fontSize: '13px', marginBottom: '4px' }}>Priya Sharma</div>
            {isDelayed ? (
              <span className="pill-badge" style={{ backgroundColor: '#FEF3C7', color: '#92400E', padding: '2px 8px', fontSize: '10px' }}>At Risk: July 17</span>
            ) : (
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-charcoal)' }}>Committed: July 16</span>
            )}
            {isDelayed && <div style={{ fontSize: '10px', color: 'var(--accent-primary)', marginTop: '8px', fontWeight: '600' }}>Send WhatsApp alert →</div>}
          </div>
        </div>

        {isDelayed && (
          <div className="sync-line pulsing" style={{ top: '65%' }}></div>
        )}
      </div>

      {!isDelayed && (
        <button className="btn-secondary" onClick={handleSimulateDelay} style={{ marginBottom: '16px' }}>
          Simulate Sync (Delay)
        </button>
      )}
      
      <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-grey)', fontStyle: 'italic' }}>
        {isDelayed ? "Real-time sync ensures both parties see exactly the same truth instantly." : "Click above to see real-time state synchronization."}
      </div>
    </div>
  );

  return (
    <div>
      <div className="sub-tabs">
        <div className={`sub-tab ${view === 'customer' ? 'active' : ''}`} onClick={() => setView('customer')}>👤 Customer View</div>
        <div className={`sub-tab ${view === 'leader' ? 'active' : ''}`} onClick={() => setView('leader')}>👥 Community Leader View</div>
        {isProposed && <div className={`sub-tab ${view === 'side' ? 'active' : ''}`} onClick={() => setView('side')}>📊 Side-by-Side</div>}
      </div>

      {view === 'customer' && (isProposed ? <CustomerAfter /> : <CustomerBefore />)}
      {view === 'leader' && (isProposed ? <LeaderAfter /> : <LeaderBefore />)}
      {view === 'side' && isProposed && <SideBySide />}

      <div style={{ padding: '0 16px 24px' }}>
        <table className="impact-table">
          <thead>
            <tr>
              <th colSpan="3">Module 1 — Delivery Commitment Tracker</th>
            </tr>
            <tr style={{ backgroundColor: '#F3F4F6', color: 'var(--text-charcoal)' }}>
              <th>Metric</th>
              <th>Before</th>
              <th>After</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: '600' }}>Delivery date visibility</td>
              <td>🔴 Vague 3-8 day window</td>
              <td>🟢 Locked committed date</td>
            </tr>
            <tr>
              <td style={{ fontWeight: '600' }}>Leader trust protection</td>
              <td>🔴 Blindsided by delays</td>
              <td>🟢 Alerted before customer</td>
            </tr>
            <tr>
              <td style={{ fontWeight: '600' }}>Support escalations</td>
              <td>🔴 High — no proactive info</td>
              <td>🟢 Low — alerts kill uncertainty</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
