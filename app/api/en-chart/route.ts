/**
 * Server-side Evidence API for `/en-chart`.
 *
 * Runs the repository's real calculation & classical pattern engines:
 * - generateTrueSolarChart / generateChart (lib/ziwei/chart-entry.ts & algorithm.ts)
 * - detectPatterns + getMingGongSummary (lib/ziwei/patterns.ts)
 * - detectDingGui (27), detectDingFu (6), detectDingPin (8), detectDingZa (8)
 * - boshiShenName / suiQianShenName / jiangQianShenName (lib/ziwei/shier-shen.ts)
 * - STAR_IN_FUQI_GU & SIHUA_IN_FUQI_GU (lib/ziwei/heming-knowledge.ts) — `ni_quote` STRIPPED
 * - Public-domain classic excerpts (lib/classics/data/*)
 */

import { NextRequest, NextResponse } from 'next/server';
import { generateChart, type LunarMonthPolicy } from '@/lib/ziwei/algorithm';
import { generateTrueSolarChart } from '@/lib/ziwei/chart-entry';
import { detectPatterns, getMingGongSummary } from '@/lib/ziwei/patterns';
import { detectDingGui, DING_GUI_JUDGEABLE } from '@/lib/ziwei/patterns-dinggui';
import { detectDingFu, DING_FU_JUDGEABLE } from '@/lib/ziwei/patterns-dingfu';
import { detectDingPin, DING_PIN_JUDGEABLE } from '@/lib/ziwei/patterns-dingpin';
import { detectDingZa, DING_ZA_JUDGEABLE } from '@/lib/ziwei/patterns-dingza';
import {
  boshiShenName,
  jiangQianShenName,
  shierShenLabel,
  suiQianShenName,
} from '@/lib/ziwei/shier-shen';
import { STAR_IN_FUQI_GU, SIHUA_IN_FUQI_GU } from '@/lib/ziwei/heming-knowledge';
import { getDaXianStartYear } from '@/lib/ziwei/yunxian-context';
import { ALL_BOOKS } from '@/lib/classics';
import {
  BRANCH_EN,
  BRANCH_ZODIAC,
  GLOBAL_CITIES,
  SIHUA_EN,
  SPOUSE_STAR_EN_SUMMARY,
  STEM_EN,
  WUXING_JU_EN,
  YINYANG_GENDER_EN,
  getBrightnessMeta,
  getPalaceMeta,
  getStarEn,
  normalizePalaceKey,
  type EnChartApiResponse,
} from '@/lib/ziwei/en-dictionary';
import {
  CLASSIC_BOOK_EN,
  SIHUA_SPOUSE_EN,
  SPOUSE_STAR_EN_FULL,
  translatePatternName,
  translateStatus,
} from '@/lib/ziwei/en-patterns';
import type { LateZishiRule } from '@/lib/ziwei/true-solar-time';

const VALID_LEAP: LunarMonthPolicy[] = ['split', 'next-month', 'prev-month', 'origin-month'];
const VALID_LATE_ZISHI: LateZishiRule[] = ['next-day', 'current-day'];

function parseDate(raw: string | null): { year: number; month: number; day: number } | null {
  if (!raw) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (year < 1900 || year > 2050) return null;
  return { year, month, day };
}

