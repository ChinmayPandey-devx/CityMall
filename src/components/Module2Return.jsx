import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Clock, PackageX, Camera, CameraIcon, Scan, Star, CheckSquare, Square } from 'lucide-react';

export default function Module2Return({ isProposed }) {
  const [view, setView] = useState('customer'); // customer, agent, leader
  const [step, setStep] = useState(1);
  const [isPhotoCaptured, setIsPhotoCaptured] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isQrScanned, setIsQrScanned] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [itemChecked, setItemChecked] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);

  useEffect(() => {
    setStep(1);
    setIsPhotoCaptured(false);
    setIsQrScanned(false);
    setIsConfirmed(false);
    setItemChecked(false);
  }, [isProposed, view]);

  const handleCapture = () => {
    setIsCapturing(true);
    setTimeout(() => {
      setIsCapturing(false);
      setIsPhotoCaptured(true);
      setStep(3);
    }, 1000);
  };

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setIsQrScanned(true);
      setStep(4);
    }, 1500);
  };

  const CustomerBefore = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>Order #CM-8801</div>
      
      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div style={{ color: 'var(--text-charcoal)', fontWeight: '600', marginBottom: '4px' }}>Cotton Kurti (Blue, Size M)</div>
        <div style={{ fontSize: '13px', color: 'var(--text-grey)', marginBottom: '8px' }}>₹349</div>
        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>Delivered: July 8</div>
        <div className="pill-badge" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', marginTop: '8px' }}>Return Requested — July 9</div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Return requested</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 9</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Pickup scheduled</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 10</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Clock size={16} color="var(--text-grey)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-grey)' }}>Return in transit</div>
              <div style={{ fontSize: '11px', color: 'var(--accent-primary)', fontWeight: '600' }}>Waiting for 3 days</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Clock size={16} color="var(--text-light)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-light)' }}>Return confirmed</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Clock size={16} color="var(--text-light)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-light)' }}>Refund processed</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0', border: '2px solid var(--accent-primary)', backgroundColor: '#FEF2F2' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
          <AlertTriangle size={18} color="var(--accent-primary)" />
          <span style={{ fontWeight: '700', fontSize: '14px', color: '#991B1B' }}>Payment Due: ₹349</span>
        </div>
        <div style={{ fontSize: '13px', color: '#991B1B', marginBottom: '12px' }}>Pay now to avoid account suspension</div>
        <button className="btn-primary" style={{ backgroundColor: '#991B1B' }}>Pay ₹349 Now</button>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0', backgroundColor: '#FFF' }}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
          {[1,2,3,4,5].map(i => <Star key={i} size={14} fill={i===1 ? '#E8341A' : 'none'} color={i===1 ? '#E8341A' : '#9CA3AF'} />)}
        </div>
        <div style={{ fontSize: '13px', color: 'var(--text-grey)', fontStyle: 'italic', marginBottom: '8px' }}>
          "I returned all items the day after delivery. The app never updated and later demanded payment for the same items. This is fraud."
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-light)', fontWeight: '600' }}>— App Store Review, Verified Purchase</div>
      </div>

      <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <AlertTriangle size={16} style={{ flexShrink: 0 }} />
        <span>Current — Physical return happened. App doesn't know. Customer gets penalized.</span>
      </div>
    </div>
  );

  const CustomerAfter = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>Order #CM-8801</div>
      
      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div style={{ color: 'var(--text-charcoal)', fontWeight: '600', marginBottom: '4px' }}>Cotton Kurti (Blue, Size M)</div>
        <div style={{ fontSize: '13px', color: 'var(--text-grey)', marginBottom: '8px' }}>₹349</div>
        <div className="pill-badge" style={{ backgroundColor: '#DCFCE7', color: '#166534' }}>Return Confirmed</div>
      </div>

      <div className="card slide-left-right" style={{ margin: '0 0 16px 0', border: '2px solid var(--success)', backgroundColor: '#F0FDF4' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
          <CheckCircle size={18} color="var(--success)" />
          <span style={{ fontWeight: '700', fontSize: '14px', color: '#166534' }}>No charges can be applied</span>
        </div>
        <div style={{ fontSize: '12px', color: '#166534' }}>Your return was confirmed at 2:47 PM on July 10. Our system has blocked any penalty charges automatically.</div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div className="timeline animated" style={{ '--progress': '80%' }}>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Return requested</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 9, 10:00 AM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Pickup scheduled</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 10, 2:00 PM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--success)' }}>Agent confirmed pickup</div>
              <div style={{ fontSize: '11px', color: 'var(--text-grey)' }}>July 10, 2:47 PM</div>
              <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginTop: '4px' }}>Rahul (Delivery Agent) scanned your item</div>
              <div 
                style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--accent-primary)', fontWeight: '600', cursor: 'pointer' }}
                onClick={() => setShowPhotoModal(true)}
              >
                <CameraIcon size={14} /> View photo proof
              </div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><CheckCircle size={16} color="var(--success)" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Return confirmed in system</div>
              <div style={{ fontSize: '11px', color: 'var(--text-light)' }}>July 10, 2:48 PM</div>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-icon"><Clock size={16} color="var(--warning)" className="spinner" /></div>
            <div className="timeline-content">
              <div style={{ fontSize: '13px', fontWeight: '600' }}>Refund processing</div>
              <div style={{ fontSize: '11px', color: 'var(--warning)', fontWeight: '600' }}>Expected by July 13</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <CheckCircle size={16} style={{ flexShrink: 0 }} color="#16A34A" />
        <span>Proposed — Agent scan = instant confirmation. Penalty blocked automatically. No dispute needed.</span>
      </div>

      {showPhotoModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ width: '100%', maxWidth: '300px', backgroundColor: 'var(--accent-secondary)', height: '300px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid #FFF', marginBottom: '16px' }}>
            <PackageX size={64} color="var(--accent-primary)" />
          </div>
          <button className="btn-secondary" style={{ backgroundColor: '#FFF', width: '200px' }} onClick={() => setShowPhotoModal(false)}>Close Photo</button>
        </div>
      )}
    </div>
  );

  const AgentBefore = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ backgroundColor: 'var(--text-charcoal)', color: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
        <div style={{ fontSize: '16px', fontWeight: '700' }}>Rahul</div>
        <div style={{ fontSize: '13px', color: '#D1D5DB' }}>Delivery Agent</div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontWeight: '700', fontSize: '16px' }}>Order #CM-8801</span>
          <span className="pill-badge" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C' }}>Return Pickup</span>
        </div>
        <div style={{ fontSize: '14px', marginBottom: '4px' }}><span style={{ color: 'var(--text-grey)' }}>Customer:</span> Priya Sharma, Gorakhpur</div>
        <div style={{ fontSize: '14px', marginBottom: '16px' }}><span style={{ color: 'var(--text-grey)' }}>Item:</span> Cotton Kurti (Blue, Size M)</div>

        <button className="btn-primary" onClick={() => setIsConfirmed(true)} disabled={isConfirmed}>
          {isConfirmed ? 'Pickup marked' : 'Mark as Picked Up'}
        </button>
      </div>

      {isConfirmed && (
        <div className="card slide-left-right" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', padding: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <AlertTriangle size={16} color="#B91C1C" style={{ marginTop: '2px' }} />
            <div style={{ fontSize: '12px', color: '#991B1B', fontStyle: 'italic' }}>
              Admin Note: System did not sync. Return status not updated in customer app for 72+ hours.
            </div>
          </div>
        </div>
      )}

      <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px', marginTop: '16px' }}>
        <AlertTriangle size={16} style={{ flexShrink: 0 }} />
        <span>Current Agent App — One tap with no verification. System sync fails silently.</span>
      </div>
    </div>
  );

  const AgentAfter = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
      <div style={{ backgroundColor: 'var(--text-charcoal)', color: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
        <div style={{ fontSize: '16px', fontWeight: '700' }}>Rahul</div>
        <div style={{ fontSize: '13px', color: '#D1D5DB' }}>Delivery Agent</div>
      </div>

      <div className="card" style={{ margin: '0 0 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          <span style={{ fontWeight: '700', fontSize: '16px' }}>Order #CM-8801</span>
          <span className="pill-badge" style={{ backgroundColor: '#FEE2E2', color: '#B91C1C' }}>Return Pickup</span>
        </div>
        <div style={{ fontSize: '14px', marginBottom: '4px' }}><span style={{ color: 'var(--text-grey)' }}>Customer:</span> Priya Sharma, Gorakhpur</div>
      </div>

      {!isConfirmed && (
        <div className="card" style={{ margin: '0 0 16px 0', padding: 0, overflow: 'hidden' }}>
          <div style={{ backgroundColor: 'var(--text-charcoal)', color: 'white', padding: '12px 16px', fontSize: '14px', fontWeight: '600' }}>
            Step {step} of 4: {step === 1 ? 'Verify Item' : step === 2 ? 'Capture Photo' : step === 3 ? 'Scan QR' : 'Confirm'}
          </div>
          
          <div style={{ padding: '16px' }}>
            {step === 1 && (
              <div className="fade-in">
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>Verify the item before marking pickup</div>
                <div style={{ backgroundColor: '#F3F4F6', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px' }}>
                  <div style={{ fontWeight: '600' }}>Cotton Kurti</div>
                  <div>Color: Blue | Size: M | ₹349</div>
                </div>
                <div 
                  style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '16px', cursor: 'pointer' }}
                  onClick={() => setItemChecked(!itemChecked)}
                >
                  {itemChecked ? <CheckSquare size={20} color="var(--accent-primary)" /> : <Square size={20} color="var(--text-grey)" />}
                  <span style={{ fontSize: '13px', fontWeight: '500' }}>Item matches the order details</span>
                </div>
                <button className="btn-primary" disabled={!itemChecked} onClick={() => setStep(2)}>Next →</button>
              </div>
            )}

            {step === 2 && (
              <div className="fade-in">
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', textAlign: 'center' }}>Take a photo of the item</div>
                
                <div style={{ width: '200px', height: '200px', border: isPhotoCaptured ? 'none' : '2px dashed var(--accent-primary)', borderRadius: '8px', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: isPhotoCaptured ? 'var(--accent-secondary)' : '#FFF' }}>
                  {isCapturing ? (
                    <Clock size={32} color="var(--accent-primary)" className="spinner" />
                  ) : isPhotoCaptured ? (
                    <PackageX size={64} color="var(--accent-primary)" />
                  ) : (
                    <Camera size={32} color="var(--accent-primary)" />
                  )}
                </div>

                {!isPhotoCaptured && (
                  <button className="btn-primary" onClick={handleCapture} disabled={isCapturing} style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    <CameraIcon size={18} /> Capture Photo
                  </button>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="fade-in">
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', textAlign: 'center' }}>Or scan the order QR code</div>
                
                <div className="qr-scanner">
                  <div className="qr-corners qr-tl"></div>
                  <div className="qr-corners qr-tr"></div>
                  <div className="qr-corners qr-bl"></div>
                  <div className="qr-corners qr-br"></div>
                  {isScanning && <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                    <Scan size={32} color="var(--accent-primary)" className="spinner" />
                  </div>}
                </div>

                <button className="btn-primary" onClick={handleScan} disabled={isScanning} style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
                  <Scan size={18} /> Scan QR
                </button>
              </div>
            )}

            {step === 4 && (
              <div className="fade-in">
                <div style={{ backgroundColor: '#F0FDF4', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><CheckCircle size={16} color="var(--success)" /> Item verified</div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><CheckCircle size={16} color="var(--success)" /> Photo captured</div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}><CheckCircle size={16} color="var(--success)" /> QR matched: Order #CM-8801</div>
                </div>
                
                <button className="btn-primary" onClick={() => setIsConfirmed(true)}>Confirm Pickup</button>
              </div>
            )}
          </div>
        </div>
      )}

      {isConfirmed && (
        <div className="card fade-in" style={{ margin: '0 0 16px 0', border: '2px solid var(--success)', backgroundColor: '#F0FDF4', textAlign: 'center', padding: '24px 16px' }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 16px' }}>
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01" className="draw-check"></polyline>
          </svg>
          <div style={{ fontSize: '16px', fontWeight: '700', color: '#166534', marginBottom: '8px' }}>Pickup confirmed and synced</div>
          <div style={{ fontSize: '13px', color: '#15803D', marginBottom: '4px' }}>Customer app updated instantly</div>
          <div style={{ fontSize: '13px', color: '#15803D' }}>Community Leader notified</div>
        </div>
      )}

      <div style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '12px', borderRadius: '8px', fontSize: '12px', fontWeight: '600', display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <CheckCircle size={16} style={{ flexShrink: 0 }} color="#16A34A" />
        <span>Proposed Agent App — Verification before confirmation. Sync is instant and automatic.</span>
      </div>

      {isConfirmed && (
        <div className="toast">
          <CheckCircle size={18} color="var(--success)" />
          Return confirmed for Priya Sharma
        </div>
      )}
    </div>
  );

  const LeaderView = () => (
    <div className="fade-in" style={{ padding: '0 16px' }}>
       <div style={{ backgroundColor: 'var(--text-charcoal)', color: 'white', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
        <div style={{ fontSize: '16px', fontWeight: '700' }}>Sunita Devi</div>
        <div style={{ fontSize: '13px', color: '#D1D5DB' }}>Community Leader, Gorakhpur</div>
      </div>
      
      <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '12px' }}>Return Status Update</div>

      {!isProposed ? (
        <div className="card" style={{ margin: '0 0 16px 0', borderLeft: '4px solid var(--text-grey)' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Clock size={16} color="var(--text-grey)" />
            <span style={{ fontSize: '14px', fontWeight: '600' }}>Priya's return status: Unknown</span>
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-grey)', marginTop: '8px' }}>System has not updated. Action needed: Contact support.</div>
        </div>
      ) : (
        <div className="card" style={{ margin: '0 0 16px 0', borderLeft: '4px solid var(--success)', backgroundColor: '#F0FDF4' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <CheckCircle size={16} color="var(--success)" />
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#166534' }}>Priya's return confirmed at 2:47 PM</span>
          </div>
          <div style={{ fontSize: '12px', color: '#15803D', marginTop: '8px' }}>No action needed. Customer has been notified.</div>
        </div>
      )}
    </div>
  );

  return (
    <div>
      <div className="sub-tabs">
        <div className={`sub-tab ${view === 'customer' ? 'active' : ''}`} onClick={() => setView('customer')}>👤 Customer View</div>
        <div className={`sub-tab ${view === 'agent' ? 'active' : ''}`} onClick={() => setView('agent')}>🚴 Pickup Agent View</div>
        <div className={`sub-tab ${view === 'leader' ? 'active' : ''}`} onClick={() => setView('leader')}>👥 Community Leader View</div>
      </div>

      {view === 'customer' && (isProposed ? <CustomerAfter /> : <CustomerBefore />)}
      {view === 'agent' && (isProposed ? <AgentAfter /> : <AgentBefore />)}
      {view === 'leader' && <LeaderView />}

      <div style={{ padding: '0 16px 24px' }}>
        <table className="impact-table">
          <thead>
            <tr>
              <th colSpan="3">Module 2 — Return Confirmation Loop</th>
            </tr>
            <tr style={{ backgroundColor: '#F3F4F6', color: 'var(--text-charcoal)' }}>
              <th>Metric</th>
              <th>Before</th>
              <th>After</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: '600' }}>False penalty charges</td>
              <td>🔴 Common — sync gap</td>
              <td>🟢 Blocked until scan confirmed</td>
            </tr>
            <tr>
              <td style={{ fontWeight: '600' }}>Return status sync</td>
              <td>🔴 Manual, slow, unreliable</td>
              <td>🟢 Instant — agent scan triggers update</td>
            </tr>
            <tr>
              <td style={{ fontWeight: '600' }}>First-timer retention</td>
              <td>🔴 One bad experience = churn</td>
              <td>🟢 Proof of return = trust maintained</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
