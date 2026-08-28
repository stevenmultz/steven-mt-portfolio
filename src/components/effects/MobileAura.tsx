export default function MobileAura() {
  return (
    <div className="md:hidden fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-black">
      {/* Top Left Aura */}
      <div 
        className="absolute top-[-10%] left-[-20%] w-[70vw] h-[70vw] rounded-full bg-white/5 blur-[80px]"
        style={{ animation: 'pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}
      />
      
      {/* Bottom Right Aura */}
      <div 
        className="absolute bottom-[-10%] right-[-20%] w-[80vw] h-[80vw] rounded-full bg-white/5 blur-[100px]"
        style={{ animation: 'pulse 10s cubic-bezier(0.4, 0, 0.6, 1) infinite 2s' }}
      />

      {/* Center Aura */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] rounded-full bg-white/5 blur-[120px]"
        style={{ animation: 'pulse 12s cubic-bezier(0.4, 0, 0.6, 1) infinite 4s' }}
      />
    </div>
  );
}
