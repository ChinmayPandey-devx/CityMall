import React, { useState } from 'react';
import { Truck, PackageX, Lightbulb, Bell, ArrowLeft, Building2 } from 'lucide-react';
import Module1Delivery from './components/Module1Delivery';
import Module2Return from './components/Module2Return';
import Module3Insights from './components/Module3Insights';

function App() {
  const [activeTab, setActiveTab] = useState('delivery'); // 'delivery', 'return', 'insights'
  const [isProposed, setIsProposed] = useState(false);

  return (
    <div className={activeTab === 'insights' && isProposed && window.innerWidth > 1024 ? "full-width-frame" : "mobile-frame"}>
      {/* Header */}
      <div className="app-header">
        <div className="header-title">
          <ArrowLeft size={20} color="#1A1A1A" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Building2 size={20} color="#E8341A" fill="#E8341A" />
            <span>CityMall</span>
          </div>
        </div>
        <Bell size={20} color="#1A1A1A" />
      </div>

      {/* Global Before/After Toggle */}
      <div className="toggle-container">
        <div 
          className={`toggle-pill ${isProposed ? 'right' : ''}`}
        ></div>
        <div 
          className={`toggle-btn ${!isProposed ? 'active' : ''}`} 
          onClick={() => setIsProposed(false)}
        >
          <span className="dot red"></span> Current Experience
        </div>
        <div 
          className={`toggle-btn ${isProposed ? 'active' : ''}`} 
          onClick={() => setIsProposed(true)}
        >
          <span className="dot green"></span> Proposed Experience
        </div>
      </div>

      {/* Content Area */}
      <div className="scroll-area">
        {activeTab === 'delivery' && <Module1Delivery isProposed={isProposed} />}
        {activeTab === 'return' && <Module2Return isProposed={isProposed} />}
        {activeTab === 'insights' && <Module3Insights isProposed={isProposed} />}
      </div>

      {/* Bottom Tab Bar */}
      <div className="bottom-tab-bar">
        <div className="active-indicator" style={{ 
          width: '33.33%', 
          left: activeTab === 'delivery' ? '0%' : activeTab === 'return' ? '33.33%' : '66.66%'
        }}></div>
        <div 
          className={`tab-item ${activeTab === 'delivery' ? 'active' : ''}`}
          onClick={() => setActiveTab('delivery')}
        >
          <Truck size={24} className="icon" />
          <span className="label">Delivery</span>
        </div>
        <div 
          className={`tab-item ${activeTab === 'return' ? 'active' : ''}`}
          onClick={() => setActiveTab('return')}
        >
          <PackageX size={24} className="icon" />
          <span className="label">Returns</span>
        </div>
        <div 
          className={`tab-item ${activeTab === 'insights' ? 'active' : ''}`}
          onClick={() => setActiveTab('insights')}
        >
          <Lightbulb size={24} className="icon" />
          <span className="label">Insights</span>
        </div>
      </div>
    </div>
  );
}

export default App;
