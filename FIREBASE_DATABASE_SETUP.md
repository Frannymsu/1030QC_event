# Firebase Database 設定說明

## ✅ 已完成配置

### 1. Firestore Database
- **地區**: asia-east1 (台灣)
- **資料庫**: (default)
- **Collection**: `quiz_submissions`

### 2. 儲存的資料欄位
每次測驗提交都會儲存以下資料：
```javascript
{
  name: "使用者姓名",
  email: "使用者 Email",
  company: "公司名稱",
  score: 6,              // 測驗總分 (0-9)
  character: "張無忌",    // 對應角色
  answers: {             // 各題答案
    q1: 2,
    q2: 2,
    q3: 2
  },
  timestamp: [伺服器時間戳記],
  submittedAt: "2025-10-23T10:30:00.000Z"
}
```

## 🔒 安全規則
- ✅ 允許任何人**新增**資料（提交測驗）
- ❌ 禁止一般用戶**讀取**資料（保護隱私）
- ❌ 禁止**更新**和**刪除**資料

## 📊 查看資料

### 方式一：Firebase Console（推薦）
1. 前往：https://console.firebase.google.com/project/advantech-qc-event/firestore
2. 點擊左側選單的「Firestore Database」
3. 選擇 `quiz_submissions` collection
4. 即可查看所有提交的資料

### 方式二：匯出資料
在 Firebase Console 中可以：
- 匯出為 JSON 格式
- 匯出為 CSV 格式
- 使用 Firebase Admin SDK 批次匯出

## 📈 資料分析

### 基本統計
在 Firestore Console 中可以查看：
- 總提交數量
- 各角色分佈（韋一笑、張無忌、張三豐）
- 平均分數
- 提交時間分佈

### 進階分析
建議使用以下工具：
1. **BigQuery** - 匯出到 BigQuery 進行複雜查詢
2. **Google Data Studio** - 建立視覺化儀表板
3. **Firebase Analytics** - 整合使用者行為分析

## 🔧 管理功能

### 查詢範例（需要 Firebase Admin SDK）
```javascript
// 查詢所有張無忌角色
db.collection('quiz_submissions')
  .where('character', '==', '張無忌')
  .get()

// 查詢特定日期的提交
db.collection('quiz_submissions')
  .where('submittedAt', '>=', '2025-10-23T00:00:00.000Z')
  .orderBy('submittedAt', 'desc')
  .get()

// 查詢高分者（7-9分）
db.collection('quiz_submissions')
  .where('score', '>=', 7)
  .get()
```

## 💰 成本估算

### Firestore 免費額度（Spark Plan）
- **儲存**: 1 GB
- **讀取**: 50,000 次/天
- **寫入**: 20,000 次/天
- **刪除**: 20,000 次/天

### 預估使用量
假設每天 1000 人填寫：
- 寫入: 1000 次（遠低於 20,000 上限）
- 儲存: 約 1000 筆 × 500 bytes = 0.5 MB（遠低於 1 GB 上限）

**結論**: 在免費額度內綽綽有餘！

## 🚀 升級建議

如果每天提交超過 10,000 次，建議：
1. 升級到 **Blaze Plan**（按用量付費）
2. 設置預算警告
3. 啟用資料庫備份

## 📧 匯出Email清單

### 手動匯出
1. 進入 Firestore Console
2. 選擇 `quiz_submissions` collection
3. 點擊右上角「Export」
4. 選擇匯出格式（CSV 或 JSON）
5. 在 Excel 中開啟，篩選 email 欄位

### 自動匯出（可選）
可以設置 Cloud Functions 定期將新的 Email 發送到：
- Google Sheets
- 郵件行銷平台（如 Mailchimp）
- CRM 系統

## 🔗 相關連結

- **Firebase Console**: https://console.firebase.google.com/project/advantech-qc-event
- **Firestore 資料**: https://console.firebase.google.com/project/advantech-qc-event/firestore
- **網站 URL**: https://advantech-qc-event.web.app

## 📝 注意事項

1. ⚠️ 現在的 Firebase Config 是公開的（在 script.js 中），這是正常的
2. ✅ 安全性由 Firestore Rules 控制，不用擔心
3. 💾 資料會永久保存，除非手動刪除
4. 🔄 建議定期備份重要資料

---

**最後更新**: 2025年10月23日
