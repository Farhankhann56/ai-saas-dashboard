import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TOOL_SHOWCASE } from './toolShowcaseData';
import { useTypewriter } from './useTypewriter';

const AUTO_ADVANCE_MS = 6500;

function DemoBody({ tool }) {
  const { displayed: promptText, isDone: promptDone } = useTypewriter(tool.demo.prompt, {
    speedMs: 16,
  });
  const { displayed: responseText } = useTypewriter(tool.demo.response, {
    speedMs: 10,
    startDelayMs: promptDone ? 250 : 99999, // effectively "don't start until prompt is done"
  });

  return (
    <div className="space-y-4 font-mono text-[13px] leading-relaxed">
      <div className="flex gap-2.5">
        <span className="shrink-0 mt-0.5 h-5 w-5 rounded-full bg-border-light dark:bg-border-dark flex items-center justify-center text-[10px] font-sans font-semibold text-ink-light-muted dark:text-ink-dark-muted">
          Y
        </span>
        <p className="text-ink-light dark:text-ink-dark whitespace-pre-wrap">
          {promptText}
          {!promptDone && <span className="inline-block w-1.5 h-3.5 bg-primary-500 ml-0.5 align-middle animate-pulse" />}
        </p>
      </div>

      {promptDone && (
        <div className="flex gap-2.5">
          <span className="shrink-0 mt-0.5 h-5 w-5 rounded-full bg-primary-500 flex items-center justify-center text-[10px] font-sans font-semibold text-white">
            AI
          </span>
          <p className="text-ink-light-muted dark:text-ink-dark-muted whitespace-pre-wrap">
            {responseText}
          </p>
        </div>
      )}
    </div>
  );
}

export default function ToolSwitcherDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (prefersReducedMotion.current || isPaused) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % TOOL_SHOWCASE.length);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const activeTool = TOOL_SHOWCASE[activeIndex];

  return (
    <div
      className="w-full rounded-2xl border border-border-light dark:border-border-dark bg-surface-light-raised dark:bg-surface-dark-raised shadow-raised overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
            {/* Tab bar — clicking a tab jumps straight to that tool and pauses auto-advance briefly */}
      <div className="relative border-b border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
        <div className="flex overflow-x-auto scrollbar-thin snap-x snap-mandatory">
          {TOOL_SHOWCASE.map((tool, index) => {
            const Icon = tool.icon;
            const isActive = index === activeIndex;
            return (
              <button
                key={tool.slug}
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                  setIsPaused(true);
                  setTimeout(() => setIsPaused(false), AUTO_ADVANCE_MS);
                }}
                className={`
                  snap-start shrink-0 flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors
                  ${isActive
                    ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'border-transparent text-ink-light-muted dark:text-ink-dark-muted hover:text-ink-light dark:hover:text-ink-dark'}
                `}
              >
                <Icon size={14} />
                {tool.label}
              </button>
            );
          })}
        </div>
        {/* Mobile-only hint that there are more tabs to swipe to */}
        <div className="sm:hidden pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-surface-light dark:from-surface-dark to-transparent" />
      </div>

      {/* Demo body */}
      <div className="p-5 min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTool.slug}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <DemoBody tool={activeTool} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
