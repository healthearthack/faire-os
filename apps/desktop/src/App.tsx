import React, { useState } from 'react';

interface Widget {
  id: string;
  type: 'weather' | 'sports';
  title: string;
  data: any;
  x: number;
  y: number;
}

export function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ type: string; content: string }>>([
    { type: 'system', content: "Faire OS v0.1 initialized. Type 'weather in montreal' or 'sports scores'..." }
  ]);
  const [widgets, setWidgets] = useState<Widget[]>([]);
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
      
      if (lower.includes('weather') || lower.includes('weatehr') || lower.includes('forecast')) {
        setMessages((prev) => [...prev, { type: 'system', content: "Spawned weather telemetry widget on desktop canvas." }]);
        setWidgets((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            type: 'weather',
            title: 'MONTREAL TELEMETRY',
            data: { temp: '24°C', condition: 'Mainly Clear', humidity: '92%', wind: 'WSW 7 km/h' },
            x: 100 + (prev.length * 30),
            y: 100 + (prev.length * 30)
          }
        ]);
      } else if (lower.includes('sport') || lower.includes('score') || lower.includes('game')) {
        setMessages((prev) => [...prev, { type: 'system', content: "Spawned live sports ticker widget on desktop canvas." }]);
        setWidgets((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            type: 'sports',
            title: 'LIVE SPORTS FEED // SCORES',
            data: [
              { match: 'MTL vs TOR', score: '4 - 2', status: 'FINAL' },
              { match: 'NYR vs BOS', score: '1 - 3', status: '3rd PD' }
            ],
            x: 150 + (prev.length * 30),
            y: 150 + (prev.length * 30)
          }
        ]);
      } else {
        setMessages((prev) => [...prev, { type: 'system', content: `Executed query: "${userQuery}". Core systems nominal.` }]);
      }
      setIsProcessing(false);
    }, 400);
  };

  const removeWidget = (id: string) => {
    setWidgets((prev) => prev.filter(w => w.id !== id));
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
      {/* Chalkboard Grid Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'radial-gradient(circle at 50% 50%, #111111 0%, #000000 100%)',
        zIndex: 1
      }} />

      {/* Render Canvas Widgets */}
      {widgets.map((widget) => (
        <div key={widget.id} style={{
          position: 'absolute',
          top: `${widget.y}px`,
          left: `${widget.x}px`,
          width: '320px',
          backgroundColor: 'rgba(10, 15, 12, 0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(0, 255, 204, 0.4)',
          borderRadius: '6px',
          boxShadow: '0 10px 30px rgba(0, 255, 204, 0.15)',
          padding: '16px',
          zIndex: 5,
          color: '#fff'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
            <span style={{ fontSize: '0.75rem', color: '#00ffcc', letterSpacing: '1px', fontWeight: 'bold' }}>{widget.title}</span>
            <button onClick={() => removeWidget(widget.id)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: '0.8rem' }}>[X]</button>
          </div>

          {widget.type === 'weather' && (
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '6px 0' }}>{widget.data.temp}</div>
              <div style={{ fontSize: '0.85rem', color: '#ccc' }}>Condition: {widget.data.condition}</div>
              <div style={{ fontSize: '0.85rem', color: '#ccc' }}>Humidity: {widget.data.humidity}</div>
              <div style={{ fontSize: '0.85rem', color: '#ccc' }}>Wind: {widget.data.wind}</div>
            </div>
          )}

          {widget.type === 'sports' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {widget.data.map((game: any, idx: number) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '8px', borderRadius: '4px', fontSize: '0.85rem' }}>
                  <span>{game.match}</span>
                  <span style={{ fontWeight: 'bold', color: '#00ffcc' }}>{game.score} <span style={{ fontSize: '0.65rem', color: '#888' }}>({game.status})</span></span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Glowing Orb Launcher */}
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

      {/* Terminal Overlay */}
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
              </div>
            ))}
            {isProcessing && <div style={{ color: '#666', fontStyle: 'italic', fontSize: '0.85rem' }}>Processing command node...</div>}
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
