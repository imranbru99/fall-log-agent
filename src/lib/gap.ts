import { CLEAR_LINE, FIX_LINE } from "@/lib/constants";

export type HomeAnswers = {
  rugSecured: boolean;
  lightWorking: boolean;
  railPresent: boolean;
};

export function namedNos(answers: HomeAnswers) {
  const names: string[] = [];
  if (!answers.rugSecured) names.push("rug");
  if (!answers.lightWorking) names.push("light");
  if (!answers.railPresent) names.push("rail");
  return names;
}

export function filingSentence(names: string[]) {
  return names.length === 0 ? CLEAR_LINE : FIX_LINE;
}

export function jobResultText(names: string[]) {
  if (names.length === 0) return CLEAR_LINE;
  return `${names.join(", ")}. ${FIX_LINE}`;
}
