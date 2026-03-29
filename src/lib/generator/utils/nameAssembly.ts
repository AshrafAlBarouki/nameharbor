import { normalizeText, toTitleCase } from "@/src/lib/generator/utils/text";

export function composeName(...parts: string[]) {
  const uniqueParts = parts
    .map((part) => toTitleCase(part.trim()))
    .filter(Boolean)
    .filter(
      (part, index, allParts) =>
        allParts.findIndex(
          (candidate) => candidate.toLowerCase() === part.toLowerCase(),
        ) === index,
    );

  return uniqueParts.join(" ");
}

export function createBlend(first: string, second: string) {
  const left = normalizeText(first).replace(/\s+/g, "");
  const right = normalizeText(second).replace(/\s+/g, "");

  if (!left && !right) {
    return "Harbora";
  }
  if (!left) {
    return toTitleCase(right);
  }
  if (!right) {
    return toTitleCase(left);
  }

  return toTitleCase(
    `${left.slice(0, Math.min(4, left.length))}${right.slice(
      Math.max(0, right.length - 4),
    )}`,
  );
}
