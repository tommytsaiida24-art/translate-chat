'use client';

// 翻譯功能 - 使用 Puter.js（免費無 API key）
declare global {
  interface Window {
    puter?: {
      ai: {
        translate: (text: string, options: { target: string; source?: string }) => Promise<string>;
      };
    };
  }
}

export type Language = 'zh' | 'id';

export const languageNames: Record<Language, string> = {
  'zh': '繁體中文',
  'id': 'Bahasa Indonesia',
};

// 翻譯文字
export async function translateText(
  text: string,
  fromLang: Language,
  toLang: Language
): Promise<string> {
  if (!text.trim()) return '';
  if (fromLang === toLang) return text;

  // 載入 Puter.js
  if (!window.puter) {
    await loadPuterJS();
  }

  try {
    const result = await window.puter!.ai.translate(text, {
      target: toLang === 'zh' ? 'zh' : 'id',
      source: fromLang === 'zh' ? 'zh' : 'id',
    });
    return result;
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
  // 印尼文特徵詞
  const indonesianPatterns = [
    /yang|dan|di|ke|dari|untuk|dengan|pada|adalah|ini|itu|tidak|saya|kamu| kami|mereka|apa|siapa|di mana|kapan|mengapa|bagaimana/i
  ];

  // 中文字元範圍
  const chineseRegex = /[\u4e00-\u9fff]/;

  if (chineseRegex.test(text)) {
    return 'zh';
  }

  for (const pattern of indonesianPatterns) {
    if (pattern.test(text)) {
      return 'id';
    }
  }

  return 'id'; // 預設為印尼文（台灣用戶多打繁中）
}
