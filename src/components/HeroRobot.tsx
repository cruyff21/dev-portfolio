import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const SPRING_TRACK = { stiffness: 120, damping: 18, mass: 0.5 };

export function HeroRobot() {
  const [blinking, setBlinking] = useState(false);

  const eyeRawX = useMotionValue(0);
  const eyeRawY = useMotionValue(0);
  const headRawX = useMotionValue(0);
  const headRawY = useMotionValue(0);

  const eyeX = useSpring(eyeRawX, SPRING_TRACK);
  const eyeY = useSpring(eyeRawY, SPRING_TRACK);
  const headX = useSpring(headRawX, SPRING_TRACK);
  const headY = useSpring(headRawY, SPRING_TRACK);

  useEffect(() => {
    function handleMove(event: MouseEvent) {
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      eyeRawX.set(nx * 5.5);
      eyeRawY.set(ny * 3.5);
      headRawX.set(nx * 4);
      headRawY.set(ny * 3);
    }

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [eyeRawX, eyeRawY, headRawX, headRawY]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 150);
    }, 3800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.78, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-[#ff497c]/15 blur-2xl" />
      <div className="pointer-events-none absolute h-24 w-24 translate-x-6 rounded-full bg-[#00bea3]/15 blur-2xl" />

      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ x: headX, y: headY }}
        className="relative"
      >
        <svg
          width="116"
          height="112"
          viewBox="0 0 116 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
        >
          <defs>
            <linearGradient id="robotBody" x1="16" y1="26" x2="100" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#323e4f" />
              <stop offset="100%" stopColor="#1b232e" />
            </linearGradient>
            <linearGradient id="robotVisor" x1="26" y1="42" x2="90" y2="74" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10151d" />
              <stop offset="100%" stopColor="#171f2b" />
            </linearGradient>
            <linearGradient id="robotRing" x1="18" y1="26" x2="98" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#ff497c" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#00bea3" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          <line
            x1="58"
            y1="14"
            x2="58"
            y2="28"
            stroke="#94a3b8"
            strokeOpacity="0.55"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <motion.circle
            cx="58"
            cy="11"
            r="5"
            fill="#ff497c"
            animate={{ opacity: [0.65, 1, 0.65], scale: [0.92, 1.15, 0.92] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '58px 11px' }}
          />
          <circle cx="58" cy="11" r="9" fill="#ff497c" fillOpacity="0.2" />

          <rect x="10" y="48" width="9" height="22" rx="4.5" fill="#27313f" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <rect x="97" y="48" width="9" height="22" rx="4.5" fill="#27313f" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />

          <rect
            x="18"
            y="28"
            width="80"
            height="60"
            rx="22"
            fill="url(#robotBody)"
            stroke="url(#robotRing)"
            strokeWidth="1.8"
          />

          <rect
            x="27"
            y="39"
            width="62"
            height="36"
            rx="14"
            fill="url(#robotVisor)"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.2"
          />

          <motion.g style={{ x: eyeX, y: eyeY }}>
            <motion.rect
              x="40"
              y="50"
              width="10"
              height="14"
              rx="5"
              fill="#00bea3"
              animate={{ scaleY: blinking ? 0.12 : 1 }}
              transition={{ duration: 0.1 }}
              style={{ transformOrigin: '45px 57px' }}
            />
            <motion.rect
              x="66"
              y="50"
              width="10"
              height="14"
              rx="5"
              fill="#00bea3"
              animate={{ scaleY: blinking ? 0.12 : 1 }}
              transition={{ duration: 0.1 }}
              style={{ transformOrigin: '71px 57px' }}
            />
            <circle cx="43.5" cy="53.5" r="1.8" fill="#ffffff" fillOpacity="0.9" />
            <circle cx="69.5" cy="53.5" r="1.8" fill="#ffffff" fillOpacity="0.9" />
          </motion.g>

          <path
            d="M49 80C51.8 82.4 64.2 82.4 67 80"
            stroke="#ff497c"
            strokeOpacity="0.7"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <ellipse cx="58" cy="103" rx="22" ry="4" fill="#000000" fillOpacity="0.32" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
