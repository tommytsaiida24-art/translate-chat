'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  const router = useRouter();
  const [roomId, setRoomId] = useState('');
  const [myLang, setMyLang] = useState<'zh' | 'id'>('zh');
  const [myName, setMyName] = useState('');

  // 生成隨機房間 ID
  const generateRoomId = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleCreateRoom = () => {
    const newRoomId = generateRoomId();
    router.push(`/chat/${newRoomId}?lang=${myLang}&name=${encodeURIComponent(myName.trim() || '匿名')}`);
  };

  const handleJoinRoom = () => {
    if (roomId.trim()) {
      router.push(`/chat/${roomId.trim()}?lang=${myLang}&name=${encodeURIComponent(myName.trim() || '匿名')}`);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>🌏 Translate Chat</h1>
        <p className={styles.subtitle}>繁體中文 ↔ 印尼文 即時翻譯</p>

        {/* 語言設定 */}
        <div className={styles.langSection}>
          <label className={styles.label}>我說的語言：</label>
          <div className={styles.langButtons}>
            <button
              className={`${styles.langBtn} ${myLang === 'zh' ? styles.active : ''}`}
              onClick={() => setMyLang('zh')}
            >
              🇹🇼 繁體中文
            </button>
            <button
              className={`${styles.langBtn} ${myLang === 'id' ? styles.active : ''}`}
              onClick={() => setMyLang('id')}
            >
              🇮🇩 Bahasa Indonesia
            </button>
          </div>
        </div>

        {/* 名字設定 */}
        <div className={styles.langSection}>
          <label className={styles.label}>你的名字（可選）：</label>
          <input
            type="text"
            placeholder="匿名"
            value={myName}
            onChange={(e) => setMyName(e.target.value)}
            className={styles.input}
            maxLength={20}
          />
        </div>

        {/* 建立房間 */}
        <button className={styles.primaryBtn} onClick={handleCreateRoom}>
          🚀 建立新房間
        </button>

        <div className={styles.divider}>或</div>

        {/* 加入房間 */}
        <div className={styles.joinSection}>
          <input
            type="text"
            placeholder="輸入房間 ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value.toLowerCase())}
            className={styles.input}
            maxLength={20}
          />
          <button
            className={styles.secondaryBtn}
            onClick={handleJoinRoom}
            disabled={!roomId.trim()}
          >
            加入房間
          </button>
        </div>
      </div>

      <footer className={styles.footer}>
        <Link href="/help" className={styles.helpLink}>📖 使用說明</Link>
        <p>聊天記錄不會保存，關閉即刪除 🔒</p>
        <p className={styles.version}>v0.05</p>
      </footer>
    </div>
  );
}
