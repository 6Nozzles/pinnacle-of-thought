import {
  CLUSTER_META,
  DOMAIN_PROFILES,
  PERSONALITY_CLUSTER_MODIFIERS,
  QUESTIONS,
} from "../data/assessmentData";
import type {
  AssessmentQuestion,
  AssessmentResult,
  ClusterId,
  DomainResult,
  PersonalityAxisSummary,
  PersonalityTag,
  RankedCluster,
  ReasoningDomain,
} from "../types/assessment";

const ALL_CLUSTERS: ClusterId[] = Object.keys(CLUSTER_META) as ClusterId[];
const ALL_DOMAINS: ReasoningDomain[] = ["logical", "numerical", "pattern", "verbal"];

function buildPersonalityProfile(tags: Set<PersonalityTag>): PersonalityAxisSummary[] {
  const has = (tag: PersonalityTag) => tags.has(tag);

  return [
    {
      axis: "Work Pace & Setting",
      label: has("calm") || has("solo") || has("intro")
        ? "Focused & Self-Directed"
        : "Dynamic & Collaborative",
      description:
        has("outdoor")
          ? "Leans toward hands-on, non-cubicle environments and independent execution."
          : has("solo") || has("intro")
          ? "Recharges best with uninterrupted focus and minimal constant back-and-forth."
          : "Energized by active environments, group momentum, or direct interaction.",
    },
    {
      axis: "Decision Style",
      label: has("logical") || has("problem")
        ? "Analytical & Evidence-Led"
        : "People & Values-Led",
      description:
        has("logical") || has("problem")
          ? "Prioritizes clear cause-and-effect, trade-offs, and practical problem-solving."
          : "Weights human impact, empathy, and interpersonal dynamics heavily in choices.",
    },
    {
      axis: "Execution Style",
      label: has("practical") || has("structure")
        ? "Practical & Methodical"
        : "Adaptive & Creative",
      description:
        has("practical") || has("structure")
          ? "Prefers clear standards, reliable steps, and tangible outcomes."
          : "Comfortable shifting gears, experimenting, and shaping original ideas.",
    },
    {
      axis: "Team Orientation",
      label: has("lead")
        ? "Direction-Setting"
        : has("support") || has("helping")
        ? "Supportive & Enablement-Focused"
        : "Balanced Contributor",
      description:
        has("lead")
          ? "Natural fit for steering goals, ownership, and decisions."
          : "Thrives when backing others up, solving bottlenecks, or helping people succeed.",
    },
  ];
}

export function scoreAssessment(
  answers: Record<string, number>,
  questionList: AssessmentQuestion[] = QUESTIONS
): AssessmentResult {
  let iqScore = 0;
  let maxIqScore = 0;

  const domainScores: Record<ReasoningDomain, { score: number; max: number }> = {
    logical: { score: 0, max: 0 },
    numerical: { score: 0, max: 0 },
    pattern: { score: 0, max: 0 },
    verbal: { score: 0, max: 0 },
  };

  const clusterScores: Record<ClusterId, number> = {
    analytical: 0,
    creative: 0,
    technical: 0,
    social: 0,
    business: 0,
    outdoor: 0,
    medical: 0,
    education: 0,
    it_software: 0,
    law_safety: 0,
  };

  const selectedPersonalityTags = new Set<PersonalityTag>();

  for (const q of questionList) {
    const pickedIndex = answers[q.id];

    if (q.section === "IQ") {
      maxIqScore += q.iqValue;
      domainScores[q.domain].max += q.iqValue;

      if (pickedIndex === q.correct) {
        iqScore += q.iqValue;
        domainScores[q.domain].score += q.iqValue;
      }
    } else if (q.section === "Aptitude" && pickedIndex !== undefined) {
      const clustersForOption = q.weights[pickedIndex] ?? [];
      for (const cId of clustersForOption) {
        clusterScores[cId] += 2;
      }
    } else if (q.section === "Personality" && pickedIndex !== undefined) {
      const tag = q.personality[pickedIndex];
      if (tag) {
        selectedPersonalityTags.add(tag);
      }
    }
  }

  // Apply personality modifiers cleanly once per unique selected tag
  for (const tag of selectedPersonalityTags) {
    const mods = PERSONALITY_CLUSTER_MODIFIERS[tag];
    if (!mods) continue;
    for (const [cId, bonus] of Object.entries(mods) as [ClusterId, number][]) {
      clusterScores[cId] += bonus;
    }
  }

  // Apply balanced reasoning-domain boosts instead of penalizing lower total IQ points
  const domains: DomainResult[] = ALL_DOMAINS.map((domain) => ({
    domain,
    score: domainScores[domain].score,
    maxScore: domainScores[domain].max,
    ...DOMAIN_PROFILES[domain],
  })).sort((a, b) => {
    const ratioA = a.maxScore ? a.score / a.maxScore : 0;
    const ratioB = b.maxScore ? b.score / b.maxScore : 0;
    return ratioB - ratioA || b.score - a.score;
  });

  const topDomain = domains[0];
  if (topDomain.domain === "logical" || topDomain.domain === "numerical") {
    clusterScores.analytical += 2;
    clusterScores.it_software += 1;
  } else if (topDomain.domain === "pattern") {
    clusterScores.technical += 2;
    clusterScores.creative += 1;
  } else if (topDomain.domain === "verbal") {
    clusterScores.education += 2;
    clusterScores.social += 1;
  }

  const rankedClusters: RankedCluster[] = ALL_CLUSTERS.map((id) => ({
    id,
    name: CLUSTER_META[id].name,
    score: clusterScores[id],
    careers: CLUSTER_META[id].careers,
  })).sort((a, b) => b.score - a.score);

  const personalityProfile = buildPersonalityProfile(selectedPersonalityTags);
  const topClusters = rankedClusters.slice(0, 3);

  const tailoredSummary = `Your strongest reasoning area is ${topDomain.label} (${topDomain.score}/${topDomain.maxScore}), paired with a ${personalityProfile[2].label.toLowerCase()} style. Your highest-fit paths center on ${topClusters
    .map((c) => c.name)
    .join(", ")}.`;

  return {
    iqScore,
    maxIqScore,
    domains,
    topDomain,
    personalityProfile,
    rankedClusters,
    topClusters,
    tailoredSummary,
  };
}