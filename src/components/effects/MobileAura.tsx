/**
 * MobileAura - subtle ambient light effect for mobile.
 *
 * PERFORMANCE FIX: Previous implementation used 3 divs with CSS blur(80px-120px)
 * and animation: pulse infinite — but the pulse keyframe was never defined in CSS.
 * The animation never ran, but the blur cost was still paid on every paint.
 *
 * Replaced with static radial-gradient: zero blur, no animation = zero GPU overhead.
 */
export default function MobileAura() {
  return (
    <div
      className="md:hidden fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{
        background: [
          'radial-gradient(ellipse 80% 80% at 15% -10%, rgba(120, 150, 255, 0.15) 0%, transparent 60%)',
          'radial-gradient(ellipse 80% 80% at 85% 100%, rgba(255, 120, 150, 0.12) 0%, transparent 60%)',
          'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 70%)',
        ].join(', '),
      }}
    />
  );
}
