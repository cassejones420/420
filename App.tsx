
import React, { useState, useMemo, useEffect } from 'react';
import { calendarData, DayData, ElementType } from './data';

// --- Icons (SVG) ---
const Icons = {
  Fire: () => <span style={{ fontSize: '2rem' }}>🔥</span>,
  Water: () => <span style={{ fontSize: '2rem' }}>💧</span>,
  Earth: () => <span style={{ fontSize: '2rem' }}>🌿</span>,
  Air: () => <span style={{ fontSize: '2rem' }}>🌬️</span>,
  Scissors: () => <span>✂️</span>,
  Drop: () => <span>💧</span>,
  Seed: () => <span>🌱</span>,
  Basket: () => <span>🧺</span>,
  Shield: () => <span>🛡️</span>,
  Pot: () => <span>🪴</span>,
  Poop: () => <span>💩</span>, // Adubação
  Calendar: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
  ),
  Home: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  ),
  ChevronLeft: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  ),
  ChevronRight: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  )
};

const getTagIcon = (tag: string) => {
  switch (tag) {
    case 'Poda': return <Icons.Scissors />;
    case 'Rega': return <Icons.Drop />;
    case 'Clones': return <Icons.Scissors />;
    case 'Sementes': return <Icons.Seed />;
    case 'Colheita': return <Icons.Basket />;
    case 'Pragas': return <Icons.Shield />;
    case 'Transplante': return <Icons.Pot />;
    case 'Adubação': return <Icons.Poop />;
    default: return <span>•</span>;
  }
};

// --- Styles Helpers ---
const getElementColor = (element: ElementType) => {
  switch (element) {
    case 'Fogo': return 'var(--color-fire)';
    case 'Água': return 'var(--color-water)';
    case 'Terra': return 'var(--color-earth)';
    case 'Ar': return 'var(--color-air)';
    default: return '#fff';
  }
};

const getElementGradient = (element: ElementType) => {
   switch (element) {
    case 'Fogo': return 'linear-gradient(135deg, rgba(255,82,82,0.2) 0%, rgba(255,82,82,0.05) 100%)';
    case 'Água': return 'linear-gradient(135deg, rgba(64,196,255,0.2) 0%, rgba(64,196,255,0.05) 100%)';
    case 'Terra': return 'linear-gradient(135deg, rgba(105,240,174,0.2) 0%, rgba(105,240,174,0.05) 100%)';
    case 'Ar': return 'linear-gradient(135deg, rgba(224,224,224,0.2) 0%, rgba(224,224,224,0.05) 100%)';
    default: return 'none';
  } 
}

// --- Components ---

