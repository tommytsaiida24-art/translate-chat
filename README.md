# Translate Chat 🌏

繁體中文 ↔ 印尼文 即時翻譯匿名聊天室（手機 PWA）

## 特色

- 🔒 完全匿名，無需註冊
- 🌏 繁體中文 ↔ 印尼文 即時翻譯
- 📱 可安裝為手機 PWA
- 🔗 透過房間 ID 分享給朋友
- 💬 即時訊息同步（Firebase Realtime DB）
- 🎨 乾淨的移動端介面

## 技術棧

- **前端**: Next.js 14 (App Router)
- **即時資料庫**: Firebase Realtime Database
- **匿名認證**: Firebase Anonymous Auth
- **翻譯**: Puter.js（免費無 API key）
- **部署**: Vercel

## 設定步驟

### 1. 建立 Firebase 專案

1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 點擊「新增專案」→ 輸入專案名稱
3. 完成後進入「Build → Realtime Database」
4. 點擊「建立資料庫」→ 選擇「以測試模式啟動」→ 完成
5. 進入「專案設定」（齒輪圖示）
6. 找到「你的應用程式」區塊，點擊 Web 圖示（</>）
7. 註冊應用程式（可任意命名）
8. 複製 Firebase SDK 設定資訊

### 2. 啟用匿名認證

1. 在 Firebase Console 左側點擊「Build → Authentication」
2. 點擊「開始使用」
3. 在「Sign-in method」標籤中找到「匿名」
4. 點擊啟用 → 儲存

### 3. 設定 Vercel Environment Variables

在 Vercel 專案設定中加入以下環境變數（從 Firebase SDK 設定複製）：

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://your-project-default-rtdb.firebaseio.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4. 部署

1. 將程式碼推送到 GitHub
2. 在 [Vercel](https://vercel.com) 匯入專案
3. 設定上述環境變數
4. Deploy！

### 5. 設定 Firebase 允許名單

部署後需要更新 Firebase 的「已授權網域」：

1. Firebase Console → 專案設定 → 已授權網域
2. 加入你的 Vercel 網址（例如：`translate-chat.vercel.app`）

## 使用方式

1. 選擇你的語言（繁中或印尼文）
2. 點「建立新房間」生成房間 ID
3. 分享房間連結給朋友
4. 對方用連結加入（選擇他們的語言）
5. 開始聊天！訊息會自動翻譯

## 本地開發

```bash
npm install
npm run dev
```

## 注意事項

- 聊天記錄不會保存，關閉即刪除
- 翻譯使用 Puter.js（LLaMA 驅動），無需 API key
- Firebase 免費方案每月 5GB 儲存 + 1GB 傳輸