function parseTime(raw: string | null): { hour: number; minute: number } | null {
  if (!raw) return null;
  const m = /^(\d{2}):(\d{2})$/.exec(raw.trim());
  if (!m) return null;
  const hour = Number(m[1]);
  const minute = Number(m[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute };
}

function subtractOneHour(
  date: { year: number; month: number; day: number },
  time: { hour: number; minute: number },
) {
  const dt = new Date(Date.UTC(date.year, date.month - 1, date.day, time.hour, time.minute));
  dt.setUTCHours(dt.getUTCHours() - 1);
  return {
    date: { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1, day: dt.getUTCDate() },
    time: { hour: dt.getUTCHours(), minute: dt.getUTCMinutes() },
  };
}

function findClassicalExcerpts(terms: string[], limit = 6): EnChartApiResponse['classicalExcerpts'] {
  const uniqueTerms = Array.from(new Set(terms.filter((t) => t.length >= 2)));
  const hits: EnChartApiResponse['classicalExcerpts'] = [];
  const seenIds = new Set<string>();

  for (const term of uniqueTerms) {
    if (hits.length >= limit) break;
    for (const book of ALL_BOOKS) {
      if (hits.length >= limit) break;
      for (const chapter of book.chapters) {
        if (hits.length >= limit) break;
        for (const p of chapter.paragraphs) {
          if (hits.length >= limit) break;
          if (seenIds.has(p.id)) continue;
          if (p.text.includes(term)) {
            seenIds.add(p.id);
            hits.push({
              id: p.id,
              bookTitle: book.title,
              bookTitleEn: CLASSIC_BOOK_EN[book.title] ?? book.title,
              chapterTitle: chapter.title,
              text: p.text,
              matchedTerm: term,
              matchedTermEn: getStarEn(term) !== term ? getStarEn(term) : translatePatternName(term).title,
            });
            break;
          }
        }
      }
    }
  }
  return hits;
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const dateParam = sp.get('date') ?? '1996-08-14';
  const timeParam = sp.get('time'); // empty/missing means unknown birth time
  const genderParam = sp.get('gender') === 'male' ? 'male' : 'female';
  const cityId = sp.get('city') ?? 'nyc';
  const dstChecked = sp.get('dst') === '1';
  const leapParam = (sp.get('leap') ?? 'split') as LunarMonthPolicy;
  const lateZishiParam = (sp.get('lateZishi') ?? 'next-day') as LateZishiRule;

  const leapMonth: LunarMonthPolicy = VALID_LEAP.includes(leapParam) ? leapParam : 'split';
  const lateZishi: LateZishiRule = VALID_LATE_ZISHI.includes(lateZishiParam) ? lateZishiParam : 'next-day';

  const parsedDate = parseDate(dateParam);
  if (!parsedDate) {
    return NextResponse.json(
      { error: 'Please provide a valid Gregorian date between 1900-01-01 and 2050-12-31.' },
      { status: 400 },
    );
  }

  const city = GLOBAL_CITIES.find((c) => c.id === cityId) ?? GLOBAL_CITIES[0];
  const parsedTime = timeParam && timeParam !== 'unknown' ? parseTime(timeParam) : null;

  try {
    let chart;
    let trueSolarNote: string;

    if (parsedTime) {
      const adjusted = dstChecked
        ? subtractOneHour(parsedDate, parsedTime)
        : { date: parsedDate, time: parsedTime };

      chart = generateTrueSolarChart(
        {
          year: adjusted.date.year,
          month: adjusted.date.month,
          day: adjusted.date.day,
          hour: 0,
          gender: genderParam,
          city: city.label,
          longitude: city.longitude,
        },
        {
          year: adjusted.date.year,
          month: adjusted.date.month,
          day: adjusted.date.day,
          clockHour: adjusted.time.hour,
          clockMinute: adjusted.time.minute,
          utcOffsetMinutes: city.utcOffsetMinutes,
        },
        { leapMonth, lateZishi },
      );

      trueSolarNote = dstChecked
        ? `DST −1h applied, then converted to true solar time using ${city.label} (${city.longitude.toFixed(2)}°E, UTC${city.utcOffsetMinutes >= 0 ? '+' : ''}${city.utcOffsetMinutes / 60}).`
        : `Converted to true solar time using ${city.label} (${city.longitude.toFixed(2)}°E, UTC${city.utcOffsetMinutes >= 0 ? '+' : ''}${city.utcOffsetMinutes / 60}).`;
    } else {
      chart = generateChart(
        {
          year: parsedDate.year,
          month: parsedDate.month,
          day: parsedDate.day,
          hour: 6, // Solar noon (Wu) estimate when time is unknown
          gender: genderParam,
        },
        { leapMonth },
      );
      trueSolarNote = 'Exact birth time omitted — cast with solar noon (Wu hour) as a structural baseline.';
    }

    const mingSummary = getMingGongSummary(chart);
    const patterns = detectPatterns(chart);
    const dingGui = detectDingGui(chart);
    const dingFu = detectDingFu(chart);
    const dingPin = detectDingPin(chart);
    const dingZaAll = detectDingZa(chart);

    const { yearStem, yearBranch } = chart.lunarInfo;

    const palaces: EnChartApiResponse['palaces'] = chart.palaces.map((p) => {
      const meta = getPalaceMeta(p.name);
      const boshi = boshiShenName(yearStem, chart.birthInfo.gender, p.branch);
      const suiQian = suiQianShenName(yearBranch, p.branch);
      const jiangQian = jiangQianShenName(yearBranch, p.branch);

      return {
        branch: p.branch,
        branchEn: BRANCH_EN[p.branch] ?? String(p.branch),
        zodiac: BRANCH_ZODIAC[p.branch] ?? '',
        stem: p.stem,
        stemEn: STEM_EN[p.stem] ?? String(p.stem),
        nameZh: p.name,
        shortEn: meta.short,
        fullEn: meta.full,
        domain: meta.domain,
        isMingGong: Boolean(p.isMingGong),
        isShenGong: Boolean(p.isShenGong),
        isEmpty: Boolean(p.isEmpty),
        borrowedFromBranch: p.borrowedFromBranch,
        borrowedFromName: p.borrowedFromName,
        borrowedStars: p.borrowedStars,
        oppositeBranch: p.oppositeBranch ?? (p.branch + 6) % 12,
        daXianAge: p.daXianAge,
        isCurrentDaXian: Boolean(p.isCurrentDaXian),
        boshiShen: { zh: boshi, en: shierShenLabel(boshi, 'en') },
        suiQianShen: { zh: suiQian, en: shierShenLabel(suiQian, 'en') },
        jiangQianShen: { zh: jiangQian, en: shierShenLabel(jiangQian, 'en') },
        stars: p.stars.map((s) => ({
          nameZh: s.name,
          nameEn: getStarEn(s.name),
          type: s.type,
          siHua: s.siHua,
          siHuaEn: s.siHua ? SIHUA_EN[s.siHua] : undefined,
          brightness: s.brightness,
          brightnessRaw: s.brightnessRaw,
          brightnessMeta: getBrightnessMeta(s.brightnessRaw),
        })),
      };
    });

    const daXians: EnChartApiResponse['daXians'] = chart.daXians.map((dx, index) => {
      const pMeta = getPalaceMeta(dx.palaceName);
      const targetPalace = chart.palaces.find((p) => p.branch === dx.palaceBranch);
      const stemIdx = dx.stemIndex ?? targetPalace?.stem;
      return {
        index,
        startAge: dx.startAge,
        endAge: dx.endAge,
        startYear: getDaXianStartYear(chart, index),
        palaceBranch: dx.palaceBranch,
        palaceNameZh: dx.palaceName,
        palaceNameEn: pMeta.full,
        stemEn: stemIdx !== undefined ? (STEM_EN[stemIdx] ?? '') : '',
        branchEn: BRANCH_EN[dx.palaceBranch] ?? '',
        isCurrent: index === chart.currentDaXianIndex,
        siHua: dx.siHua
          ? {
              lu: dx.siHua.lu,
              luEn: getStarEn(dx.siHua.lu),
              quan: dx.siHua.quan,
              quanEn: getStarEn(dx.siHua.quan),
              ke: dx.siHua.ke,
              keEn: getStarEn(dx.siHua.ke),
              ji: dx.siHua.ji,
              jiEn: getStarEn(dx.siHua.ji),
            }
          : undefined,
      };
    });

    // Spouse Palace structured reading from heming-knowledge.ts — strictly stripping `ni_quote`.
    const spousePalace = chart.palaces.find((p) => normalizePalaceKey(p.name) === '夫妻');
    const localSpouseMajors = spousePalace?.stars.filter((s) => s.type === 'major') ?? [];
    const borrowedSpouse = localSpouseMajors.length === 0;
    const spouseStarNames = borrowedSpouse
      ? (spousePalace?.borrowedStars ?? [])
      : localSpouseMajors.map((s) => s.name);

    const palaceStars = spouseStarNames
      .filter((name) => Boolean(STAR_IN_FUQI_GU[name]))
      .map((name) => {
        const entry = STAR_IN_FUQI_GU[name];
        const enFull = SPOUSE_STAR_EN_FULL[name];
        return {
          nameZh: name,
          nameEn: getStarEn(name),
          borrowed: borrowedSpouse,
          enSummary: enFull?.summary ?? SPOUSE_STAR_EN_SUMMARY[name] ?? '',
          enFavorable: enFull?.favorable ?? '',
          enCaution: enFull?.caution ?? '',
          enTraits: enFull?.traits ?? '',
          enTiming: enFull?.timing ?? '',
          zhSummary: entry.summary,
          good: entry.good,
          bad: entry.bad,
          spouseTraits: entry.spouse_traits,
          timing: entry.timing,
        };
      });

    const siHuaMap: Record<string, keyof typeof SIHUA_IN_FUQI_GU> = {
      '禄': '化禄',
      '权': '化权',
      '科': '化科',
      '忌': '化忌',
    };
    const siHuaImpacts = (spousePalace?.stars ?? [])
      .filter((s) => Boolean(s.siHua))
      .map((s) => {
        const sh = s.siHua!;
        const key = siHuaMap[sh];
        return {
          siHua: sh,
          siHuaEn: SIHUA_EN[sh].en,
          starEn: getStarEn(s.name),
          starZh: s.name,
          enDetail: SIHUA_SPOUSE_EN[sh] ?? '',
          zhDetail: SIHUA_IN_FUQI_GU[key],
        };
      });

    const searchTerms = [
      ...patterns.map((p) => p.name),
      ...dingGui.map((g) => g.name),
      ...mingSummary.stars,
    ];
    const classicalExcerpts = findClassicalExcerpts(searchTerms, 8);

    const response: EnChartApiResponse = {
      meta: {
        solarInput: {
          year: parsedDate.year,
          month: parsedDate.month,
          day: parsedDate.day,
          clockTime: parsedTime
            ? `${String(parsedTime.hour).padStart(2, '0')}:${String(parsedTime.minute).padStart(2, '0')}`
            : null,
          city: parsedTime ? city.label : 'Unspecified',
          dstAdjusted: Boolean(parsedTime && dstChecked),
        },
        chartDate: {
          year: chart.birthInfo.year,
          month: chart.birthInfo.month,
          day: chart.birthInfo.day,
          hourBranch: chart.birthInfo.hour,
          hourBranchEn: `${BRANCH_EN[chart.birthInfo.hour]} (${BRANCH_ZODIAC[chart.birthInfo.hour]})`,
        },
        lunarDate: `${chart.lunarInfo.lunarYear}-${chart.lunarInfo.isLeapMonth ? 'L' : ''}${Math.abs(chart.lunarInfo.lunarMonth)}-${chart.lunarInfo.lunarDay} (${STEM_EN[yearStem]}-${BRANCH_EN[yearBranch]})`,
        fourPillars: chart.lunarInfo.fourPillars ?? null,
        wuxingJu: chart.wuxingJu,
        wuxingJuEn: WUXING_JU_EN[chart.wuxingJu] ?? chart.wuxingJuName,
        yinYangGenderEn: YINYANG_GENDER_EN[chart.yinYangGender ?? ''] ?? genderParam,
        mingZhu: chart.mingZhu ?? '',
        mingZhuEn: getStarEn(chart.mingZhu ?? ''),
        shenZhu: chart.shenZhu ?? '',
        shenZhuEn: getStarEn(chart.shenZhu ?? ''),
        mingGongBranch: chart.mingGongBranch,
        shenGongBranch: chart.shenGongBranch,
        currentAge: chart.currentAge,
        currentDaXianIndex: chart.currentDaXianIndex,
        leapMonth,
        lateZishi,
        trueSolarNote,
      },
      summary: {
        lifeStars: mingSummary.stars,
        lifeStarsEn: mingSummary.stars.map(getStarEn),
        keywordsZh: mingSummary.keywords,
        natureZh: mingSummary.nature,
      },
      palaces,
      patterns: patterns.map((p) => {
        const t = translatePatternName(p.name);
        const safeDescription = p.description.includes('倪师说') ? t.summary : p.description;
        return {
          name: p.name,
          titleEn: t.title,
          level: p.level,
          description: safeDescription,
          summaryEn: t.summary,
          palaces: p.palaces,
          palacesEn: p.palaces.map((pn) => getPalaceMeta(pn).short),
          conditions: p.conditions,
          source: p.source,
          sourceEn: t.sourceEn,
        };
      }),
      classicalTables: {
        dingGui: dingGui.map((g) => {
          const t = translatePatternName(g.name);
          return { no: g.no, name: g.name, titleEn: t.title, summaryEn: t.summary, note: g.note, status: g.status, statusEn: translateStatus(g.status) };
        }),
        dingFu: dingFu.map((g) => {
          const t = translatePatternName(g.name);
          return { no: g.no, name: g.name, titleEn: t.title, summaryEn: t.summary, note: g.note, status: g.status, statusEn: translateStatus(g.status) };
        }),
        dingPin: dingPin.map((g) => {
          const t = translatePatternName(g.name);
          return { no: g.no, name: g.name, titleEn: t.title, summaryEn: t.summary, note: g.note, status: g.status, statusEn: translateStatus(g.status) };
        }),
        dingZa: dingZaAll.map((g) => {
          const t = translatePatternName(g.name);
          return {
            no: g.no,
            name: g.name,
            titleEn: t.title,
            summaryEn: t.summary,
            note: g.note,
            status: g.status,
            statusEn: translateStatus(g.status),
            unit: g.unit,
            unitEn: g.unit === '大限' ? 'Decade' : 'Annual',
            startAge: g.startAge,
            endAge: g.endAge,
            palaceName: g.palaceName,
            palaceNameEn: g.palaceName ? getPalaceMeta(g.palaceName).full : undefined,
            detail: g.detail,
            isCurrent:
              g.startAge !== undefined &&
              g.endAge !== undefined &&
              chart.currentAge >= g.startAge &&
              chart.currentAge <= g.endAge,
          };
        }),
        totals: {
          dingGuiJudgeable: DING_GUI_JUDGEABLE,
          dingFuJudgeable: DING_FU_JUDGEABLE,
          dingPinJudgeable: DING_PIN_JUDGEABLE,
          dingZaJudgeable: DING_ZA_JUDGEABLE,
        },
      },
      daXians,
      spouseReading: {
        palaceStars,
        siHuaImpacts,
      },
      classicalExcerpts,
    };

    return NextResponse.json(response);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to cast chart.' },
      { status: 400 },
    );
  }
}
