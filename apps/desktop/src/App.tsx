import React, { useState } from 'react';

interface Message {
  type: 'user' | 'system' | 'weather';
  content: string;
  data?: {
    temp: string;
    condition: string;
    humidity: string;
    wind: string;
  };
}

export function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { type: 'system', content: "Faire OS v0.1 initialized. Type 'weather in montreal'..." }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userQuery = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { type: 'user', content: `> ${userQuery}` }]);
    setIsProcessing(true);

    setTimeout(() => {
      const lower = userQuery.toLowerCase();
      // Flexible matching for weather + montreal (handles typos like 'weatehr' or extra words)
      const isWeatherQuery = (lower.includes('weather') || lower.includes('weatehr') || lower.includes('forecast')) && 
                             (lower.includes('montreal') || lower.includes('motreal'));

      if (isWeatherQuery) {
        setMessages((prev) => [
          ...prev,
          {
            type: 'weather',
            content: "Live telemetry retrieved for Montreal, QC:",
            data: { temp: "24°C", condition: "Mainly Clear", humidity: "92%", wind: "WSW 7 km/h" }
          }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { type: 'system', content: `Executed query: "${userQuery}". All core systems nominal.` }
        ]);
      }
      setIsProcessing(false);
    }, 400);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#000000',
      color: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      fontFamily: "'Courier New', Courier, monospace",
      position: 'relative',
      margin: 0,
      padding: 0
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'radial-gradient(circle at 50% 50%, #111111 0%, #000000 100%)',
        zIndex: 1
      }} />

      {!isChatOpen && (
        <div 
          onClick={() => setIsChatOpen(true)}
          style={{
            width: '130px',
            height: '130px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(120,120,120,0.8) 50%, rgba(0,0,0,1) 100%)',
            boxShadow: '0 0 50px rgba(255, 255, 255, 0.4), inset 0 0 25px rgba(255, 255, 255, 0.9)',
            cursor: 'pointer',
            zIndex: 2,
            transition: 'transform 0.2s ease',
          }}
          title="Click to open Faire OS Terminal"
        />
      )}

      {isChatOpen && (
        <div style={{
          position: 'absolute',
          width: '680px',
          height: '520px',
          backgroundColor: 'rgba(5, 5, 5, 0.9)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          borderRadius: '8px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.95)',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          padding: '22px',
          boxSizing: 'border-box',
          zIndex: 10
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.15)', paddingBottom: '10px' }}>
            <h3 style={{ margin: 0, fontSize: '0.85rem', letterSpacing: '2px', color: '#aaa' }}>FAIRE OS // COMMAND TERMINAL</h3>
            <button 
              onClick={() => setIsChatOpen(false)}
              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.4)', color: '#fff', padding: '3px 10px', fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              [ X ]
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '15px', fontSize: '0.9rem' }}>
            {messages.map((msg, index) => (
              <div key={index}>
                {msg.type === 'user' && <div style={{ color: '#fff' }}>{msg.content}</div>}
                {msg.type === 'system' && <div style={{ color: '#888' }}>{msg.content}</div>}
                {msg.type === 'weather' && msg.data && (
                  <div style={{ 
                    border: '1px solid rgba(0, 255, 204, 0.4)', 
                    padding: '14px', 
                    background: 'rgba(0, 20, 15, 0.75)', 
                    borderRadius: '4px',
                    marginTop: '6px',
                    boxShadow: '0 4px 20px rgba(0, 255, 204, 0.1)'
                  }}>
                    <div style={{ fontSize: '0.75rem', color: '#00ffcc', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>{msg.content}</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '4px 0', color: '#fff' }}>{msg.data.temp}</div>
                    <div style={{ fontSize: '0.85rem', color: '#ccc' }}>Condition: {msg.data.condition} &nbsp;|&nbsp; Humidity: {msg.data.humidity} &nbsp;|&nbsp; Wind: {msg.data.wind}</div>
                  </div>
                )}
              </div>
            ))}
            {isProcessing && <div style={{ color: '#666', fontStyle: 'italic', fontSize: '0.85rem' }}>Processing telemetry node...</div>}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type command / query..."
              autoFocus
              style={{
                flex: 1,
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
                padding: '10px 12px',
                fontSize: '0.9rem',
                fontFamily: 'inherit',
                outline: 'none',
                borderRadius: '4px'
              }}
            />
            <button 
              type="submit"
              style={{
                backgroundColor: '#fff',
                color: '#000',
                border: 'none',
                padding: '0 20px',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontFamily: 'inherit',
                borderRadius: '4px'
              }}
            >
              SEND
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default App;
