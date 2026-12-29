'use client';

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { GLOBAL_CITIES, type EnChartApiResponse } from '@/lib/ziwei/en-dictionary';
import { TwelvePalaceBoard } from '@/components/en-chart/TwelvePalaceBoard';
import styles from './en-chart.module.css';

const EASE_APPLE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function dotColorHex(key: 'lu' | 'quan' | 'ke' | 'ji') {
  if (key === 'lu') return 'var(--c-lu)';
  if (key === 'quan') return 'var(--c-quan)';
  if (key === 'ke') return 'var(--c-ke)';
  return 'var(--c-ji)';
}

function EnChartWorkspace() {
  const searchParams = useSearchParams();

  const [date, setDate] = useState(searchParams.get('date') ?? '1991-06-09');
  const [time, setTime] = useState(
    searchParams.get('time') && searchParams.get('time') !== 'unknown'
      ? searchParams.get('time')!
      : '06:20',
  );
  const [timeUnknown, setTimeUnknown] = useState(searchParams.get('time') === 'unknown');
  const [gender, setGender] = useState<'female' | 'male'>(
    searchParams.get('gender') === 'female' ? 'female' : 'male',
  );
  const [cityId, setCityId] = useState(searchParams.get('city') ?? 'singapore');
  const [dst, setDst] = useState(searchParams.get('dst') === '1');
  const [leap, setLeap] = useState(searchParams.get('leap') ?? 'split');
  const [lateZishi, setLateZishi] = useState(searchParams.get('lateZishi') ?? 'next-day');
  const [showRefine, setShowRefine] = useState(false);

  const [appearance, setAppearance] = useState<'light' | 'dark'>('light');
  const [data, setData] = useState<EnChartApiResponse | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<number>(2);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, restDelta: 0.001 });

  const fetchChart = useCallback(
    async (opts: {
      date: string;
      time: string;
      timeUnknown: boolean;
      gender: 'female' | 'male';
      cityId: string;
      dst: boolean;
      leap: string;
      lateZishi: string;
      updateUrl?: boolean;
    }) => {
      setLoading(true);
      setError(null);

      const qs = new URLSearchParams({
        date: opts.date,
        time: opts.timeUnknown ? 'unknown' : opts.time,
        gender: opts.gender,
        city: opts.cityId,
        dst: opts.dst ? '1' : '0',
        leap: opts.leap,
        lateZishi: opts.lateZishi,
      });

      if (opts.updateUrl && typeof window !== 'undefined') {
        const shareQs = new URLSearchParams({
          date: opts.date,
          time: opts.timeUnknown ? 'unknown' : opts.time,
          gender: opts.gender,
          city: opts.cityId,
        });
        if (opts.dst) shareQs.set('dst', '1');
        window.history.replaceState(null, '', `/en-chart?${shareQs.toString()}`);
      }

      try {
        const res = await fetch(`/api/en-chart?${qs.toString()}`);
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || 'Failed to compute chart.');
        const typed = json as EnChartApiResponse;
        setData(typed);
        setSelectedBranch(typed.meta.mingGongBranch);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load chart.');
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    void fetchChart({
      date,
      time,
      timeUnknown,
      gender,
      cityId,
      dst,
      leap,
      lateZishi,
      updateUrl: false,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void fetchChart({
      date,
      time,
      timeUnknown,
      gender,
      cityId,
      dst,
      leap,
      lateZishi,
      updateUrl: true,
    });
  }

  async function handleCopyShareLink() {
    if (typeof window === 'undefined') return;
    const shareQs = new URLSearchParams({
      date,
      time: timeUnknown ? 'unknown' : time,
      gender,
      city: cityId,
    });
    if (dst) shareQs.set('dst', '1');
    const url = `${window.location.origin}/en-chart?${shareQs.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      window.prompt('Copy chart URL:', url);
    }
  }

  function jumpToPalace(branch: number) {
    setSelectedBranch(branch);
    document.getElementById('palaces')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const selectedPalace = useMemo(() => {
    if (!data) return null;
    return data.palaces.find((p) => p.branch === selectedBranch) ?? data.palaces[0];
  }, [data, selectedBranch]);

  const geometry = useMemo(() => {
    if (!data) return null;
    const byB = (b: number) => data.palaces.find((p) => p.branch === b);
    return {
      trineA: byB((selectedBranch + 4) % 12),
      trineB: byB((selectedBranch + 8) % 12),
      opp: byB((selectedBranch + 6) % 12),
      prev: byB((selectedBranch + 11) % 12),
      next: byB((selectedBranch + 1) % 12),
    };
  }, [data, selectedBranch]);

  const canonHits = data
    ? [
        ...data.classicalTables.dingGui.map((x) => ({ ...x, canon: 'Nobility Canon (DingGui)' })),
        ...data.classicalTables.dingFu.map((x) => ({ ...x, canon: 'Wealth Canon (DingFu)' })),
        ...data.classicalTables.dingPin.map((x) => ({ ...x, canon: 'Caution Canon (DingPin)' })),
      ]
    : [];

  return (
    <MotionConfig reducedMotion="user">
      <div className={styles.root} data-appearance={appearance}>
        {/* Apple translucent sticky header with hairline scroll indicator */}
        <header className={styles.navbar}>
          <div className={`${styles.wrap} ${styles.navInner}`}>
            <Link href="/en-chart" className={styles.brand}>
              Purple Star
            </Link>

            <nav className={styles.navLinks} aria-label="Sections">
              <a href="#palaces" className={styles.navLink}>Palaces</a>
              <a href="#patterns" className={styles.navLink}>Formations</a>
              <a href="#chapters" className={styles.navLink}>Chapters</a>
              <a href="#relationships" className={styles.navLink}>Partnership</a>
              <a href="#sources" className={styles.navLink}>Sources</a>
            </nav>

            <div className={styles.navActions}>
              <button
                id="share-link-btn"
                type="button"
                onClick={handleCopyShareLink}
                className={styles.navPill}
              >
                {copiedLink ? 'Copied' : 'Share'}
              </button>
              <button
                id="appearance-toggle-btn"
                type="button"
                onClick={() => setAppearance((a) => (a === 'light' ? 'dark' : 'light'))}
                className={styles.navPill}
              >
                {appearance === 'light' ? 'Dark' : 'Light'}
              </button>
              <Link href="/chart" className={styles.navPill}>
                中文
              </Link>
            </div>
          </div>
          <motion.div className={styles.scrollProgress} style={{ scaleX: smoothProgress }} />
        </header>

        <main>
          {/* ── Band 1: Pure White Hero + Floating Ouranic Cast Bar ── */}
          <section className={styles.heroBand}>
            <div className={styles.wrap}>
              <motion.div
                className={styles.heroInner}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE_APPLE }}
              >
                <div className={styles.eyebrow}>Zi Wei Dou Shu · True Solar Time</div>
                <h1 className={styles.heroH1}>
                  Clarity across
                  <br />
                  twelve palaces.
                </h1>
                <p className={styles.heroLead}>
                  An evidence-first Eastern birth chart. Inspect real star brightness, geometric
                  alignments, classical formations, and ten-year chapters — without guesswork.
                </p>
              </motion.div>

              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: EASE_APPLE }}
                aria-label="Cast Birth Chart"
              >
                <div className={styles.castBar}>
                  <div className={styles.castGrid}>
                    <div className={styles.field}>
                      <label htmlFor="ec-date" className={styles.fieldLabel}>Birth Date</label>
                      <input
                        id="ec-date"
                        type="date"
                        min="1900-01-01"
                        max="2050-12-31"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={styles.fieldInput}
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="ec-time" className={styles.fieldLabel}>Local Time</label>
                      <input
                        id="ec-time"
                        type="time"
                        disabled={timeUnknown}
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className={styles.fieldInput}
                        style={{ opacity: timeUnknown ? 0.35 : 1 }}
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="ec-gender" className={styles.fieldLabel}>Polarity</label>
                      <select
                        id="ec-gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value === 'female' ? 'female' : 'male')}
                        className={styles.fieldSelect}
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="ec-city" className={styles.fieldLabel}>Birth City</label>
                      <select
                        id="ec-city"
                        disabled={timeUnknown}
                        value={cityId}
                        onChange={(e) => setCityId(e.target.value)}
                        className={styles.fieldSelect}
                        style={{ opacity: timeUnknown ? 0.35 : 1 }}
                      >
                        {GLOBAL_CITIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button id="cast-submit-btn" type="submit" disabled={loading} className={styles.castBtn}>
                      {loading ? 'Casting…' : 'Cast ↑'}
                    </button>
                  </div>
                </div>

                <div className={styles.refineToggleRow}>
                  <button
                    type="button"
                    onClick={() => setShowRefine((v) => !v)}
                    className={styles.refineBtn}
                    aria-expanded={showRefine}
                  >
                    {showRefine ? 'Hide calibration options −' : 'Calibration options (DST, leap month, late Zi) +'}
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {showRefine && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_APPLE }}
                      className={styles.refineDrawer}
                    >
                      <label className={styles.checkLabel}>
                        <input
                          type="checkbox"
                          checked={timeUnknown}
                          onChange={(e) => setTimeUnknown(e.target.checked)}
                        />
                        Time unknown (use noon)
                      </label>
                      <label className={styles.checkLabel}>
                        <input
                          type="checkbox"
                          disabled={timeUnknown}
                          checked={dst}
                          onChange={(e) => setDst(e.target.checked)}
                        />
                        Daylight Saving active (−1h)
                      </label>
                      <label className={styles.checkLabel}>
                        Leap month
                        <select
                          value={leap}
                          onChange={(e) => setLeap(e.target.value)}
                          className={styles.miniSelect}
                        >
                          <option value="split">Split at 15th</option>
                          <option value="prev-month">Previous month</option>
                          <option value="next-month">Next month</option>
                          <option value="origin-month">Keep leap month</option>
                        </select>
                      </label>
                      <label className={styles.checkLabel}>
                        23:00–23:59
                        <select
                          value={lateZishi}
                          onChange={(e) => setLateZishi(e.target.value)}
                          className={styles.miniSelect}
                        >
                          <option value="next-day">Next day</option>
                          <option value="current-day">Same day</option>
                        </select>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && (
                  <p className={styles.errorNote} role="alert">
                    {error}
                  </p>
                )}
              </motion.form>
            </div>
          </section>

          {data && (
            <>
              {/* ── Band 2: Quiet Borderless Apple Spec Strip ── */}
              <section className={styles.specBand} aria-label="Chart Summary">
                <div className={styles.wrap}>
                  <motion.div
                    className={styles.specRow}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EASE_APPLE }}
                  >
                    <div className={styles.specItem}>
                      <div className={styles.specKey}>Chart Hour</div>
                      <div className={styles.specVal}>{data.meta.chartDate.hourBranchEn}</div>
                      <div className={styles.specSub}>
                        {data.meta.chartDate.year}-{String(data.meta.chartDate.month).padStart(2, '0')}-
                        {String(data.meta.chartDate.day).padStart(2, '0')}
                      </div>
                    </div>
                    <div className={styles.specItem}>
                      <div className={styles.specKey}>Bureau</div>
                      <div className={styles.specVal}>{data.meta.wuxingJuEn}</div>
                      <div className={styles.specSub}>{data.meta.yinYangGenderEn}</div>
                    </div>
                    <div className={styles.specItem}>
                      <div className={styles.specKey}>Life Anchor</div>
                      <div className={styles.specVal}>
                        {data.summary.lifeStarsEn.length > 0
                          ? data.summary.lifeStarsEn.join(' & ')
                          : 'Empty Palace'}
                      </div>
                      <div className={styles.specSub}>
                        {data.meta.mingZhuEn} · {data.meta.shenZhuEn}
                      </div>
                    </div>
                    <div className={styles.specItem}>
                      <div className={styles.specKey}>Lunar Date</div>
                      <div className={styles.specVal}>{data.meta.lunarDate.split(' ')[0]}</div>
                      <div className={styles.specSub}>{data.meta.lunarDate.split(' ')[1]}</div>
                    </div>
                    <div className={styles.specItem}>
                      <div className={styles.specKey}>Verified Hits</div>
                      <div className={styles.specVal}>
                        {data.patterns.length + canonHits.length} formations
                      </div>
                      <div className={styles.specSub}>
                        {data.classicalTables.dingZa.length} timed windows
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* ── Band 3: Minimalist 12-Palace Board + Borderless Inspector ── */}
              <section id="palaces" className={styles.bandLight}>
                <div className={styles.wrap}>
                  <motion.div
                    className={styles.sectionHead}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: EASE_APPLE }}
                  >
                    <div className={styles.eyebrow}>Twelve Palaces · Sanfang Sizheng</div>
                    <h2 className={styles.sectionH2}>Geometry made visible.</h2>
                    <p className={styles.sectionSub}>
                      Select any palace to trace its trine harmonies (solid) and opposite axis
                      (dashed). Full star brightness, auxiliary stars, and natal gods appear beside
                      the grid — keeping the chart itself calm.
                    </p>
                  </motion.div>

                  <div className={styles.boardLayout}>
                    <TwelvePalaceBoard
                      data={data}
                      selectedBranch={selectedBranch}
                      onSelectBranch={setSelectedBranch}
                    />

                    <aside className={styles.inspector} aria-label="Selected Palace Details">
                      <AnimatePresence mode="wait">
                        {selectedPalace && geometry && (
                          <motion.div
                            key={selectedPalace.branch}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.26, ease: EASE_APPLE }}
                          >
                            <div className={styles.insEyebrow}>
                              {selectedPalace.stemEn}-{selectedPalace.branchEn} · {selectedPalace.zodiac}
                              {selectedPalace.daXianAge
                                ? ` · Ages ${selectedPalace.daXianAge[0]}–${selectedPalace.daXianAge[1]}`
                                : ''}
                            </div>
                            <h3 className={styles.insTitle}>{selectedPalace.fullEn}</h3>
                            <p className={styles.insSub}>{selectedPalace.domain}</p>

                            <div className={styles.insGeometry}>
                              <span>
                                Trine:{' '}
                                <button
                                  type="button"
                                  className={styles.geoBtn}
                                  onClick={() => setSelectedBranch(geometry.trineA!.branch)}
                                >
                                  {geometry.trineA?.shortEn}
                                </button>
                                ,{' '}
                                <button
                                  type="button"
                                  className={styles.geoBtn}
                                  onClick={() => setSelectedBranch(geometry.trineB!.branch)}
                                >
                                  {geometry.trineB?.shortEn}
                                </button>
                              </span>
                              <span>
                                Opposite:{' '}
                                <button
                                  type="button"
                                  className={styles.geoBtn}
                                  onClick={() => setSelectedBranch(geometry.opp!.branch)}
                                >
                                  {geometry.opp?.shortEn}
                                </button>
                              </span>
                              <span>
                                Flanked by {geometry.prev?.shortEn} &amp; {geometry.next?.shortEn}
                              </span>
                            </div>

                            {selectedPalace.isEmpty && (
                              <p className={styles.insEmptyNote}>
                                This palace holds no resident major stars and borrows axis influence
                                from{' '}
                                <button
                                  type="button"
                                  className={styles.geoBtn}
                                  onClick={() => setSelectedBranch(selectedPalace.oppositeBranch)}
                                >
                                  {geometry.opp?.fullEn}
                                </button>
                                .
                              </p>
                            )}

                            <div className={styles.insGroupTitle}>Major Stars</div>
                            {selectedPalace.stars.filter((s) => s.type === 'major').length > 0 ? (
                              selectedPalace.stars
                                .filter((s) => s.type === 'major')
                                .map((s) => (
                                  <div key={s.nameZh} className={styles.insRow}>
                                    <strong>{s.nameEn}</strong>
                                    <span className={styles.insRowRight}>
                                      {s.siHuaEn && (
                                        <span
                                          style={{
                                            color: dotColorHex(s.siHuaEn.colorKey),
                                            fontWeight: 600,
                                          }}
                                        >
                                          {s.siHuaEn.en}
                                        </span>
                                      )}
                                      {s.brightnessMeta && <span>{s.brightnessMeta.label}</span>}
                                    </span>
                                  </div>
                                ))
                            ) : (
                              <div className={styles.insEmptyNote}>None resident.</div>
                            )}

                            {selectedPalace.stars.filter((s) => s.type !== 'major').length > 0 && (
                              <>
                                <div className={styles.insGroupTitle}>
                                  Auxiliary &amp; Minor ({selectedPalace.stars.filter((s) => s.type !== 'major').length})
                                </div>
                                {selectedPalace.stars
                                  .filter((s) => s.type !== 'major')
                                  .map((s) => (
                                    <div key={`${s.nameZh}-${s.type}`} className={styles.insRow}>
                                      <span>{s.nameEn}</span>
                                      <span className={styles.insRowRight}>
                                        {s.siHuaEn && (
                                          <span
                                            style={{
                                              color: dotColorHex(s.siHuaEn.colorKey),
                                              fontWeight: 600,
                                            }}
                                          >
                                            {s.siHuaEn.en}
                                          </span>
                                        )}
                                        <span>{s.type}</span>
                                      </span>
                                    </div>
                                  ))}
                              </>
                            )}

                            <div className={styles.insGroupTitle}>Twelve Gods</div>
                            <div className={styles.insRow}>
                              <span>Doctor Cycle</span>
                              <span className={styles.insRowRight}>{selectedPalace.boshiShen.en}</span>
                            </div>
                            <div className={styles.insRow}>
                              <span>Year Cycle</span>
                              <span className={styles.insRowRight}>{selectedPalace.suiQianShen.en}</span>
                            </div>
                            <div className={styles.insRow}>
                              <span>General Cycle</span>
                              <span className={styles.insRowRight}>{selectedPalace.jiangQianShen.en}</span>
                            </div>

                            <div className={styles.insDotLegend}>
                              <span><span className={styles.legendDot} style={{ background: 'var(--c-lu)' }} />Lu (Flow)</span>
                              <span><span className={styles.legendDot} style={{ background: 'var(--c-quan)' }} />Quan (Drive)</span>
                              <span><span className={styles.legendDot} style={{ background: 'var(--c-ke)' }} />Ke (Clarity)</span>
                              <span><span className={styles.legendDot} style={{ background: 'var(--c-ji)' }} />Ji (Friction)</span>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </aside>
                  </div>
                </div>
              </section>

              {/* ── Band 4: Classical Formations & Evidence (Soft Gray) ── */}
              <section id="patterns" className={styles.bandSoft}>
                <div className={styles.wrap}>
                  <motion.div
                    className={styles.sectionHead}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EASE_APPLE }}
                  >
                    <div className={styles.eyebrow}>Pattern Engine · Rule-Verified</div>
                    <h2 className={styles.sectionH2}>Every claim leaves a trail.</h2>
                    <p className={styles.sectionSub}>
                      Computed across {data.classicalTables.totals.dingGuiJudgeable} nobility,{' '}
                      {data.classicalTables.totals.dingFuJudgeable} wealth,{' '}
                      {data.classicalTables.totals.dingPinJudgeable} caution, and{' '}
                      {data.classicalTables.totals.dingZaJudgeable} timed rules from the classical
                      canon. Expand any entry to inspect the underlying condition logic.
                    </p>
                  </motion.div>

                  <div className={styles.editorialList}>
                    {data.patterns.length > 0 ? (
                      data.patterns.map((pat, i) => (
                        <motion.article
                          key={pat.name}
                          className={styles.editorialRow}
                          initial={{ opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.2), ease: EASE_APPLE }}
                        >
                          <div>
                            <div className={styles.edMeta}>
                              {pat.level} · {pat.palacesEn.join(', ')}
                            </div>
                            <h3 className={styles.edTitle}>{pat.titleEn}</h3>
                          </div>
                          <div>
                            <p className={styles.edBody}>{pat.summaryEn}</p>
                            {pat.sourceEn && <div className={styles.edSource}>Source: {pat.sourceEn}</div>}
                            {pat.conditions && (
                              <details className={styles.disclosure}>
                                <summary>View verification logic &amp; original record</summary>
                                <div className={styles.disclosureBody}>
                                  <div><strong>Original name:</strong> {pat.name}</div>
                                  <div><strong>Required:</strong> {pat.conditions.required.join('; ')}</div>
                                  {pat.conditions.bonus && pat.conditions.bonus.length > 0 && (
                                    <div><strong>Bonus:</strong> {pat.conditions.bonus.join('; ')}</div>
                                  )}
                                  {pat.conditions.breaking && pat.conditions.breaking.length > 0 && (
                                    <div><strong>Breaking:</strong> {pat.conditions.breaking.join('; ')}</div>
                                  )}
                                </div>
                              </details>
                            )}
                          </div>
                        </motion.article>
                      ))
                    ) : (
                      <div className={styles.editorialRow}>
                        <div className={styles.edMeta}>Structural Note</div>
                        <p className={styles.edBody}>
                          No strict named formation fired for this chart’s Life trine — examine the
                          twelve-palace geometry and timed windows below.
                        </p>
                      </div>
                    )}
                  </div>

                  {canonHits.length > 0 && (
                    <>
                      <div className={styles.subSectionLabel}>Canonical Table Matches</div>
                      <div className={styles.editorialList}>
                        {canonHits.map((hit) => (
                          <article key={`${hit.canon}-${hit.no}`} className={styles.editorialRow}>
                            <div>
                              <div className={styles.edMeta}>
                                {hit.canon} · #{hit.no}
                              </div>
                              <h3 className={styles.edTitle}>{hit.titleEn}</h3>
                            </div>
                            <div>
                              <p className={styles.edBody}>{hit.summaryEn}</p>
                              <div className={styles.edSource}>{hit.statusEn}</div>
                              <details className={styles.disclosure}>
                                <summary>View original canon text</summary>
                                <div className={styles.disclosureBody}>
                                  <strong>{hit.name}</strong> — {hit.note}
                                </div>
                              </details>
                            </div>
                          </article>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </section>

              {/* ── Band 5: 10-Year Life Chapters (Pure White) ── */}
              <section id="chapters" className={styles.bandLight}>
                <div className={styles.wrap}>
                  <motion.div
                    className={styles.sectionHead}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EASE_APPLE }}
                  >
                    <div className={styles.eyebrow}>Da Xian · Twelve Decades</div>
                    <h2 className={styles.sectionH2}>Life unfolds in ten-year chapters.</h2>
                    <p className={styles.sectionSub}>
                      Each decade shifts your focal palace and activates a fresh set of Four
                      Transformations. Tap any chapter to highlight its palace above.
                    </p>
                  </motion.div>

                  <div className={styles.decadeGrid}>
                    {data.daXians.map((dx, i) => (
                      <motion.button
                        key={dx.index}
                        type="button"
                        onClick={() => jumpToPalace(dx.palaceBranch)}
                        className={`${styles.decadeItem} ${dx.isCurrent ? styles.decadeCurrent : ''}`}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: Math.min(i * 0.03, 0.25), ease: EASE_APPLE }}
                      >
                        <div className={styles.decadeAge}>
                          {dx.startAge}–{dx.endAge}
                        </div>
                        <div className={styles.decadeYear}>
                          {dx.startYear ? `${dx.startYear}–${dx.startYear + 9}` : ''}
                          {dx.isCurrent ? ' · Current' : ''}
                        </div>
                        <div className={styles.decadePalace}>{dx.palaceNameEn}</div>
                        <div className={styles.decadeSiHua}>
                          {[dx.stemEn, dx.branchEn].filter(Boolean).join('-')}
                          {dx.siHua ? ` · Lu ${dx.siHua.luEn}` : ''}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── Band 6: Partnership & Public-Domain Sources (Soft Gray) ── */}
              <section id="relationships" className={styles.bandSoft}>
                <div className={styles.wrap}>
                  <div className={styles.twoColEditorial}>
                    {/* Left: Partnership */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, ease: EASE_APPLE }}
                    >
                      <div className={styles.eyebrow}>Spouse Palace</div>
                      <h2 className={styles.sectionH2} style={{ marginBottom: 24 }}>
                        Partnership dynamics.
                      </h2>
                      {data.spouseReading.palaceStars.map((st) => (
                        <div key={st.nameZh} style={{ marginBottom: 32 }}>
                          <div className={styles.edMeta}>
                            {st.nameEn}
                            {st.borrowed ? ' · Borrowed from Career axis' : ''}
                          </div>
                          <p className={styles.spouseLead}>{st.enSummary}</p>
                          <div className={styles.traitRow}>
                            <span className={styles.traitKey}>Favorable conditions</span>
                            {st.enFavorable}
                          </div>
                          <div className={styles.traitRow}>
                            <span className={styles.traitKey}>Watch for</span>
                            {st.enCaution}
                          </div>
                          <div className={styles.traitRow}>
                            <span className={styles.traitKey}>Partner temperament</span>
                            {st.enTraits}
                          </div>
                          <div className={styles.traitRow}>
                            <span className={styles.traitKey}>Timing rhythm</span>
                            {st.enTiming}
                          </div>
                        </div>
                      ))}

                      {data.spouseReading.siHuaImpacts.map((imp) => (
                        <div key={`${imp.starZh}-${imp.siHua}`} className={styles.traitRow}>
                          <span className={styles.traitKey}>
                            {imp.starEn} · {imp.siHuaEn}
                          </span>
                          {imp.enDetail}
                        </div>
                      ))}
                    </motion.div>

                    {/* Right: Public-Domain Sources */}
                    <motion.div
                      id="sources"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.6, delay: 0.08, ease: EASE_APPLE }}
                    >
                      <div className={styles.eyebrow}>Public-Domain Texts</div>
                      <h2 className={styles.sectionH2} style={{ marginBottom: 24 }}>
                        Classical sources.
                      </h2>
                      <p className={styles.sectionSub} style={{ marginBottom: 24 }}>
                        Matched directly against historical texts inside this repository. Expand any
                        reference to inspect the original Chinese passage.
                      </p>
                      {data.classicalExcerpts.slice(0, 6).map((ex) => (
                        <article key={ex.id} className={styles.classicEntry}>
                          <div className={styles.classicMeta}>
                            {ex.bookTitleEn} · {ex.matchedTermEn}
                          </div>
                          <details className={styles.disclosure} style={{ marginTop: 0 }}>
                            <summary>Read original passage</summary>
                            <div className={styles.disclosureBody}>
                              <p className={styles.classicHanzi}>{ex.text}</p>
                            </div>
                          </details>
                        </article>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>

        <footer className={styles.footer}>
          <div className={styles.wrap}>
            <p style={{ margin: '0 0 6px' }}>
              For cultural research, historical study, and self-reflection only. Does not constitute
              medical, legal, financial, or predictive advice. In classical practice, relative-palace
              readings (Parents, Siblings, Children) serve as gentle context only.
            </p>
            <p style={{ margin: 0 }}>
              Built on the open-source{' '}
              <a href="https://github.com/Renhuai123/ziwei-doushu" target="_blank" rel="noopener noreferrer">
                ziwei-doushu
              </a>{' '}
              calculation engine (MIT) and public-domain classics. No non-commercial verbatim course
              quotes are included.
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

export default function EnChartPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: '100dvh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            color: '#6e6e73',
          }}
        >
          Loading chart…
        </div>
      }
    >
      <EnChartWorkspace />
    </Suspense>
  );
}
