const vowels = 'aeiouAEIOUаеёиоуэюяўАЕЁИОУЭЮЯЎ';
const isVowel = (char) => char ? vowels.includes(char) : false;

const isLetter = (char) => {
  if (!char) return false;
  return /^[a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ]$/.test(char);
};

const isApostrophe = (char) => {
  return char === "'" || char === '’' || char === '‘' || char === '`' || char === 'ъ' || char === 'Ъ';
};

const loanwords = [
  { lat: 'obyekt', cyr: 'объект' },
  { lat: 'subyekt', cyr: 'субъект' },
  { lat: 'podyezd', cyr: 'подъезд' },
  { lat: 'atelye', cyr: 'ателье' },
  { lat: 'byudjet', cyr: 'бюджет' },
  { lat: 'rejissyor', cyr: 'режиссёр' },
  { lat: 'sentabr', cyr: 'сентябрь' },
  { lat: 'oktabr', cyr: 'октябрь' },
  { lat: 'noyabr', cyr: 'ноябрь' },
  { lat: 'dekabr', cyr: 'декабрь' },
  { lat: 'FHDY', cyr: 'ФҲДЁ' },
  // Exceptions
  { lat: 'mo‘jiza', cyr: 'мўъжиза' },
  { lat: 'Mo‘jiza', cyr: 'Мўъжиза' },
  { lat: 'mo‘tabar', cyr: 'мўътабар' },
  { lat: 'mo‘tadil', cyr: 'мўътадил' },
  // TS (Ц) rule examples from VM-339
  { lat: 'sivilizatsiya', cyr: 'цивилизация' },
  { lat: 'aksiya', cyr: 'акция' },
  { lat: 'shpris', cyr: 'шприц' },
  { lat: 'konstitutsiya', cyr: 'конституция' },
  { lat: 'ofitser', cyr: 'офицер' },
  { lat: 'politsiya', cyr: 'полиция' }
];

function protectRomanNumerals(text) {
  const romanRegex = /(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])\b([IVXLCDM]+)\b(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])/g;
  const placeholders = [];
  const protectedText = text.replace(romanRegex, (match) => {
    placeholders.push(match);
    return `@@${placeholders.length - 1}@@`;
  });
  return { protectedText, placeholders };
}

function restoreRomanNumerals(text, placeholders) {
  let result = text;
  for (let i = 0; i < placeholders.length; i++) {
    result = result.replace(`@@${i}@@`, placeholders[i]);
  }
  return result;
}

function replaceLoanwordsLotinToKirill(text) {
  let result = text;
  for (const word of loanwords) {
    const regex = new RegExp('(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘\'])' + word.lat + '(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘\'])', 'gi');
    result = result.replace(regex, (match) => {
      if (match === match.toUpperCase()) {
        return word.cyr.toUpperCase();
      }
      if (match[0] === match[0].toUpperCase()) {
        return word.cyr.charAt(0).toUpperCase() + word.cyr.slice(1);
      }
      return word.cyr;
    });
  }
  return result;
}

function replaceLoanwordsCyrillicToLotin(text) {
  let result = text;
  for (const word of loanwords) {
    const regex = new RegExp('(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘\'])' + word.cyr + '(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘\'])', 'gi');
    result = result.replace(regex, (match) => {
      if (match === match.toUpperCase()) {
        return word.lat.toUpperCase();
      }
      if (match[0] === match[0].toUpperCase()) {
        return word.lat.charAt(0).toUpperCase() + word.lat.slice(1);
      }
      return word.lat;
    });
  }
  return result;
}

