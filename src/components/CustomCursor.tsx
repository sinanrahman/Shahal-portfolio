import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        setCursorLabel(cursorEl.dataset.cursor || '');
        setIsInteractive(true);
        return;
      }

      const clickable = target?.closest('a, button, [role="button"]');
      setCursorLabel('');
      setIsInteractive(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const hasLabel = cursorLabel.length > 0;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      {/* Precision center dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: hasLabel ? 0 : isInteractive ? 0.5 : 1,
          opacity: hasLabel ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B8FF2E]"
      />

      {/* Magnetic outer ring / contextual pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hasLabel ? 78 : isInteractive ? 46 : 34,
          height: hasLabel ? 32 : isInteractive ? 46 : 34,
          borderRadius: 999,
          backgroundColor: hasLabel
            ? 'rgba(184, 255, 46, 0.94)'
            : isInteractive
              ? 'rgba(184, 255, 46, 0.08)'
              : 'rgba(255, 255, 255, 0)',
          borderColor: hasLabel
            ? 'rgba(184, 255, 46, 1)'
            : isInteractive
              ? 'rgba(184, 255, 46, 0.7)'
              : 'rgba(255, 255, 255, 0.28)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border backdrop-blur-[2px]"
      >
        {hasLabel && (
          <span className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-[#0A0B0D] uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
}
