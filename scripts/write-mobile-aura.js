const fs = require('fs');
const content = /**
 * MobileAura - subtle ambient light effect for mobile.
 *
 * PERFORMANCE FIX: The previous implementation used 3 divs with blur-[80px],
 * blur-[100px], blur-[120px] and CSS animation: pulse infinite. Two problems:
 *   1. Large CSS blur on mobile forces expensive GPU composite passes every frame.
 *   2. The pulse keyframe was never defined in CSS (only waveScale exists),
 *      so the animation never ran - but the blur cost was still paid every paint.
 *
 * Replaced with a single static radial-gradient via CSS background.
 * No blur, no animation = zero GPU overhead. Visually equivalent ambient effect.
 */
export default function MobileAura() {
  return (
    <div
      className="md:hidden fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
      style={{
        background: [
          'radial-gradient(ellipse 90% 60% at 15% 10%, rgba(255,255,255,0.05) 0%, transparent 65%)',
          'radial-gradient(ellipse 90% 60% at 85% 90%, rgba(255,255,255,0.04) 0%, transparent 65%)',
          'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255,255,255,0.02) 0%, transparent 70%)',
        ].join(', '),
      }}
    />
  );
}
;
fs.writeFileSync('src/components/effects/MobileAura.tsx', content, 'utf8');
console.log('MobileAura.tsx written OK');
