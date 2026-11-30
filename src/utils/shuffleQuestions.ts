import type { AssessmentQuestion, SectionType } from '../types/assessment';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const SECTION_ORDER: SectionType[] = ['IQ', 'Aptitude', 'Personality'];

export function buildRandomizedQuestions(
  questionList: AssessmentQuestion[]
): AssessmentQuestion[] {
  return SECTION_ORDER.flatMap((section) =>
    shuffleArray(questionList.filter((q) => q.section === section))
  );
}