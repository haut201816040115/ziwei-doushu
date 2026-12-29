'use client';

import { motion } from 'framer-motion';
import type { EnChartApiResponse } from '@/lib/ziwei/en-dictionary';
import styles from '@/app/en-chart/en-chart.module.css';

// Traditional 4×4 ring mapping branch index -> [row (1..4), col (1..4)]
const BRANCH_GRID_POS: Record<number, { row: number; col: number }> = {
  5: { row: 1, col: 1 },
  6: { row: 1, col: 2 },
  7: { row: 1, col: 3 },
  8: { row: 1, col: 4 },
  9: { row: 2, col: 4 },
  10: { row: 3, col: 4 },
  11: { row: 4, col: 4 },
  0: { row: 4, col: 3 },
  1: { row: 4, col: 2 },
  2: { row: 4, col: 1 },
  3: { row: 3, col: 1 },
  4: { row: 2, col: 1 },
};

function getInnerAnchor(branch: number): { x: number; y: number } {
  const { row, col } = BRANCH_GRID_POS[branch];
  if (row === 1) return { x: Math.min(Math.max(col - 0.5, 1), 3), y: 1 };
  if (row === 4) return { x: Math.min(Math.max(col - 0.5, 1), 3), y: 3 };
  if (col === 1) return { x: 1, y: row - 0.5 };
  return { x: 3, y: row - 0.5 };
}

function dotColor(key: 'lu' | 'quan' | 'ke' | 'ji', isHome: boolean): string {
  if (isHome) return 'currentColor';
  if (key === 'lu') return 'var(--c-lu)';
  if (key === 'quan') return 'var(--c-quan)';
  if (key === 'ke') return 'var(--c-ke)';
  return 'var(--c-ji)';
}

interface TwelvePalaceBoardProps {
  data: EnChartApiResponse;
  selectedBranch: number;
  onSelectBranch: (branch: number) => void;
}

export function TwelvePalaceBoard({
  data,
  selectedBranch,
  onSelectBranch,
}: TwelvePalaceBoardProps) {
  const trineA = (selectedBranch + 4) % 12;
  const trineB = (selectedBranch + 8) % 12;
  const opposite = (selectedBranch + 6) % 12;

  const anchorHome = getInnerAnchor(selectedBranch);
  const anchorTrineA = getInnerAnchor(trineA);
  const anchorTrineB = getInnerAnchor(trineB);
  const anchorOpp = getInnerAnchor(opposite);

  const spring = { type: 'spring' as const, stiffness: 260, damping: 32, mass: 0.9 };

  return (
    <div className={styles.board} role="region" aria-label="12-Palace Zi Wei Dou Shu Chart">
      {/* Subtle animated Sanfang Sizheng geometry across the central 2×2 void */}
      <svg
        className={styles.boardSvg}
        viewBox="0 0 4 4"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.line
          animate={{ x1: anchorHome.x, y1: anchorHome.y, x2: anchorTrineA.x, y2: anchorTrineA.y }}
          transition={spring}
          stroke="currentColor"
          strokeWidth="0.013"
          strokeOpacity="0.24"
        />
        <motion.line
          animate={{ x1: anchorHome.x, y1: anchorHome.y, x2: anchorTrineB.x, y2: anchorTrineB.y }}
          transition={spring}
          stroke="currentColor"
          strokeWidth="0.013"
          strokeOpacity="0.24"
        />
        <motion.line
          animate={{ x1: anchorHome.x, y1: anchorHome.y, x2: anchorOpp.x, y2: anchorOpp.y }}
          transition={spring}
          stroke="currentColor"
          strokeWidth="0.013"
          strokeOpacity="0.22"
          strokeDasharray="0.065 0.05"
        />
        <motion.circle
          animate={{ cx: anchorHome.x, cy: anchorHome.y }}
          transition={spring}
          r="0.036"
          fill="currentColor"
        />
      </svg>

      {/* Quiet, unobstructed central 2×2 court */}
      <div className={styles.court}>
        <div className={styles.courtEyebrow}>Natal Configuration</div>
        <div className={styles.courtTitle}>{data.meta.wuxingJuEn}</div>
        <div className={styles.courtSub}>
          {data.meta.yinYangGenderEn}
          <br />
          Lunar {data.meta.lunarDate}
        </div>
        <div className={styles.courtMeta}>
          Life Master {data.meta.mingZhuEn} · Body {data.meta.shenZhuEn}
        </div>
      </div>

      {/* Ultra-clean Ouranic-style palace cells: main stars + palace + branch only */}
      {data.palaces.map((palace) => {
        const pos = BRANCH_GRID_POS[palace.branch];
        const isHome = palace.branch === selectedBranch;
        const role = isHome
          ? 'home'
          : palace.branch === trineA || palace.branch === trineB
            ? 'trine'
            : palace.branch === opposite
              ? 'opp'
              : 'muted';

        const majors = palace.stars.filter((s) => s.type === 'major');
        const hasNatalSiHua = palace.stars.some((s) => s.siHuaEn && s.type !== 'major');

        return (
          <button
            key={palace.branch}
            type="button"
            id={`palace-${palace.branch}`}
            data-role={role}
            onClick={() => onSelectBranch(palace.branch)}
            aria-pressed={isHome}
            className={styles.cell}
            style={{
              gridRow: pos.row,
              gridColumn: pos.col,
              borderRight: pos.col === 4 ? '0' : undefined,
              borderBottom: pos.row === 4 ? '0' : undefined,
            }}
          >
            <div className={styles.cellStars}>
              {majors.length > 0 ? (
                majors.map((star) => (
                  <div key={star.nameZh} className={styles.cellStarLine}>
                    <span className={styles.cellStarName}>{star.nameEn}</span>
                    {star.siHuaEn && (
                      <span
                        className={styles.siHuaDot}
                        title={`${star.siHuaEn.en} (${star.siHuaEn.gloss})`}
                        style={{ background: dotColor(star.siHuaEn.colorKey, isHome) }}
                      />
                    )}
                  </div>
                ))
              ) : (
                <span className={styles.cellEmpty}>Empty</span>
              )}
              {hasNatalSiHua && !isHome && (
                <span className={styles.auxMarker} title="Contains a transformed auxiliary star">
                  • Transformed
                </span>
              )}
            </div>

            <div className={styles.cellFoot}>
              <span className={styles.cellPalace}>
                {palace.shortEn}
                {palace.isMingGong ? ' ·' : ''}
              </span>
              <span className={styles.cellBranch}>{palace.branchEn}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
