# Logo 檔案說明

## ⚠️ 重要提醒

請確保將 **Advantech_logo_std.png** 檔案放置在此專案資料夾中。

### 如何新增 Logo：

1. **方式一：直接複製**
   - 將 `Advantech_logo_std.png` 檔案複製到此資料夾
   - 確保檔名完全一致

2. **方式二：修改 HTML**
   - 如果 Logo 檔案名稱不同，請修改 `index.html` 中的這一行：
   ```html
   <img src="Advantech_logo_std.png" alt="Advantech Logo">
   ```
   - 將 `src` 屬性改為你的 Logo 檔案名稱

3. **方式三：使用線上連結**
   - 如果 Logo 存放在網路上，可以直接使用 URL：
   ```html
   <img src="https://example.com/your-logo.png" alt="Advantech Logo">
   ```

### Logo 建議規格：
- 格式：PNG（透明背景最佳）
- 尺寸：建議高度 50-100px
- 檔案大小：建議小於 100KB

---

如果暫時沒有 Logo 檔案，頁面仍可正常運作，只是左上角不會顯示 Logo。
