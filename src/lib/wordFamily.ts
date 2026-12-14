import { WordFormationItem } from "@/types";

const CURATED_WORD_FAMILIES: WordFormationItem[][] = [
  [
    { word: "inform", pos: "v", label: "inform (v)" },
    { word: "information", pos: "n", label: "information (n)" },
    { word: "informative", pos: "adj", label: "informative (adj)" },
    { word: "informatively", pos: "adv", label: "informatively (adv)" },
    { word: "misinform", pos: "v", label: "misinform (v)" },
  ],
  [
    { word: "persist", pos: "v", label: "persist (v)" },
    { word: "persistence", pos: "n", label: "persistence (n)" },
    { word: "persistent", pos: "adj", label: "persistent (adj)" },
    { word: "persistently", pos: "adv", label: "persistently (adv)" },
  ],
  [
    { word: "resilience", pos: "n", label: "resilience (n)" },
    { word: "resilient", pos: "adj", label: "resilient (adj)" },
    { word: "resiliently", pos: "adv", label: "resiliently (adv)" },
    { word: "resiliency", pos: "n", label: "resiliency (n)" },
  ],
  [
    { word: "articulate", pos: "v/adj", label: "articulate (v/adj)" },
    { word: "articulation", pos: "n", label: "articulation (n)" },
    { word: "articulately", pos: "adv", label: "articulately (adv)" },
    { word: "inarticulate", pos: "adj", label: "inarticulate (adj)" },
  ],
  [
    { word: "confide", pos: "v", label: "confide (v)" },
    { word: "confidence", pos: "n", label: "confidence (n)" },
    { word: "confident", pos: "adj", label: "confident (adj)" },
    { word: "confidently", pos: "adv", label: "confidently (adv)" },
  ],
  [
    { word: "communicate", pos: "v", label: "communicate (v)" },
    { word: "communication", pos: "n", label: "communication (n)" },
    { word: "communicative", pos: "adj", label: "communicative (adj)" },
    { word: "communicator", pos: "n", label: "communicator (n)" },
  ],
  [
    { word: "create", pos: "v", label: "create (v)" },
    { word: "creation", pos: "n", label: "creation (n)" },
    { word: "creative", pos: "adj", label: "creative (adj)" },
    { word: "creatively", pos: "adv", label: "creatively (adv)" },
    { word: "creativity", pos: "n", label: "creativity (n)" },
  ],
  [
    { word: "decide", pos: "v", label: "decide (v)" },
    { word: "decision", pos: "n", label: "decision (n)" },
    { word: "decisive", pos: "adj", label: "decisive (adj)" },
    { word: "decisively", pos: "adv", label: "decisively (adv)" },
    { word: "indecisive", pos: "adj", label: "indecisive (adj)" },
  ],
  [
    { word: "educate", pos: "v", label: "educate (v)" },
    { word: "education", pos: "n", label: "education (n)" },
    { word: "educational", pos: "adj", label: "educational (adj)" },
    { word: "educator", pos: "n", label: "educator (n)" },
  ],
  [
    { word: "empathize", pos: "v", label: "empathize (v)" },
    { word: "empathy", pos: "n", label: "empathy (n)" },
    { word: "empathetic", pos: "adj", label: "empathetic (adj)" },
    { word: "empathetically", pos: "adv", label: "empathetically (adv)" },
  ],
  [
    { word: "express", pos: "v", label: "express (v)" },
    { word: "expression", pos: "n", label: "expression (n)" },
    { word: "expressive", pos: "adj", label: "expressive (adj)" },
    { word: "expressively", pos: "adv", label: "expressively (adv)" },
  ],
  [
    { word: "fluency", pos: "n", label: "fluency (n)" },
    { word: "fluent", pos: "adj", label: "fluent (adj)" },
    { word: "fluently", pos: "adv", label: "fluently (adv)" },
  ],
  [
    { word: "hesitate", pos: "v", label: "hesitate (v)" },
    { word: "hesitation", pos: "n", label: "hesitation (n)" },
    { word: "hesitant", pos: "adj", label: "hesitant (adj)" },
    { word: "hesitantly", pos: "adv", label: "hesitantly (adv)" },
  ],
  [
    { word: "inspire", pos: "v", label: "inspire (v)" },
    { word: "inspiration", pos: "n", label: "inspiration (n)" },
    { word: "inspiring", pos: "adj", label: "inspiring (adj)" },
    { word: "inspirational", pos: "adj", label: "inspirational (adj)" },
  ],
  [
    { word: "motivate", pos: "v", label: "motivate (v)" },
    { word: "motivation", pos: "n", label: "motivation (n)" },
    { word: "motivated", pos: "adj", label: "motivated (adj)" },
    { word: "motivational", pos: "adj", label: "motivational (adj)" },
  ],
  [
    { word: "organize", pos: "v", label: "organize (v)" },
    { word: "organization", pos: "n", label: "organization (n)" },
    { word: "organized", pos: "adj", label: "organized (adj)" },
    { word: "disorganized", pos: "adj", label: "disorganized (adj)" },
  ],
  [
    { word: "politeness", pos: "n", label: "politeness (n)" },
    { word: "polite", pos: "adj", label: "polite (adj)" },
    { word: "politely", pos: "adv", label: "politely (adv)" },
    { word: "impolite", pos: "adj", label: "impolite (adj)" },
  ],
  [
    { word: "prepare", pos: "v", label: "prepare (v)" },
    { word: "preparation", pos: "n", label: "preparation (n)" },
    { word: "prepared", pos: "adj", label: "prepared (adj)" },
    { word: "unprepared", pos: "adj", label: "unprepared (adj)" },
  ],
  [
    { word: "respect", pos: "v/n", label: "respect (v/n)" },
    { word: "respectful", pos: "adj", label: "respectful (adj)" },
    { word: "respectfully", pos: "adv", label: "respectfully (adv)" },
    { word: "disrespectful", pos: "adj", label: "disrespectful (adj)" },
  ],
  [
    { word: "respond", pos: "v", label: "respond (v)" },
    { word: "response", pos: "n", label: "response (n)" },
    { word: "responsive", pos: "adj", label: "responsive (adj)" },
    { word: "unresponsive", pos: "adj", label: "unresponsive (adj)" },
  ],
  [
    { word: "succeed", pos: "v", label: "succeed (v)" },
    { word: "success", pos: "n", label: "success (n)" },
    { word: "successful", pos: "adj", label: "successful (adj)" },
    { word: "successfully", pos: "adv", label: "successfully (adv)" },
  ],
  [
    { word: "collaborate", pos: "v", label: "collaborate (v)" },
    { word: "collaboration", pos: "n", label: "collaboration (n)" },
    { word: "collaborative", pos: "adj", label: "collaborative (adj)" },
    { word: "collaboratively", pos: "adv", label: "collaboratively (adv)" },
  ],
  [
    { word: "encourage", pos: "v", label: "encourage (v)" },
    { word: "encouragement", pos: "n", label: "encouragement (n)" },
    { word: "encouraging", pos: "adj", label: "encouraging (adj)" },
    { word: "discourage", pos: "v", label: "discourage (v)" },
  ],
  [
    { word: "explain", pos: "v", label: "explain (v)" },
    { word: "explanation", pos: "n", label: "explanation (n)" },
    { word: "explanatory", pos: "adj", label: "explanatory (adj)" },
  ],
  [
    { word: "persuade", pos: "v", label: "persuade (v)" },
    { word: "persuasion", pos: "n", label: "persuasion (n)" },
    { word: "persuasive", pos: "adj", label: "persuasive (adj)" },
    { word: "persuasively", pos: "adv", label: "persuasively (adv)" },
  ],
  [
    { word: "reflect", pos: "v", label: "reflect (v)" },
    { word: "reflection", pos: "n", label: "reflection (n)" },
    { word: "reflective", pos: "adj", label: "reflective (adj)" },
    { word: "reflectively", pos: "adv", label: "reflectively (adv)" },
  ],
  [
    { word: "anxiety", pos: "n", label: "anxiety (n)" },
    { word: "anxious", pos: "adj", label: "anxious (adj)" },
    { word: "anxiously", pos: "adv", label: "anxiously (adv)" },
  ],
  [
    { word: "calm", pos: "v/adj", label: "calm (v/adj)" },
    { word: "calmness", pos: "n", label: "calmness (n)" },
    { word: "calmly", pos: "adv", label: "calmly (adv)" },
  ],
  [
    { word: "clarify", pos: "v", label: "clarify (v)" },
    { word: "clarification", pos: "n", label: "clarification (n)" },
    { word: "clear", pos: "adj", label: "clear (adj)" },
    { word: "clearly", pos: "adv", label: "clearly (adv)" },
  ],
  [
    { word: "improve", pos: "v", label: "improve (v)" },
    { word: "improvement", pos: "n", label: "improvement (n)" },
    { word: "improved", pos: "adj", label: "improved (adj)" },
  ],
  [
    { word: "manage", pos: "v", label: "manage (v)" },
    { word: "management", pos: "n", label: "management (n)" },
    { word: "manageable", pos: "adj", label: "manageable (adj)" },
    { word: "manager", pos: "n", label: "manager (n)" },
  ],
  [
    { word: "participate", pos: "v", label: "participate (v)" },
    { word: "participation", pos: "n", label: "participation (n)" },
    { word: "participant", pos: "n", label: "participant (n)" },
    { word: "participatory", pos: "adj", label: "participatory (adj)" },
  ],
  [
    { word: "support", pos: "v/n", label: "support (v/n)" },
    { word: "supportive", pos: "adj", label: "supportive (adj)" },
    { word: "supportively", pos: "adv", label: "supportively (adv)" },
  ],
  [
    { word: "sustain", pos: "v", label: "sustain (v)" },
    { word: "sustainability", pos: "n", label: "sustainability (n)" },
    { word: "sustainable", pos: "adj", label: "sustainable (adj)" },
    { word: "sustainably", pos: "adv", label: "sustainably (adv)" },
  ],
  [
    { word: "vary", pos: "v", label: "vary (v)" },
    { word: "variety", pos: "n", label: "variety (n)" },
    { word: "various", pos: "adj", label: "various (adj)" },
    { word: "variously", pos: "adv", label: "variously (adv)" },
  ],
  [
    { word: "innovate", pos: "v", label: "innovate (v)" },
    { word: "innovation", pos: "n", label: "innovation (n)" },
    { word: "innovative", pos: "adj", label: "innovative (adj)" },
    { word: "innovatively", pos: "adv", label: "innovatively (adv)" },
  ],
  [
    { word: "depend", pos: "v", label: "depend (v)" },
    { word: "dependence", pos: "n", label: "dependence (n)" },
    { word: "dependent", pos: "adj", label: "dependent (adj)" },
    { word: "independent", pos: "adj", label: "independent (adj)" },
  ],
  [
    { word: "adapt", pos: "v", label: "adapt (v)" },
    { word: "adaptation", pos: "n", label: "adaptation (n)" },
    { word: "adaptable", pos: "adj", label: "adaptable (adj)" },
    { word: "adaptability", pos: "n", label: "adaptability (n)" },
  ],
  [
    { word: "agree", pos: "v", label: "agree (v)" },
    { word: "agreement", pos: "n", label: "agreement (n)" },
    { word: "agreeable", pos: "adj", label: "agreeable (adj)" },
    { word: "disagree", pos: "v", label: "disagree (v)" },
  ],
  [
    { word: "analyze", pos: "v", label: "analyze (v)" },
    { word: "analysis", pos: "n", label: "analysis (n)" },
    { word: "analytical", pos: "adj", label: "analytical (adj)" },
    { word: "analytically", pos: "adv", label: "analytically (adv)" },
  ],
  [
    { word: "act", pos: "v/n", label: "act (v/n)" },
    { word: "action", pos: "n", label: "action (n)" },
    { word: "active", pos: "adj", label: "active (adj)" },
    { word: "actively", pos: "adv", label: "actively (adv)" },
    { word: "activate", pos: "v", label: "activate (v)" },
  ],
  [
    { word: "benefit", pos: "n/v", label: "benefit (n/v)" },
    { word: "beneficial", pos: "adj", label: "beneficial (adj)" },
    { word: "beneficially", pos: "adv", label: "beneficially (adv)" },
    { word: "beneficiary", pos: "n", label: "beneficiary (n)" },
  ],
  [
    { word: "beauty", pos: "n", label: "beauty (n)" },
    { word: "beautiful", pos: "adj", label: "beautiful (adj)" },
    { word: "beautifully", pos: "adv", label: "beautifully (adv)" },
    { word: "beautify", pos: "v", label: "beautify (v)" },
  ],
  [
    { word: "power", pos: "n/v", label: "power (n/v)" },
    { word: "powerful", pos: "adj", label: "powerful (adj)" },
    { word: "powerfully", pos: "adv", label: "powerfully (adv)" },
    { word: "empower", pos: "v", label: "empower (v)" },
    { word: "powerless", pos: "adj", label: "powerless (adj)" },
  ],
  [
    { word: "run", pos: "v/n", label: "run (v/n)" },
    { word: "runner", pos: "n", label: "runner (n)" },
    { word: "running", pos: "n/adj", label: "running (n/adj)" },
    { word: "outrun", pos: "v", label: "outrun (v)" },
  ],
  [
    { word: "book", pos: "n/v", label: "book (n/v)" },
    { word: "booklet", pos: "n", label: "booklet (n)" },
    { word: "booking", pos: "n", label: "booking (n)" },
    { word: "bookish", pos: "adj", label: "bookish (adj)" },
  ],
];

