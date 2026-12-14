import { nameKey, normalizeName } from "../../server/shared/nepali-name.js";

interface SearchablePerson {
  name?: string | null;
  name_ne?: string | null;
  display_name?: string | null;
}

const RESULT_LIMIT = 50;

function searchKey(value: string) {
  // Include nicknames written in the record, e.g. Asha (Sanu). Never guess a nickname.
  return nameKey(value.replace(/[()“”"]/g, " "));
}

function containsAllParts(values: string[], parts: string[]) {
  return parts.every((part) => values.some((value) => value.includes(part)));
}

export function createPersonSearch<T extends { person: SearchablePerson }>(rows: readonly T[]) {
  // Build once per set of source records, not on every keystroke.
  const index = rows.map((row) => {
    const { name, name_ne, display_name } = row.person;
    const names = [...new Set([name, name_ne, display_name].map((value) => normalizeName(value ?? "")).filter(Boolean))];
    const keys = names.map(searchKey);
    const tokens = keys.flatMap((key) => key.split(" "));
    return { row, names, keys, tokens };
  });

  return (input: string): T[] => {
    const query = normalizeName(input);
    if (query.length < 2 || !/\p{L}/u.test(query)) return [];
    const key = searchKey(query);
    // Keep "ee" searchable in "Meera" without turning it into a one-letter search for "i".
    const canFold = key.length >= 2;
    const originalWords = query.split(" ");
    const words = key.split(" ");

    // Rank before truncating. An exact name can otherwise be buried under 50 partial matches.
    const exact: T[] = [];
    const equivalent: T[] = [];
    const wholeWords: T[] = [];
    const partial: T[] = [];
    for (const { row, names, keys, tokens } of index) {
      if (names.includes(query)) exact.push(row);
      else if (canFold && keys.includes(key)) equivalent.push(row);
      else if (canFold && words.every((word) => tokens.includes(word))) wholeWords.push(row);
      else if (containsAllParts(names, originalWords) || (canFold && containsAllParts(tokens, words))) partial.push(row);
    }
    return [...exact, ...equivalent, ...wholeWords, ...partial].slice(0, RESULT_LIMIT);
  };
}