const Dashboard = ({ date, data }: { date: Date, data: DayData | undefined }) => {
  if (!data) return <div className="p-4 text-center">Dados não disponíveis para esta data.</div>;

  const goodFor = data.tags;
  // Simples heurística para "Evitar"
  const badFor = [];
  if (data.element === 'Fogo') badFor.push('Transplantes delicados');
  if (data.element === 'Ar') badFor.push('Rega excessiva');

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20 animate-fade-in">
      <div className="p-6 pt-10">
        <h1 className="text-3xl font-bold text-white mb-1">
          {date.toLocaleDateString('pt-BR', { weekday: 'long' })}
        </h1>
        <p className="text-lg text-secondary mb-6 opacity-80">
          {date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>

        {/* Main Card */}
        <div 
          className="rounded-3xl p-6 mb-6 relative overflow-hidden border border-white/10 shadow-lg"
          style={{ background: getElementGradient(data.element) }}
        >
          <div className="absolute top-4 right-4 opacity-20 transform scale-150">
            {data.element === 'Fogo' && <Icons.Fire />}
            {data.element === 'Água' && <Icons.Water />}
            {data.element === 'Terra' && <Icons.Earth />}
            {data.element === 'Ar' && <Icons.Air />}
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-full bg-surface/50 backdrop-blur-md">
                {data.element === 'Fogo' && <Icons.Fire />}
                {data.element === 'Água' && <Icons.Water />}
                {data.element === 'Terra' && <Icons.Earth />}
                {data.element === 'Ar' && <Icons.Air />}
            </div>
            <div>
              <p className="text-sm uppercase tracking-wider opacity-70">Elemento</p>
              <h2 className="text-2xl font-bold" style={{ color: getElementColor(data.element) }}>
                {data.element}
              </h2>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm uppercase tracking-wider opacity-70">Lua & Signo</p>
            <p className="text-xl font-semibold text-white">
              {data.phase} em {data.sign}
            </p>
          </div>

          <div className="bg-surface/30 backdrop-blur-md rounded-xl p-4 border border-white/5">
            <p className="text-sm text-neon font-bold uppercase mb-1">Ação Recomendada</p>
            <p className="text-lg leading-snug">{data.action}</p>
          </div>
        </div>

        {/* Action Lists */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface p-4 rounded-2xl border border-white/5">
            <h3 className="text-green-400 font-bold mb-3 flex items-center gap-2">
              <span>✅</span> Bom para
            </h3>
            <ul className="space-y-2">
              {goodFor.length > 0 ? goodFor.map((tag, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-lg">{getTagIcon(tag)}</span> {tag}
                </li>
              )) : <li className="text-sm opacity-50">Consulte a descrição</li>}
            </ul>
          </div>

          <div className="bg-surface p-4 rounded-2xl border border-white/5">
            <h3 className="text-red-400 font-bold mb-3 flex items-center gap-2">
              <span>🚫</span> Evitar
            </h3>
             <ul className="space-y-2">
              {badFor.length > 0 ? badFor.map((item, i) => (
                <li key={i} className="text-sm opacity-80">• {item}</li>
              )) : <li className="text-sm opacity-50">Nada específico</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalendarView = ({ 
  currentDate, 
  onSelectDate 
}: { 
  currentDate: Date, 
  onSelectDate: (d: Date) => void 
}) => {
  const [viewMonth, setViewMonth] = useState(new Date(currentDate));

  const daysInMonth = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  }, [viewMonth]);

  const offsetDays = useMemo(() => {
    const firstDay = daysInMonth[0].getDay(); // 0 = Sunday
    return Array(firstDay).fill(null);
  }, [daysInMonth]);

  const changeMonth = (delta: number) => {
    const newDate = new Date(viewMonth);
    newDate.setMonth(newDate.getMonth() + delta);
    setViewMonth(newDate);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-24 animate-fade-in p-4 pt-10">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-white/10">
          <Icons.ChevronLeft />
        </button>
        <h2 className="text-xl font-bold capitalize">
          {viewMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
        </h2>
        <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-white/10">
          <Icons.ChevronRight />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2 text-center mb-2">
        {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => (
          <span key={d} className="text-xs text-white/50 font-bold">{d}</span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-4 gap-x-2">
        {offsetDays.map((_, i) => <div key={`empty-${i}`} />)}
        
        {daysInMonth.map(d => {
          const iso = d.toISOString().split('T')[0];
          const data = calendarData[iso];
          const isSelected = d.toDateString() === currentDate.toDateString();
          const isToday = d.toDateString() === new Date(2026, 0, 15).toDateString(); // Mock "Today"

          return (
            <button
              key={iso}
              onClick={() => onSelectDate(d)}
              className={`
                relative flex flex-col items-center justify-center h-12 rounded-xl transition-all
                ${isSelected ? 'bg-white/10 border border-primary' : 'hover:bg-white/5'}
              `}
            >
              <span className={`text-sm ${isToday ? 'text-neon font-bold' : 'text-white/80'}`}>
                {d.getDate()}
              </span>
              {data && (
                <div 
                  className="w-2 h-2 rounded-full mt-1"
                  style={{ backgroundColor: getElementColor(data.element) }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <div className="flex items-center gap-2 text-xs text-white/60">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-fire)' }} /> Fogo
        </div>
        <div className="flex items-center gap-2 text-xs text-white/60">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-water)' }} /> Água
        </div>
        <div className="flex items-center gap-2 text-xs text-white/60">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-earth)' }} /> Terra
        </div>
        <div className="flex items-center gap-2 text-xs text-white/60">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--color-air)' }} /> Ar
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // Mock start date to Jan 15, 2026 for demo purposes, since real date is 2024/25
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 15));
  const [activeTab, setActiveTab] = useState<'dashboard' | 'calendar'>('dashboard');

  const dayData = useMemo(() => {
    const iso = currentDate.toISOString().split('T')[0];
    return calendarData[iso];
  }, [currentDate]);

  return (
    <div className="flex flex-col h-full bg-bg text-text-primary font-sans">
      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'dashboard' ? (
          <Dashboard date={currentDate} data={dayData} />
        ) : (
          <CalendarView 
            currentDate={currentDate} 
            onSelectDate={(d) => {
              setCurrentDate(d);
              setActiveTab('dashboard'); // Auto switch back to detail on selection
            }} 
          />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="h-16 bg-surface border-t border-white/5 flex items-center justify-around z-10 safe-area-bottom">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'dashboard' ? 'text-neon' : 'text-white/40'}`}
        >
          <Icons.Home />
          <span className="text-[10px] font-bold uppercase tracking-wide">Hoje</span>
        </button>
        <button 
          onClick={() => setActiveTab('calendar')}
          className={`flex flex-col items-center gap-1 p-2 ${activeTab === 'calendar' ? 'text-neon' : 'text-white/40'}`}
        >
          <Icons.Calendar />
          <span className="text-[10px] font-bold uppercase tracking-wide">Calendário</span>
        </button>
      </div>
      
      {/* Tailwind-like utilities injected via style for simplicity in this environment */}
      <style>{`
        .bg-bg { background-color: var(--bg-color); }
        .bg-surface { background-color: var(--surface-color); }
        .text-neon { color: var(--primary-color); }
        .text-secondary { color: var(--text-secondary); }
        .border-primary { border-color: var(--primary-color); }
        
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .flex-1 { flex: 1; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .justify-center { justify-content: center; }
        .justify-around { justify-content: space-around; }
        .gap-1 { gap: 0.25rem; }
        .gap-2 { gap: 0.5rem; }
        .gap-4 { gap: 1rem; }
        .gap-y-4 { row-gap: 1rem; }
        .gap-x-2 { column-gap: 0.5rem; }
        
        .p-2 { padding: 0.5rem; }
        .p-3 { padding: 0.75rem; }
        .p-4 { padding: 1rem; }
        .p-6 { padding: 1.5rem; }
        .pt-10 { padding-top: 2.5rem; }
        .pb-20 { padding-bottom: 5rem; }
        .pb-24 { padding-bottom: 6rem; }
        .mb-1 { margin-bottom: 0.25rem; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-3 { margin-bottom: 0.75rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mt-1 { margin-top: 0.25rem; }
        .mt-8 { margin-top: 2rem; }
        
        .w-2 { width: 0.5rem; }
        .h-2 { height: 0.5rem; }
        .h-12 { height: 3rem; }
        .h-16 { height: 4rem; }
        .h-full { height: 100%; }
        
        .text-center { text-align: center; }
        .text-xs { font-size: 0.75rem; }
        .text-sm { font-size: 0.875rem; }
        .text-lg { font-size: 1.125rem; }
        .text-xl { font-size: 1.25rem; }
        .text-2xl { font-size: 1.5rem; }
        .text-3xl { font-size: 1.875rem; }
        
        .font-bold { font-weight: 700; }
        .font-semibold { font-weight: 600; }
        .uppercase { text-transform: uppercase; }
        .capitalize { text-transform: capitalize; }
        .tracking-wide { letter-spacing: 0.025em; }
        .tracking-wider { letter-spacing: 0.05em; }
        .leading-snug { line-height: 1.375; }
        
        .rounded-full { border-radius: 9999px; }
        .rounded-xl { border-radius: 0.75rem; }
        .rounded-2xl { border-radius: 1rem; }
        .rounded-3xl { border-radius: 1.5rem; }
        
        .border { border-width: 1px; }
        .border-t { border-top-width: 1px; }
        .border-white\\/5 { border-color: rgba(255, 255, 255, 0.05); }
        .border-white\\/10 { border-color: rgba(255, 255, 255, 0.1); }
        
        .bg-white\\/5 { background-color: rgba(255, 255, 255, 0.05); }
        .bg-white\\/10 { background-color: rgba(255, 255, 255, 0.1); }
        .hover\\:bg-white\\/5:hover { background-color: rgba(255, 255, 255, 0.05); }
        .hover\\:bg-white\\/10:hover { background-color: rgba(255, 255, 255, 0.1); }
        
        .opacity-20 { opacity: 0.2; }
        .opacity-40 { opacity: 0.4; }
        .opacity-50 { opacity: 0.5; }
        .opacity-60 { opacity: 0.6; }
        .opacity-70 { opacity: 0.7; }
        .opacity-80 { opacity: 0.8; }
        
        .relative { position: relative; }
        .absolute { position: absolute; }
        .top-4 { top: 1rem; }
        .right-4 { right: 1rem; }
        .z-10 { z-index: 10; }
        
        .overflow-hidden { overflow: hidden; }
        .overflow-y-auto { overflow-y: auto; }
        
        .shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
        .backdrop-blur-md { backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
        .transform { transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y)); }
        .scale-150 { transform: scale(1.5); }
        
        .grid { display: grid; }
        .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .grid-cols-7 { grid-template-columns: repeat(7, minmax(0, 1fr)); }
        
        button { background: none; border: none; cursor: pointer; color: inherit; font-family: inherit; }
        
        .text-green-400 { color: #4ade80; }
        .text-red-400 { color: #f87171; }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        
        .safe-area-bottom { padding-bottom: env(safe-area-inset-bottom); }
      `}</style>
    </div>
  );
}
