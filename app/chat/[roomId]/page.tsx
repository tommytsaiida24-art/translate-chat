'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { database, loginAnonymously } from '@/lib/firebase-client';
import { ref, push, onValue, off, serverTimestamp, DataSnapshot } from 'firebase/database';
import { translateText, languageNames, type Language } from '@/lib/translate';
import styles from './chat.module.css';

interface Message {
  id: string;
  uid: string;
  displayName: string;
  text: string;
  originalLang: Language;
  translatedText: string;
  translatedLang: Language;
  timestamp: number;
}

export default function ChatPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const roomId = params.roomId as string;
  const myLang = (searchParams.get('lang') as Language) || 'zh';
  const myName = searchParams.get('name') || '匿名';

  const [user, setUser] = useState<{ uid: string; displayName: string } | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [showTranslate, setShowTranslate] = useState<Record<string, boolean>>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef(ref(database, `rooms/${roomId}/messages`));

  // 匿名登入 + 產生 session userId（區分同一瀏覽器的不同用戶）
  useEffect(() => {
    // 每次進房間產生新的 session userId
    const sessionUserId = `user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    sessionStorage.setItem('sessionUserId', sessionUserId);

    loginAnonymously().then((firebaseUser) => {
      setUser({ uid: sessionUserId, displayName: myName });
    }).catch(console.error);
  }, [myName]);

  // 監聽訊息
  useEffect(() => {
    if (!user) return;

    const messagesRef = roomRef.current;

    const handleSnapshot = (snapshot: DataSnapshot) => {
      const data = snapshot.val();
      if (!data) {
        setMessages([]);
        return;
      }

      const msgList: Message[] = [];
      snapshot.forEach((child) => {
        msgList.push({
          id: child.key!,
          ...child.val(),
        });
      });

      // 按時間排序
      msgList.sort((a, b) => a.timestamp - b.timestamp);
      setMessages(msgList);
    };

    onValue(messagesRef, handleSnapshot);

    return () => {
      off(messagesRef, 'value', handleSnapshot);
    };
  }, [user, roomId]);

  // 自動滾到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 發送訊息
  const handleSend = async () => {
    if (!inputText.trim() || !user) return;

    const text = inputText.trim();
    setInputText('');
    setIsTranslating(true);

    // 翻譯成對方的語言
    const targetLang: Language = myLang === 'zh' ? 'id' : 'zh';
    const translated = await translateText(text, myLang, targetLang);

    const newMessage = {
      uid: user.uid,
      displayName: user.displayName,
      text,
      originalLang: myLang,
      translatedText: translated,
      translatedLang: targetLang,
      timestamp: Date.now(),
    };

    await push(ref(database, `rooms/${roomId}/messages`), newMessage);
    setIsTranslating(false);
  };

  // 複製房間連結
  const copyRoomLink = () => {
    const partnerLang = myLang === 'zh' ? 'id' : 'zh';
    const link = `${window.location.origin}/chat/${roomId}?lang=${partnerLang}&name=${encodeURIComponent(myName)}`;
    navigator.clipboard.writeText(link);
    alert('已複製連結！分享給你的朋友吧～');
  };

  // 切換翻譯顯示
  const toggleTranslate = (msgId: string) => {
    setShowTranslate((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.roomId}>👤 {myName}</span>
        </div>
        <div className={styles.headerRight}>
          <a href="/help" className={styles.helpLink}>📖</a>
          <span className={styles.myLang}>
            {languageNames[myLang]}
          </span>
          <button className={styles.shareBtn} onClick={copyRoomLink}>
            分享 📎
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className={styles.messages}>
        {messages.length === 0 && (
          <div className={styles.empty}>
            <p>還沒有訊息</p>
            <p className={styles.emptyHint}>開始聊天吧！</p>
          </div>
        )}

        {messages.map((msg) => {
          const isMe = msg.uid === user?.uid;
          const showTranslated = showTranslate[msg.id] ?? true;

          return (
            <div
              key={msg.id}
              className={`${styles.message} ${isMe ? styles.myMessage : styles.theirMessage}`}
            >
              <div className={styles.messageHeader}>
                <span className={styles.displayName}>{msg.displayName}</span>
                <span className={styles.lang}>
                  {languageNames[msg.originalLang]}
                </span>
              </div>

              <div className={styles.messageBubble}>
                <p className={styles.originalText}>{msg.text}</p>

                {msg.translatedText !== msg.text && (
                  <button
                    className={styles.translateToggle}
                    onClick={() => toggleTranslate(msg.id)}
                  >
                    {showTranslated ? '🌏 翻譯中' : '🙈 原文'}
                  </button>
                )}

                {showTranslated && msg.translatedText !== msg.text && (
                  <div className={styles.translatedText}>
                    <span className={styles.translateLabel}>
                      → {languageNames[msg.translatedLang]}
                    </span>
                    <p>{msg.translatedText}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className={styles.inputArea}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={`用 ${languageNames[myLang]} 輸入訊息...`}
          className={styles.input}
          disabled={isTranslating}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSend}
          disabled={!inputText.trim() || isTranslating}
        >
          {isTranslating ? '翻譯中...' : '發送'}
        </button>
      </div>
    </div>
  );
}
