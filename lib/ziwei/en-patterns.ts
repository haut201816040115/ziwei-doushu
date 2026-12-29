/**
 * Commercial-safe English localization for Zi Wei Dou Shu classical patterns,
 * canon tables (DingGui / DingFu / DingPin / DingZa), and Spouse Palace structured notes.
 *
 * Notice:
 * - Zero verbatim course quotes (`ni_quote` / `docs/tianji-ziwei/` CC BY-NC-SA 4.0) appear here.
 * - Default UI displays pure, natural English; original classical Chinese titles remain
 *   accessible inside optional "View original text" disclosures.
 */

import { getStarEn } from './en-dictionary';

export interface PatternEnCopy {
  title: string;
  summary: string;
  sourceEn?: string;
}

const STATIC_PATTERNS_EN: Record<string, PatternEnCopy> = {
  // ── Core detectPatterns formations ──
  '紫府同宫': {
    title: 'Emperor & Treasury United',
    summary: 'Zi Wei and Tian Fu share the same palace, blending executive authority with steady stewardship and long-horizon judgment.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '紫微入命': {
    title: 'Emperor in the Life Palace',
    summary: 'Zi Wei anchors the self, emphasizing self-rule, high standards, and leadership presence — strongest when balanced by supportive auxiliaries.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '府相朝垣': {
    title: 'Treasury & Seal Facing Court',
    summary: 'Tian Fu and Tian Xiang occupy the Wealth and Career trine facing Life, traditionally favoring institutional stability, administration, and durable standing.',
    sourceEn: 'Quan Shu · Book I, Nobility Canon #19',
  },
  '君臣庆会': {
    title: 'Ruler & Ministers in Council',
    summary: 'Zi Wei meets flanking aides such as Zuo Fu and You Bi, reinforcing collaboration, delegation, and broad organizational support.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '日月同宫': {
    title: 'Sun & Moon Conjoined',
    summary: 'Tai Yang and Tai Yin occupy the same palace, pairing outward visibility with quiet reflection and balanced public appeal.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '日月并明': {
    title: 'Sun & Moon Both Radiant',
    summary: 'Both luminaries shine brightly in supportive angles, classically associated with clear reputation, steady momentum, and social goodwill.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '日月夹命': {
    title: 'Sun & Moon Flanking Life',
    summary: 'Tai Yang and Tai Yin sit immediately beside the Life Palace, offering balanced external protection and recognition.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '明珠出海': {
    title: 'Bright Pearl Rising from the Sea',
    summary: 'An empty Life Palace at Wei receives radiant Sun and Moon beams from opposite and trine positions — known for late-blooming clarity and wide recognition.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '机月同梁': {
    title: 'Four-Star Council of Strategy',
    summary: 'Tian Ji, Tai Yin, Tian Tong, and Tian Liang converge in the Life trine, favoring advisory work, analysis, policy, design, and structured expertise.',
    sourceEn: 'Gu Sui Fu (Marrow Ode)',
  },
  '机月同梁三星会': {
    title: 'Partial Strategy Council',
    summary: 'Three of the four contemplative stars meet across the Life trine, lending strong analytical adaptability and a preference for sustainable craft.',
    sourceEn: 'Gu Sui Fu (Marrow Ode)',
  },
  '杀破狼': {
    title: 'Vanguard Triad (Sha–Po–Lang)',
    summary: 'Qi Sha, Po Jun, and Tan Lang govern the Life trine, signaling high momentum, bold reinvention, and growth forged through turning points.',
    sourceEn: 'Gu Sui Fu (Marrow Ode)',
  },
  '武贪格': {
    title: 'Metal & Desire Formation',
    summary: 'Wu Qu meets Tan Lang, pairing disciplined execution with creative appetite — traditionally a pattern that compounds sharply after age thirty.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '武曲七杀': {
    title: 'Metal Meets the General',
    summary: 'Wu Qu and Qi Sha stand together, producing decisive resolve, high execution speed, and comfort operating under concrete stakes.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '火贪格': {
    title: 'Blaze & Desire Breakthrough',
    summary: 'Tan Lang aligns with Huo Xing, classically associated with sudden catalysts and unconventional breakthroughs. Watch breaking flags that dilute holding power.',
    sourceEn: 'Gu Sui Fu (Marrow Ode)',
  },
  '铃贪格': {
    title: 'Bell & Desire Catalyst',
    summary: 'Tan Lang connects with Ling Xing, highlighting rapid timing shifts, sharp opportunism, and nonlinear reward cycles.',
    sourceEn: 'Gu Sui Fu (Marrow Ode)',
  },
  '巨日同宫': {
    title: 'Great Gate Meets the Sun',
    summary: 'Ju Men and Tai Yang share a palace, turning candid inquiry and analytical speech into visible influence, teaching, or cross-cultural reach.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '石中隐玉': {
    title: 'Jade Hidden in Stone',
    summary: 'Ju Men anchors Life under disciplined bounds — talent deepens quietly through scrutiny and pressure before gaining lasting polish.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '阳梁昌禄': {
    title: 'Sun, Mentor, Scholar & Prosperity',
    summary: 'Tai Yang, Tian Liang, Wen Chang, and Lu Cun align, classically prized for research, licensure, examinations, law, and respected expertise.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '天同天梁格': {
    title: 'Harmony & Shelter',
    summary: 'Tian Tong and Tian Liang converge, emphasizing steady goodwill, restorative environments, and quiet mentorship roles.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '廉贞天相格': {
    title: 'Crimson Flame & Royal Seal',
    summary: 'Lian Zhen joins Tian Xiang, balancing strong personal principles and charisma with procedural grace and diplomacy.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '双禄朝垣': {
    title: 'Twin Prosperity Facing Court',
    summary: 'Both Lu Cun and Hua Lu meet the Life trine — traditionally a hallmark of steady resource inflow and resilient material footing.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '三奇加会': {
    title: 'Three Wonders Converged',
    summary: 'Hua Lu, Hua Quan, and Hua Ke all illuminate the Life trine together, amplifying momentum across opportunity, authority, and credibility.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '科权双会': {
    title: 'Clarity & Authority Paired',
    summary: 'Hua Ke and Hua Quan reinforce each other across the Life axis, blending respected reputation with decisive execution.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '辅弼同会': {
    title: 'Left & Right Aides United',
    summary: 'Zuo Fu and You Bi converge across the Life trine, bringing dependable allies, collaborative leverage, and steady backing.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '辅弼夹命': {
    title: 'Flanked by Loyal Aides',
    summary: 'Zuo Fu and You Bi sit on both sides of the Life Palace, providing structured support during major transitions.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '昌曲夹命': {
    title: 'Flanked by Literary Stars',
    summary: 'Wen Chang and Wen Qu frame the Life Palace, elevating writing, aesthetic discernment, communication, and scholarly focus.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '魁钺同会': {
    title: 'Noble Patrons Converged',
    summary: 'Tian Kui and Tian Yue meet across the Life trine, traditionally signaling timely doors opened by mentors and trusted networks.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '魁钺夹命': {
    title: 'Flanked by Noble Patrons',
    summary: 'Tian Kui and Tian Yue frame the Life Palace on both sides, reinforcing goodwill and institutional support.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '化禄入财': {
    title: 'Hua Lu in the Wealth Palace',
    summary: 'Prosperity transformation lands directly in Wealth, supporting natural earning agility and resource fluidity.',
    sourceEn: 'Four Transformations Treatise',
  },
  '化权入官': {
    title: 'Hua Quan in the Career Palace',
    summary: 'Authority transformation activates Career, signaling strong ownership, leadership drive, and technical or managerial command.',
    sourceEn: 'Four Transformations Treatise',
  },
  '羊陀夹忌': {
    title: 'Blade & Delay Flanking Friction',
    summary: 'Qing Yang and Tuo Luo bracket a Hua Ji transformation — a classic caution calling for patience, clear contracts, and pacing.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '火铃夹命': {
    title: 'Fire & Bell Flanking Life',
    summary: 'Huo Xing and Ling Xing sit beside Life, heightening urgency and restlessness; best channeled into focused sprints rather than reactive moves.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '空劫夹命': {
    title: 'Void & Loss Flanking Life',
    summary: 'Di Kong and Di Jie bracket Life, drawing attention toward original ideas and detachment from rigid convention — watch speculative risk.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '廉杀羊': {
    title: 'Crimson, General & Blade',
    summary: 'Lian Zhen, Qi Sha, and Qing Yang intersect, intensifying drive and friction; clear risk discipline keeps energy constructive.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '巨火羊': {
    title: 'Gate, Fire & Blade',
    summary: 'Ju Men meets Huo Xing and Qing Yang — a classic caution around sharp speech, misunderstandings, and escalated disputes.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '铃昌陀武': {
    title: 'Bell, Scholar, Delay & Metal',
    summary: 'Ling Xing, Wen Chang, Tuo Luo, and Wu Qu align — historically flagged for legal, financial, or paperwork vigilance.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },
  '马头带箭': {
    title: 'Arrow at the Horse’s Brow',
    summary: 'Qing Yang sits at the Wu palace on Life, combining sharp courage with volatility; classically tempered by long-term discipline.',
    sourceEn: 'Complete Book of Zi Wei Dou Shu',
  },

  // ── DingGui (Nobility Canon) extras ──
  '紫府朝垣': { title: 'Emperor & Treasury at Court', summary: 'Zi Wei and Tian Fu face the Life Palace from balanced trine positions, symbolizing structured authority.' },
  '权禄生逢': { title: 'Authority & Prosperity Met', summary: 'Hua Quan and Hua Lu intersect constructively, uniting initiative with tangible reward.' },
  '科明暗禄': { title: 'Clear Merit, Hidden Prosperity', summary: 'Public recognition (Hua Ke) aligns with discreet backing (Lu Cun / paired stem).' },
  '科权禄拱': { title: 'Three Transformations Arching Life', summary: 'Merit, Authority, and Prosperity arch toward the Life Palace from the trine.' },
  '明禄暗禄': { title: 'Visible & Hidden Prosperity', summary: 'Both an overt prosperity star and a covert supporting palace strengthen material resilience.' },
  '辅弼拱主': { title: 'Aides Supporting the Sovereign', summary: 'Zuo Fu and You Bi converge cleanly around Zi Wei, amplifying steady leadership.' },
  '坐贵向贵': { title: 'Seated on & Facing Nobility', summary: 'Tian Kui and Tian Yue occupy the Life–Travel axis, highlighting cross-regional patronage.' },
  '文星暗拱': { title: 'Scholarly Stars in Quiet Arch', summary: 'Literary stars gather indirectly around the Life axis, aiding writing and exam mastery.' },
  '禄马佩印': { title: 'Prosperity, Horse & Seal', summary: 'Mobility (Tian Ma), resource flow (Lu), and stewardship (Tian Xiang) unite.' },
  '武曲守垣': { title: 'Wu Qu Guarding the Gate', summary: 'Wu Qu holds a strong anchor palace, underscoring financial grit and practical precision.' },
  '七杀朝斗': { title: 'Qi Sha Facing the Dipper', summary: 'Qi Sha occupies a commanding Yin/Shen/Zi/Wu axis facing the northern stars — bold independent standing.' },
  '贪火相逢': { title: 'Desire & Fire Converging', summary: 'Tan Lang meets Huo Xing for catalytic opportunity and rapid momentum.' },
  '日出扶桑': { title: 'Sun Rising at Mao', summary: 'Tai Yang stands radiant at Mao, evoking clear morning ambition and early momentum.' },
  '月落亥宫': { title: 'Moon Resting at Hai', summary: 'Tai Yin reaches peak luminous calm at Hai — classic "Moon Over Heaven’s Gate" nuance.' },
  '月生沧海': { title: 'Moon Born Over Open Sea', summary: 'Tai Yin at Zi shines clear and deep, favoring reflective strategy and calm wealth.' },
  '巨机居卯': { title: 'Ju Men & Tian Ji at Mao', summary: 'Analytical wit and persuasive voice unite in the eastern wood palace.' },
  '金舆扶驾': { title: 'Golden Chariot Flanking Ruler', summary: 'Tai Yang and Tai Yin frame or support the Zi Wei core in a classic royal motif.' },
  '财印夹禄': { title: 'Wealth & Seal Flanking Prosperity', summary: 'Supportive finance and seal stars bracket a prosperity palace.' },
  '羊刃入庙': { title: 'Blade Seated in Temple', summary: 'Qing Yang sits at peak earthen strength (Chen/Xu/Chou/Wei), turning edge into disciplined rigor.' },
  '刑囚夹印': { title: 'Discipline & Flame Flanking Seal', summary: 'A classical caution requiring careful ethics, clear contracts, and procedural restraint.' },
  '马头带剑': { title: 'Sword at the Horse’s Brow', summary: 'Sharp martial energy on the Wu axis — high drive requiring steady temperament.' },

  // ── DingFu (Wealth Canon) ──
  '日月照璧': { title: 'Sun & Moon Illuminating Property', summary: 'Tai Yang and Tai Yin illuminate the Property palace, signaling durable real-asset foundation.' },
  '财荫夹印': { title: 'Wealth & Shelter Flanking Seal', summary: 'Tian Liang and Wu Qu/Lu energies support Tian Xiang, reinforcing trusted stewardship.' },
  '金灿光辉': { title: 'Golden Radiance at Noon', summary: 'Tai Yang peaks at Wu, traditionally associated with clarity, visibility, and generous reach.' },
  '荫印拱身': { title: 'Shelter & Seal Arching the Body', summary: 'Protective Tian Liang and balanced Tian Xiang reinforce the Body Palace.' },
  '财禄夹马': { title: 'Wealth & Prosperity Flanking Motion', summary: 'Resource stars frame Tian Ma, favoring growth through trade, travel, or cross-border work.' },
  '日月夹财': { title: 'Sun & Moon Flanking Wealth', summary: 'The two luminaries bracket the Wealth palace, lending balanced resource stability.' },

  // ── DingPin (Caution Canon) ──
  '生不逢时': { title: 'Born Out of Season', summary: 'A strong core star sits in an empty or strained phase, suggesting patience before prime timing arrives.' },
  '禄逢两杀': { title: 'Prosperity Meeting Dual Pressure', summary: 'Resource flow encounters sharp opposing forces — prioritize conservation over leverage.' },
  '马落空亡': { title: 'Horse Entering the Void', summary: 'Tian Ma meets void stars, slowing travel/expansion plans so strategy matters more than speed.' },
  '日月藏辉': { title: 'Luminaries Veiled', summary: 'Tai Yang or Tai Yin sits subdued, inviting inner clarity and slower pacing before public pushes.' },
  '财与囚仇': { title: 'Wealth & Restraint in Tension', summary: 'Wu Qu and Lian Zhen friction warns against mixing pride or conflict with financial agreements.' },
  '一生孤贫': { title: 'Solitary Austerity (Ancient Label)', summary: 'A strict classical warning when harsh stars crowd an unsupported Life axis — modern reading stresses intentional community and steady habits.' },
  '君子在野': { title: 'Scholar in the Margins', summary: 'Strong merit stars stand outside central support, favoring independent craft over rigid hierarchies.' },
  '两重华盖': { title: 'Double Canopy of Solitude', summary: 'Layered void and canopy markings heighten independence, philosophy, and creative introspection.' },

  // ── DingZa (Timed Cycle Canon) ──
  '衣锦还乡': { title: 'Returning in Brocade', summary: 'A traditional decade-level marker for later-chapter consolidation after earlier effort.' },
  '枯木逢春': { title: 'Withered Tree Meeting Spring', summary: 'A renewal cycle where previously stalled momentum begins reopening.' },
  '步数无依': { title: 'Unanchored Step', summary: 'A decade or year calling for self-reliance and carefully verified support.' },
  '水上驾星': { title: 'Alternating Tide Year', summary: 'A fluctuating annual rhythm where gains and friction alternate — keep plans adaptable.' },
  '禄衰马困': { title: 'Waning Prosperity & Tiring Pace', summary: 'Avoid overextending energy or commitments during this cycle window.' },
  '吉凶相伴': { title: 'Promise Paired with Caution', summary: 'Opportunities arrive alongside trade-offs; read fine print carefully.' },
  '锦上添花': { title: 'Flowers Upon Brocade', summary: 'Favorable backing stacks onto an already supportive chapter.' },
  '风云际会': { title: 'Winds & Clouds Converging', summary: 'A dynamic window of visibility, movement, and pivotal encounters.' },
};

const PALACE_SHORT_MAP: Record<string, string> = {
  '命': 'Life',
  '迁': 'Travel',
  '官': 'Career',
  '财': 'Wealth',
  '夫': 'Spouse',
};

export function translatePatternName(nameZh: string): PatternEnCopy {
  if (STATIC_PATTERNS_EN[nameZh]) {
    return STATIC_PATTERNS_EN[nameZh];
  }

  // Handle dynamic strings like "天同化禄入命" or "廉贞化忌入迁"
  const m = /^(.+?)化(禄|权|科|忌)入(命|迁|官|财|夫)$/.exec(nameZh);
  if (m) {
    const [, starZh, shZh, palZh] = m;
    const starEn = getStarEn(starZh);
    const shMap: Record<string, string> = { '禄': 'Hua Lu', '权': 'Hua Quan', '科': 'Hua Ke', '忌': 'Hua Ji' };
    const glossMap: Record<string, string> = {
      '禄': 'brings natural flow, ease, and resource attraction into',
      '权': 'activates drive, ownership, and assertive focus inside',
      '科': 'highlights clarity, grace, and trusted reputation in',
      '忌': 'draws intense focus, friction, and karmic refinement toward',
    };
    const palEn = PALACE_SHORT_MAP[palZh] ?? palZh;
    return {
      title: `${starEn} · ${shMap[shZh]} in ${palEn}`,
      summary: `${starEn} carries the ${shMap[shZh]} transformation, which ${glossMap[shZh]} the ${palEn} Palace.`,
      sourceEn: 'Complete Book of Zi Wei Dou Shu',
    };
  }

  return {
    title: nameZh,
    summary: 'Detected directly by the classical formation engine.',
  };
}

export function translateStatus(status: string): string {
  switch (status) {
    case 'derivable': return 'Canon Verified';
    case 'disputed': return 'School Variant';
    case 'ok': return 'Verified';
    case 'partial': return 'Partial Match';
    default: return status;
  }
}

export interface SpouseEnglishEntry {
  summary: string;
  favorable: string;
  caution: string;
  traits: string;
  timing: string;
}

export const SPOUSE_STAR_EN_FULL: Record<string, SpouseEnglishEntry> = {
  '紫微': {
    summary: 'An independent, composed, and capable partner where mutual respect forms the foundation.',
    favorable: 'Supported by flanking aides (Zuo Fu / You Bi) or prosperity stars, partnership elevates both standing and trust.',
    caution: 'Standing unsupported can create prideful standoffs and high communication overhead.',
    traits: 'Poised, self-directed, dignified, and selective about vulnerability.',
    timing: 'Later marriage typically brings steadier footing once both partners have built autonomy.',
  },
  '天机': {
    summary: 'A sharp, curious, and adaptable partner driven by intellectual rapport.',
    favorable: 'Balanced by scholarly or calm stars, shared curiosity keeps the bond agile and lively.',
    caution: 'Restlessness or overthinking can create shifting plans unless emotional grounding is kept intentional.',
    traits: 'Quick-minded, versatile, conversational, and mentally active.',
    timing: 'Giving space for evolving interests helps curiosity strengthen rather than fragment commitment.',
  },
  '太阳': {
    summary: 'A warm, expressive, and principled partner who brings outward energy.',
    favorable: 'Radiant placement supports loyalty, generosity, and visible shared achievements.',
    caution: 'Subdued placement warns of burnout or giving far more warmth than is reciprocated.',
    traits: 'Open-hearted, direct, energetic, and protective of shared values.',
    timing: 'Check reciprocity early; steady mutual support matters more than grand gestures.',
  },
  '武曲': {
    summary: 'A pragmatic, decisive, and dependable partner who expresses care through action.',
    favorable: 'Paired with steady earth or prosperity stars, practical collaboration builds lasting security.',
    caution: 'Harsh auxiliary stars can feel blunt or overly transactional during emotional friction.',
    traits: 'Independent, straight-shooting, resilient, and respectful of clear boundaries.',
    timing: 'Allow room for softness and patience — emotional warmth sustains practical loyalty.',
  },
  '天同': {
    summary: 'A gentle, empathetic, and comfort-loving partner who thrives in calm rhythm.',
    favorable: 'Warm supporting stars foster humor, ease, and affectionate long-term harmony.',
    caution: 'Avoidance of difficult talks can allow small resentments to linger unspoken.',
    traits: 'Approachable, kind, appreciative of daily comforts, and emotionally receptive.',
    timing: 'Gentle honesty early prevents tension from hardening silently.',
  },
  '廉贞': {
    summary: 'A magnetic, distinctive, and strong-willed partner with clear personal boundaries.',
    favorable: 'Balanced by Tian Xiang or Lu Cun, intensity matures into devoted creative partnership.',
    caution: 'Friction stars sharpen all-or-nothing reactions and loyalty tests.',
    traits: 'Charismatic, aesthetically sharp, passionate, and fiercely selective.',
    timing: 'Channel high intensity into shared projects and calm, transparent agreements.',
  },
  '天府': {
    summary: 'A composed, grounded, and resourceful partner oriented toward lasting sanctuary.',
    favorable: 'Well-supported placements nurture stability, trust, and comfortable domestic growth.',
    caution: 'Over-caution can slip into stubbornness or reluctance to adapt when life pivots.',
    traits: 'Steady, thoughtful, tasteful, and protective of shared foundations.',
    timing: 'Keep shared curiosity alive so routine never replaces warmth.',
  },
  '太阴': {
    summary: 'A refined, perceptive, and emotionally attuned partner anchored in quiet trust.',
    favorable: 'Bright nocturnal placement favors gentleness, loyalty, and shared inner depth.',
    caution: 'Subdued placement heightens sensitivity and quiet withdrawal when hurt goes unspoken.',
    traits: 'Observant, calm, tasteful, and deeply attentive to subtle cues.',
    timing: 'Name small hurts early before unspoken expectations accumulate.',
  },
  '贪狼': {
    summary: 'An engaging, multifaceted, and socially magnetic partner who resists stagnation.',
    favorable: 'Balanced by steadying stars, versatility evolves into vibrant shared growth.',
    caution: 'Without focus or clear grounding, novelty-seeking can distract from lasting depth.',
    traits: 'Expressive, playful, charming, and quick to learn new worlds.',
    timing: 'Strongest once both partners share a craft, rhythm, and long-term horizon.',
  },
  '巨门': {
    summary: 'An articulate, discerning, and candid partner who values real dialogue.',
    favorable: 'Supported by Sun or Scholar stars, direct speech deepens trust and intellectual teamwork.',
    caution: 'Friction stars turn sharp perception into defensiveness or lingering debates.',
    traits: 'Insightful, honest, verbally sharp, and deeply loyal once trust is earned.',
    timing: 'Lead difficult conversations with curiosity rather than cross-examination.',
  },
  '天相': {
    summary: 'A considerate, diplomatic, and polished partner who values fairness and grace.',
    favorable: 'Harmonious neighbors reinforce mutual balance, shared aesthetics, and dependable partnership.',
    caution: 'Hesitation between pleasing everyone and stating true needs can breed quiet fatigue.',
    traits: 'Tactful, balanced, appreciative of polish, and attentive to social harmony.',
    timing: 'Voice personal preferences early so compromise remains generous rather than resentful.',
  },
  '天梁': {
    summary: 'A mature, principled, and protective partner with steady composure.',
    favorable: 'Strong placement provides calm resilience and unwavering backing during storms.',
    caution: 'Over-responsibility can tilt partnership toward caregiving or lecturing.',
    traits: 'Old-soul, trustworthy, measured, and principled.',
    timing: 'Mutual care keeps the bond equal rather than one partner always steadying the other.',
  },
  '七杀': {
    summary: 'An autonomous, decisive, and resilient partner who thrives on mutual respect.',
    favorable: 'Bright placement channels grit into fierce loyalty and fearless partnership.',
    caution: 'Challenging stars increase emotional distance or fast-starting, fast-cooling dynamics.',
    traits: 'Direct, self-reliant, bold, and protective of personal freedom.',
    timing: 'Classically favors marriage after both partners have forged strong independent identity.',
  },
  '破军': {
    summary: 'A bold, unconventional, and transformative partner drawn to reinvention.',
    favorable: 'Shared vision turns restlessness into adventurous growth and fresh chapters together.',
    caution: 'Unchecked volatility risks burning bridges abruptly during periods of dissatisfaction.',
    traits: 'Independent, creative, restless, and allergic to stagnation.',
    timing: 'Distinguish impatience with routine from doubts about the relationship itself.',
  },
};

export const SIHUA_SPOUSE_EN: Record<string, string> = {
  '禄': 'Brings natural warmth, optimism, and shared resource flow into partnership dynamics.',
  '权': 'Highlights initiative and strong decision-making inside the bond; balanced autonomy prevents power struggles.',
  '科': 'Supports mutual courtesy, admiration, and calm conflict resolution through respect and professionalism.',
  '忌': 'Concentrates deep focus and friction here — patience, realistic expectations, and unhurried timing serve best.',
};

export const CLASSIC_BOOK_EN: Record<string, string> = {
  '骨髓赋': 'Gu Sui Fu (The Marrow Ode)',
  '紫微斗数全集': 'Zi Wei Dou Shu Quan Ji (Collected Works)',
  '紫微斗数全书': 'Zi Wei Dou Shu Quan Shu (Complete Book)',
};
