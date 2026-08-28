'use client';

export type Language = 'zh' | 'id';

export const languageNames: Record<Language, string> = {
  'zh': '繁體中文',
  'id': 'Bahasa Indonesia',
};

// 翻譯文字 - 使用 Puter.js chat
export async function translateText(
  text: string,
  fromLang: Language,
  toLang: Language
): Promise<string> {
  if (!text.trim()) return '';
  if (fromLang === toLang) return text;

  // 載入 Puter.js
  if (typeof window !== 'undefined' && !(window as any).puter) {
    await loadPuterJS();
  }

  try {
    const targetName = toLang === 'zh' ? '繁體中文' : 'Bahasa Indonesia';
    const prompt = `Translate the following text to ${targetName}. Output ONLY the translation, nothing else.\n\n${text}`;

    const result = await (window as any).puter.ai.chat(prompt, {
      model: 'gpt-4o-mini',
    });

    return result?.message?.content || text;
  } catch (error) {
    console.error('Translation failed:', error);
    return text; // 翻譯失敗時回傳原文
  }
}

// 載入 Puter.js
function loadPuterJS(): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.puter.com/v2/';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Puter.js'));
    document.head.appendChild(script);
  });
}

// 偵測語言（簡單版：檢查是否含中文或印尼文特徵）
export function detectLanguage(text: string): Language {
  // 中文字元範圍
  const chineseRegex = /[\u4e00-\u9fff]/;

  if (chineseRegex.test(text)) {
    return 'zh';
  }

  // 印尼文特徵詞
  const indonesianPatterns = [
    /yang|dan|di|ke|dari|untuk|dengan|pada|adalah|ini|itu|tidak|saya|kamu|kami|mereka|apa|siapa|di mana|kapan|mengapa|bagaimana/i
  ];

  for (const pattern of indonesianPatterns) {
    if (pattern.test(text)) {
      return 'id';
    }
  }

  return 'id'; // 預設為印尼文
}
