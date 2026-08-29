'use client';

import styles from './help.module.css';

export default function HelpPage() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>🌏 Translate Chat 使用說明</h1>
        <p className={styles.subtitle}>繁體中文 ↔ 印尼文 即時翻譯聊天室</p>

        {/* 特色概覽 */}
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🔒</span>
            <span>完全匿名，無需註冊</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🌏</span>
            <span>繁體中文 ↔ 印尼文 即時翻譯</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>📱</span>
            <span>可安裝為手機 PWA</span>
          </div>
          <div className={styles.feature}>
            <span className={styles.featureIcon}>🔗</span>
            <span>透過房間 ID 分享給朋友</span>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* 步驟說明 */}
        <h2 className={styles.sectionTitle}>📖 開始使用</h2>

        <div className={styles.step}>
          <div className={styles.stepNumber}>1</div>
          <div className={styles.stepContent}>
            <h3>選擇你的語言</h3>
            <p>在首頁選擇你說的語言（繁體中文 🇹🇼 或印尼文 🇮🇩）</p>
            <div className={styles.screenshot}>
              <div className={styles.mockUI}>
                <div className={styles.mockTitle}>🌏 Translate Chat</div>
                <div className={styles.mockSubtitle}>繁體中文 ↔ 印尼文 即時翻譯</div>
                <div className={styles.mockLabel}>我說的語言：</div>
                <div className={styles.mockButtons}>
                  <div className={`${styles.mockBtn} ${styles.mockBtnActive}`}>🇹🇼 繁體中文</div>
                  <div className={styles.mockBtn}>🇮🇩 Bahasa Indonesia</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.step}>
          <div className={styles.stepNumber}>2</div>
          <div className={styles.stepContent}>
            <h3>輸入名字（可選）</h3>
            <p>輸入你想讓對方看到的名字，不填寫預設為「匿名」</p>
            <div className={styles.screenshot}>
              <div className={styles.mockUI}>
                <div className={styles.mockLabel}>你的名字（可選）：</div>
                <div className={styles.mockInput}>小雅 ✎</div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.step}>
          <div className={styles.stepNumber}>3</div>
          <div className={styles.stepContent}>
            <h3>建立或加入房間</h3>
            <div className={styles.subSteps}>
              <div className={styles.subStep}>
                <span className={styles.subStepIcon}>🚀</span>
                <div>
                  <strong>建立新房間</strong>
                  <p>點擊「建立新房間」生成房間 ID，系統會自動複製分享連結</p>
                </div>
              </div>
              <div className={styles.subStep}>
                <span className={styles.subStepIcon}>🔑</span>
                <div>
                  <strong>加入房間</strong>
                  <p>輸入房間 ID 或貼上朋友分享的連結，加入現有房間</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.step}>
          <div className={styles.stepNumber}>4</div>
          <div className={styles.stepContent}>
            <h3>開始聊天！</h3>
            <p>發送的訊息會自動翻譯成對方的語言。翻譯結果預設會直接顯示在下方。</p>
            <div className={styles.screenshot}>
              <div className={styles.mockChat}>
                <div className={styles.mockChatHeader}>
                  <span>👤 小雅</span>
                  <span>🇮🇩 Bahasa Indonesia</span>
                </div>
                <div className={styles.mockMessages}>
                  <div className={`${styles.mockMsg} ${styles.mockMsgTheirs}`}>
                    <div className={styles.mockMsgName}>印尼朋友 🇮🇩</div>
                    <div className={styles.mockMsgBubble}>
                      <div>Selamat pagi!</div>
                      <div className={styles.mockTranslation}>→ 繁體中文</div>
                      <div className={styles.mockTransText}>早安！</div>
                    </div>
                  </div>
                  <div className={`${styles.mockMsg} ${styles.mockMsgMine}`}>
                    <div className={styles.mockMsgName}>小雅 🇹🇼</div>
                    <div className={styles.mockMsgBubble}>
                      <div>早安！</div>
                      <div className={styles.mockTranslation}>→ Bahasa Indonesia</div>
                      <div className={styles.mockTransText}>Selamat pagi!</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* 功能說明 */}
        <h2 className={styles.sectionTitle}>💡 功能說明</h2>

        <div className={styles.tipCard}>
          <div className={styles.tipIcon}>🔄</div>
          <div className={styles.tipContent}>
            <h3>自動翻譯</h3>
            <p>發送訊息時，系統會自動翻譯成對方的語言。翻譯結果預設顯示，點擊「🙈 原文」可切換回原文檢視。</p>
          </div>
        </div>

        <div className={styles.tipCard}>
          <div className={styles.tipIcon}>📎</div>
          <div className={styles.tipContent}>
            <h3>分享房間</h3>
            <p>點擊聊天頁右上角的「分享」按鈕，系統會複製含有房間 ID 和語言設定的連結。分享時連結已預設對方的語言，方便直接使用。</p>
          </div>
        </div>

        <div className={styles.tipCard}>
          <div className={styles.tipIcon}>🔒</div>
          <div className={styles.tipContent}>
            <h3>隱私安全</h3>
            <p>聊天記錄不會保存，關閉即刪除。所有資料僅存在於當前對話 session 中。</p>
          </div>
        </div>

        <div className={styles.tipCard}>
          <div className={styles.tipIcon}>📱</div>
          <div className={styles.tipContent}>
            <h3>安裝為 PWA</h3>
            <p>在手機上開啟後，點擊「分享」→「加入主畫面」即可安裝為 App，離線也能開啟。</p>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* 提醒 */}
        <div className={styles.notice}>
          <h2 className={styles.sectionTitle}>⚠️ 注意事項</h2>
          <ul className={styles.noticeList}>
            <li>聊天記錄不會保存，關閉即刪除</li>
            <li>翻譯使用 AI 服務，內容僅供參考</li>
            <li>匿名功能無需註冊，但同一瀏覽器重新進入會視為新用戶</li>
            <li>建議使用分享連結邀請對方，避免語言設定錯誤</li>
          </ul>
        </div>

        <a href="/" className={styles.backBtn}>← 返回首頁</a>
      </div>
    </div>
  );
}