function applySpellingCorrectionsLotinToKirill(text) {
  let result = text;
  result = result.replace(/kg/g, 'kk');
  result = result.replace(/Kg/g, 'Kk');
  result = result.replace(/KG/g, 'KK');
  result = result.replace(/qg/g, 'qq');
  result = result.replace(/Qg/g, 'Qq');
  result = result.replace(/QG/g, 'QQ');
  result = result.replace(/\bYo['’‘`]?\.(?=\s*[A-Z])/g, 'Y.');
  return result;
}

function applySpellingCorrectionsCyrillicToLotin(text) {
  let result = text;
  result = result.replace(/кг/g, 'kk');
  result = result.replace(/Кг/g, 'Kk');
  result = result.replace(/КГ/g, 'KK');
  result = result.replace(/қг/g, 'qq');
  result = result.replace(/Қг/g, 'Qq');
  result = result.replace(/ҚГ/g, 'QQ');
  return result;
}

function applyGrammarAndTypography(text) {
  let result = text;
  
  result = result.replace(/(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])(\d+)\s*[-—–\s]\s*(yil|asr|chi|yillar|asrlar|йил|аср|чи|йиллар|асрлар)(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])/gi, '$1-$2');
  result = result.replace(/(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])(\d+)(yil|asr|chi|yillar|asrlar|йил|аср|чи|йиллар|асрлар)(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])/gi, '$1-$2');
  
  result = result.replace(/(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])([IVXLCDM]+)\s*[-—–]\s*(yil|asr|chi|yillar|asrlar|йил|аср|чи|йиллар|асрлар)(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])/gi, '$1 $2');
  
  result = result.replace(/(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])(\d+)\s*[-—–]\s*(\d+)(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])/g, '$1–$2');
  
  result = result.replace(/([^,!?.\s])\s+(ammo|biroq|lekin|аммо|бироқ|лекин)(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])/gi, '$1, $2');
  
  result = result.replace(/(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])(Shuningdek|Shuning uchun|Jumladan|Xususan|Шунингдек|Шунинг учун|Жумлаdan|Хусусан)\s+([a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚ])/g, '$1, $2');
  result = result.replace(/([^,!?.\s])\s+(shuningdek|shuning uchun|jumladan|xususan|шунингдек|шунинг uchun|жумладан|хусусан)(?![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])/gi, '$1, $2');
  result = result.replace(/(?<![a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ’‘'])(shuningdek|shuning uchun|jumladan|xususan|шунингдек|шунинг uchun|жумладан|хусусан)\s+([a-zA-Zа-яА-ЯёЁўЎғҒҳҲқҚ])/gi, '$1, $2');
  
  result = result.replace(/(ya['’‘`]ni|bunda|яъни|бунда)\s*,\s+/gi, '$1 ');
  
  result = result.replace(/,(?:\s*,)+/g, ',');
  
  return result;
}

export function latin2krill(text) {
  if (!text) return '';
  
  const { protectedText, placeholders } = protectRomanNumerals(text);
  let result = protectedText;
  
  result = replaceLoanwordsLotinToKirill(result);
  result = applySpellingCorrectionsLotinToKirill(result);
  
  // 1. o‘ / g‘
  result = result.replace(/o['’‘`]/g, 'ў');
  result = result.replace(/O['’‘`]/g, 'Ў');
  result = result.replace(/g['’‘`]/g, 'ғ');
  result = result.replace(/G['’‘`]/g, 'Ғ');
  
  // 2. Digraphs
  const digraphs = [
    { regex: /ye/g, repl: 'е' },
    { regex: /Ye/g, repl: 'Е' },
    { regex: /YE/g, repl: 'Е' },
    { regex: /yE/g, repl: 'е' },
    
    { regex: /yo/g, repl: 'ё' },
    { regex: /Yo/g, repl: 'Ё' },
    { regex: /YO/g, repl: 'Ё' },
    { regex: /yO/g, repl: 'ё' },
    
    { regex: /yu/g, repl: 'ю' },
    { regex: /Yu/g, repl: 'Ю' },
    { regex: /YU/g, repl: 'Ю' },
    { regex: /yU/g, repl: 'ю' },
    
    { regex: /ya/g, repl: 'я' },
    { regex: /Ya/g, repl: 'Я' },
    { regex: /YA/g, repl: 'Я' },
    { regex: /yA/g, repl: 'я' },
    
    { regex: /sh/g, repl: 'ш' },
    { regex: /Sh/g, repl: 'Ш' },
    { regex: /SH/g, repl: 'Ш' },
    { regex: /sH/g, repl: 'ш' },
    
    { regex: /ch/g, repl: 'ч' },
    { regex: /Ch/g, repl: 'Ч' },
    { regex: /CH/g, repl: 'Ч' },
    { regex: /cH/g, repl: 'ч' }
  ];
  
  for (const digraph of digraphs) {
    result = result.replace(digraph.regex, digraph.repl);
  }
  
  // 3. Context-aware E/e
  result = result.replace(/[eE]/g, (match, offset, str) => {
    const prevChar = offset > 0 ? str[offset - 1] : null;
    const isUpper = match === 'E';
    
    const isStartOrVowel = (!prevChar || !isLetter(prevChar) || isVowel(prevChar)) && !isApostrophe(prevChar);
    
    if (isStartOrVowel) {
      return isUpper ? 'Э' : 'э';
    } else {
      return isUpper ? 'Е' : 'е';
    }
  });
  
  // 4. Single character mapping
  const latinToCyrillicSingleMap = {
    'a': 'а', 'A': 'А',
    'b': 'б', 'B': 'Б',
    'v': 'в', 'V': 'В',
    'g': 'г', 'G': 'Г',
    'd': 'д', 'D': 'Д',
    'z': 'з', 'Z': 'З',
    'i': 'и', 'I': 'И',
    'j': 'ж', 'J': 'Ж',
    'k': 'к', 'K': 'К',
    'l': 'л', 'L': 'Л',
    'm': 'м', 'M': 'М',
    'n': 'н', 'N': 'Н',
    'o': 'о', 'O': 'О',
    'p': 'п', 'P': 'П',
    'r': 'р', 'R': 'Р',
    's': 'с', 'S': 'С',
    't': 'т', 'T': 'Т',
    'u': 'у', 'U': 'У',
    'f': 'ф', 'F': 'Ф',
    'x': 'х', 'X': 'Х',
    'y': 'й', 'Y': 'Й',
    'q': 'қ', 'Q': 'Қ',
    'h': 'ҳ', 'H': 'Ҳ',
    "'": 'ъ',
    '’': 'ъ',
    '‘': 'ъ',
    '`': 'ъ'
  };
  
  let finalResult = '';
  for (let i = 0; i < result.length; i++) {
    const char = result[i];
    finalResult += latinToCyrillicSingleMap[char] || char;
  }
  
  finalResult = restoreRomanNumerals(finalResult, placeholders);
  
  return applyGrammarAndTypography(finalResult);
}

export function krill2latin(text) {
  if (!text) return '';
  
  const { protectedText, placeholders } = protectRomanNumerals(text);
  let result = protectedText;
  
  result = replaceLoanwordsCyrillicToLotin(result);
  result = applySpellingCorrectionsCyrillicToLotin(result);
  
  // 1. Pre-replace ъ/ь followed by e, yo, yu, ya
  result = result.replace(/[ъЪьЬ]([еЕёЁюЮяЯ])/g, (match, vowel) => {
    const vowelMap = {
      'е': 'ye', 'Е': 'Ye',
      'ё': 'yo', 'Ё': 'Yo',
      'ю': 'yu', 'Ю': 'Yu',
      'я': 'ya', 'Я': 'Ya'
    };
    const isFirstUpper = match[0] === match[0].toUpperCase();
    const isSecondUpper = vowel === vowel.toUpperCase();
    if (isFirstUpper && isSecondUpper) {
      return vowelMap[vowel].toUpperCase();
    }
    return vowelMap[vowel];
  });
  
  // 2. Context-aware е/Е (Before other replacements!)
  const isCyrillicLetter = (char) => {
    if (!char) return false;
    return /^[а-яА-ЯёЁўЎғҒҳҲқҚъЪьЬ]$/.test(char);
  };
  
  result = result.replace(/[еЕ]/g, (match, offset, str) => {
    const prevChar = offset > 0 ? str[offset - 1] : null;
    const nextChar = offset < str.length - 1 ? str[offset + 1] : null;
    const isUpper = match === 'Е';
    
    const isAfterVowelOrStart = !prevChar || !isCyrillicLetter(prevChar) || isVowel(prevChar) || prevChar === 'ь' || prevChar === 'Ь' || prevChar === 'ъ' || prevChar === 'Ъ';
    
    if (isAfterVowelOrStart) {
      if (isUpper) {
        const isNextUpper = nextChar && nextChar === nextChar.toUpperCase() && nextChar !== nextChar.toLowerCase();
        const isPrevUpper = prevChar && prevChar === prevChar.toUpperCase() && prevChar !== prevChar.toLowerCase();
        if (isNextUpper || isPrevUpper) {
          return 'YE';
        }
        return 'Ye';
      }
      return 'ye';
    } else {
      return isUpper ? 'E' : 'e';
    }
  });
  
  // 3. Digraphs
  const cyrillicDigraphMap = {
    'ш': { lower: 'sh', title: 'Sh', upper: 'SH' },
    'Ш': { lower: 'sh', title: 'Sh', upper: 'SH' },
    'ч': { lower: 'ch', title: 'Ch', upper: 'CH' },
    'Ч': { lower: 'ch', title: 'Ch', upper: 'CH' },
    'ё': { lower: 'yo', title: 'Yo', upper: 'YO' },
    'Ё': { lower: 'yo', title: 'Yo', upper: 'YO' },
    'ю': { lower: 'yu', title: 'Yu', upper: 'YU' },
    'Ю': { lower: 'yu', title: 'Yu', upper: 'YU' },
    'я': { lower: 'ya', title: 'Ya', upper: 'YA' },
    'Я': { lower: 'ya', title: 'Ya', upper: 'YA' },
    'щ': { lower: 'shch', title: 'Shch', upper: 'SHCH' },
    'Щ': { lower: 'shch', title: 'Shch', upper: 'SHCH' }
  };
  
  result = result.replace(/[шШчЧёЁюЮяЯщЩ]/g, (match, offset, str) => {
    const prevChar = offset > 0 ? str[offset - 1] : null;
    const nextChar = offset < str.length - 1 ? str[offset + 1] : null;
    const mapping = cyrillicDigraphMap[match];
    
    const isUpper = match === match.toUpperCase() && match !== match.toLowerCase();
    if (!isUpper) return mapping.lower;
    
    const isNextUpper = nextChar && nextChar === nextChar.toUpperCase() && nextChar !== nextChar.toLowerCase();
    const isPrevUpper = prevChar && prevChar === prevChar.toUpperCase() && prevChar !== prevChar.toLowerCase();
    
    if (isNextUpper || isPrevUpper) {
      return mapping.upper;
    }
    return mapping.title;
  });
  
  // 4. Context-aware Ц/ц (TS vs S)
  result = result.replace(/[цЦ]/g, (match, offset, str) => {
    const prevChar = offset > 0 ? str[offset - 1] : null;
    const nextChar = offset < str.length - 1 ? str[offset + 1] : null;
    const isUpper = match === 'Ц';
    
    const isBetweenVowels = isVowel(prevChar) && isVowel(nextChar);
    
    if (isBetweenVowels) {
      if (isUpper) {
        const isNextUpper = nextChar && nextChar === nextChar.toUpperCase() && nextChar !== nextChar.toLowerCase();
        const isPrevUpper = prevChar && prevChar === prevChar.toUpperCase() && prevChar !== prevChar.toLowerCase();
        return (isNextUpper || isPrevUpper) ? 'TS' : 'Ts';
      }
      return 'ts';
    } else {
      return isUpper ? 'S' : 's';
    }
  });
  
  // 5. ў, Ў, ғ, Ғ
  result = result.replace(/ў/g, 'o‘');
  result = result.replace(/Ў/g, 'O‘');
  result = result.replace(/ғ/g, 'g‘');
  result = result.replace(/Ғ/g, 'G‘');
  
  // 6. Single character mapping
  const cyrillicToLatinSingleMap = {
    'а': 'a', 'А': 'A',
    'б': 'b', 'Б': 'B',
    'в': 'v', 'В': 'V',
    'г': 'g', 'Г': 'G',
    'д': 'd', 'Д': 'D',
    'ж': 'j', 'Ж': 'J',
    'з': 'z', 'З': 'Z',
    'и': 'i', 'И': 'I',
    'й': 'y', 'Й': 'Y',
    'к': 'k', 'К': 'K', // Cyrillic К
    'л': 'l', 'Л': 'L',
    'м': 'm', 'М': 'M',
    'н': 'n', 'Н': 'N',
    'о': 'o', 'О': 'O',
    'п': 'p', 'П': 'P',
    'р': 'r', 'Р': 'R',
    'с': 's', 'С': 'S',
    't': 't', 'Т': 'T',
    'у': 'u', 'У': 'U',
    'ф': 'f', 'Ф': 'F',
    'х': 'x', 'Х': 'X',
    'э': 'e', 'Э': 'E',
    'қ': 'q', 'Қ': 'Q',
    'ҳ': 'h', 'Ҳ': 'H',
    'ъ': '’', 'Ъ': '’', // Rule 1: tutuq is ’ (U+2019)
    'ь': '', 'Ь': '',
    'ы': 'i', 'Ы': 'I'
  };
  
  let finalResult = '';
  for (let i = 0; i < result.length; i++) {
    const char = result[i];
    finalResult += cyrillicToLatinSingleMap[char] || char;
  }
  
  finalResult = restoreRomanNumerals(finalResult, placeholders);
  
  return applyGrammarAndTypography(finalResult);
}
