// The browser and the moderation queue derive this key in memory. Never display or persist it.
// Letter values adapted from the Nepal Survey Department tables (BGN/PCGN 2011):
// https://assets.publishing.service.gov.uk/media/5ab4e364e5274a1aa5933450/ROMANIZATION_OF_NEPALI.pdf
// prettier-ignore
const consonants = {
  क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "ng",
  च: "ch", छ: "chh", ज: "j", झ: "jh", ञ: "n",
  ट: "t", ठ: "th", ड: "d", ढ: "dh", ण: "n",
  त: "t", थ: "th", द: "d", ध: "dh", न: "n",
  प: "p", फ: "ph", ब: "b", भ: "bh", म: "m",
  य: "y", र: "r", ल: "l", व: "v", श: "sh", ष: "sh", स: "s", ह: "h",
};

// prettier-ignore
const vowels = {
  अ: "a", आ: "a", इ: "i", ई: "i", उ: "u", ऊ: "u", ऋ: "ri", ए: "e", ऐ: "ai", ओ: "o", औ: "au",
  "ा": "a", "ि": "i", "ी": "i", "ु": "u", "ू": "u", "ृ": "ri", "े": "e", "ै": "ai", "ो": "o", "ौ": "au",
};

function romanize(input) {
  // Common spellings in names such as Gyan, Shrestha and Singh.
  const word = input.replaceAll("ज्ञ", "ग्य").replaceAll("ष्ठ", "स्थ").replaceAll("सिंह", "सिंघ");
  let result = "";
  for (let i = 0; i < word.length; i++) {
    const letter = word[i];
    const next = word[i + 1];
    if (consonants[letter]) {
      result += letter === "ङ" && next === "्" ? "n" : consonants[letter];
      // Keep the inherent 'a' inside a word and in final conjuncts (Chandra),
      // but drop it after a simple final consonant (Ram).
      if (next !== "्" && !vowels[next] && (next || word[i - 1] === "्")) result += "a";
    } else if (letter === "ं") {
      result += next && "पफबभम".includes(next) ? "m" : "n";
    } else if (letter !== "्" && letter !== "ँ") {
      result += vowels[letter] ?? (letter === "ः" ? "h" : letter);
    }
  }
  return result;
}

export function normalizeName(name) {
  return name
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\u200c\u200d]/g, "")
    .trim()
    .replace(/\s+/g, " ");
}

export function nameKey(name) {
  return normalizeName(name)
    .replace(/\p{Script=Devanagari}+/gu, romanize)
    .normalize("NFD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
    .replaceAll("aa", "a")
    .replaceAll("ee", "i")
    .replaceAll("oo", "u")
    .replaceAll("w", "v")
    .replace(/\blaxmi\b/g, "lakshmi");
}