function shortPosTag(pos: string): string {
  const p = pos.toLowerCase();
  if (p.includes("noun")) return "n";
  if (p.includes("verb") && !p.includes("adverb")) return "v";
  if (p.includes("adjective")) return "adj";
  if (p.includes("adverb")) return "adv";
  return p.slice(0, 4);
}

function deriveMorphologicalCandidates(
  word: string,
  posList: string[]
): WordFormationItem[] {
  const clean = word.trim().toLowerCase();
  if (!clean || clean.includes(" ")) return [];

  const items: WordFormationItem[] = [];
  const seen = new Set<string>();
  const add = (w: string, pos: string) => {
    if (!seen.has(w)) {
      seen.add(w);
      items.push({ word: w, pos, label: `${w} (${pos})` });
    }
  };

  const primaryPos = posList[0] ? shortPosTag(posList[0]) : "word";
  add(clean, primaryPos);

  if (clean.endsWith("ly") && clean.length > 4) {
    const baseAdj = clean.slice(0, -2);
    add(baseAdj, "adj");
    add(`${baseAdj}ness`, "n");
    add(`un${baseAdj}`, "adj");
  } else if (clean.endsWith("ness") && clean.length > 5) {
    const baseAdj = clean.slice(0, -4);
    add(baseAdj, "adj");
    add(`${baseAdj}ly`, "adv");
    add(`un${baseAdj}`, "adj");
  } else if (clean.endsWith("tion") && clean.length > 5) {
    const stem = clean.slice(0, -3);
    add(`${stem}e`, "v");
    add(`${stem}ive`, "adj");
    add(`${stem}ively`, "adv");
  } else if (clean.endsWith("ment") && clean.length > 5) {
    const baseVerb = clean.slice(0, -4);
    add(baseVerb, "v");
    add(`${baseVerb}able`, "adj");
    add(`${baseVerb}ing`, "adj");
  } else {
    if (primaryPos === "adj") {
      if (!clean.endsWith("ly")) add(`${clean}ly`, "adv");
      add(`${clean}ness`, "n");
      add(`un${clean}`, "adj");
    } else if (primaryPos === "v") {
      if (clean.endsWith("e")) {
        const stem = clean.slice(0, -1);
        add(`${stem}tion`, "n");
        add(`${stem}ing`, "adj");
        add(`${stem}ed`, "adj");
        add(`${stem}er`, "n");
      } else {
        add(`${clean}er`, "n");
        add(`${clean}ing`, "n/adj");
        add(`${clean}ed`, "adj");
        add(`${clean}ment`, "n");
      }
    } else if (primaryPos === "n") {
      add(`${clean}ful`, "adj");
      add(`${clean}less`, "adj");
      add(`${clean}ly`, "adv");
      add(`${clean}ish`, "adj");
    }
  }

  return items.length > 1 ? items : [];
}

export function getWordFormationFamily(
  word: string,
  posList: string[] = []
): {
  items: WordFormationItem[];
  chain: string;
} {
  const q = word.trim().toLowerCase();
  const curatedMatch = CURATED_WORD_FAMILIES.find((family) =>
    family.some((item) => item.word.toLowerCase() === q)
  );

  const items =
    curatedMatch ?? deriveMorphologicalCandidates(word, posList);

  const chain = items.map((i) => i.label).join(" -> ");
  return { items, chain };
}
