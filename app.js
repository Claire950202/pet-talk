:root {
  --primary-blue: #1e88e5;
  --dark-blue: #1565c0;
  --light-blue: #e3f2fd;
  --bg-blue: hsl(67, 100%, 87%);
  --white: #ffffff;
  --text-dark: #263238;
  --text-muted: #607d8b;
  --border-color: #bbdefb;
  --accent-gold: #ffb300;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: "Segoe UI", "Microsoft JhengHei", sans-serif;
}

body {
  background-color: hsl(67, 100%, 87%) !important;
  color: var(--text-dark);
  line-height: 1.6;
}

/* 頂部主選單導覽列（鎖定藍底白字） */
.navbar {
  background-color: #1e88e5 !important;
  color: #ffffff !important;
  padding: 12px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(21, 101, 192, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-brand {
  font-size: 1.3rem;
  font-weight: bold;
  color: #ffffff !important;
  cursor: pointer;
  white-space: nowrap;
}

.hamburger-btn {
  display: none;
  background-color: rgba(255, 255, 255, 0.18);
  color: #ffffff;
  font-size: 1.3rem;
  padding: 4px 10px;
  border-radius: 8px;
  line-height: 1.2;
}

.nav-collapse {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  margin-left: 24px;
}

.main-menu {
  display: flex;
  gap: 8px;
}

.menu-item {
  color: rgba(255, 255, 255, 0.9);
  padding: 6px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.2s;
}

.menu-item:hover, .menu-item.active {
  background-color: rgba(255, 255, 255, 0.22);
  color: #ffffff;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* 導覽列四語下拉選單 */
.lang-select {
  width: auto;
  margin-bottom: 0;
  background-color: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border: 1.5px solid #ffffff;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  outline: none;
  transition: background-color 0.2s;
}

.lang-select:hover, .lang-select:focus {
  background-color: rgba(255, 255, 255, 0.25);
  color: #ffffff;
}

.lang-select option {
  background-color: #ffffff;
  color: var(--text-dark);
  font-weight: 600;
}

/* 導覽列已登入頭像 */
.user-avatar-nav {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #ffffff;
  color: var(--primary-blue);
  padding: 4px 12px 4px 6px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;
  white-space: nowrap;
  transition: transform 0.15s;
}

.user-avatar-nav:hover {
  transform: scale(1.03);
}

.avatar-circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: var(--primary-blue);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  overflow: hidden;
  flex-shrink: 0;
}

.avatar-circle img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* 按鈕樣式 */
button {
  cursor: pointer;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 0.95rem;
  font-weight: 600;
  transition: all 0.2s;
}

.btn-primary {
  background-color: #ffffff;
  color: var(--primary-blue);
}

.post-box .btn-primary, .modal .btn-primary, .settings-card .btn-primary, .chat-input-area .btn-primary, .feed-card .btn-primary {
  background-color: var(--primary-blue);
  color: #ffffff;
}

.post-box .btn-primary:hover, .modal .btn-primary:hover, .settings-card .btn-primary:hover, .chat-input-area .btn-primary:hover, .feed-card .btn-primary:hover {
  background-color: var(--dark-blue);
}

.btn-back {
  background-color: var(--light-blue);
  color: var(--dark-blue);
}

.btn-danger {
  background-color: #ffebee;
  color: #c62828;
}

.full-width { width: 100%; }
.hidden { display: none !important; }
.mobile-only-btn { display: none; }

/* 主容器與視圖 */
.container {
  max-width: 1020px;
  margin: 0 auto;
  padding: 28px 20px;
}

.view { display: none; }
.view.active { display: block; animation: fadeIn 0.25s ease; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.hero-text {
  text-align: center;
  margin-bottom: 28px;
}

.hero-text h1 { color: var(--dark-blue); font-size: 1.8rem; margin-bottom: 6px; }
.hero-text p { color: var(--text-muted); }

/* 首頁雙卡片（保持純白色框底） */
.home-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 28px;
}

.main-card {
  background-color: #ffffff !important;
  border: 2px solid var(--border-color);
  border-radius: 24px;
  padding: 32px 20px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 14px rgba(30, 136, 229, 0.08);
}

.main-card:hover {
  transform: translateY(-5px);
  border-color: var(--primary-blue);
  box-shadow: 0 10px 24px rgba(30, 136, 229, 0.2);
}

.img-box {
  width: 260px;
  height: 260px;
  margin: 0 auto 20px;
  border-radius: 50%;
  overflow: hidden;
  padding: 0;
  background-color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.img-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.main-card h2 {
  color: var(--primary-blue);
  margin-bottom: 8px;
  font-size: 1.4rem;
}

.main-card p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* 標題列與徽章 */
.section-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.badge {
  background-color: #fff8e1;
  color: #f57f17;
  border: 1px solid #ffe082;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
}

/* 寵物 6 大分類卡片（固定 3×2 排版＋純白色框底） */
.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.cat-card {
  position: relative;
  background-color: #ffffff !important;
  border: 2px solid var(--border-color);
  border-radius: 18px;
  padding: 24px 16px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.cat-card:hover {
  border-color: var(--primary-blue);
  transform: translateY(-3px);
}

.cat-card.pinned {
  border-color: var(--accent-gold);
  background: linear-gradient(to bottom, #fffdf5, #ffffff) !important;
  box-shadow: 0 4px 12px rgba(255, 179, 0, 0.18);
}

.pin-tag {
  position: absolute;
  top: -10px;
  right: 10px;
  background-color: var(--accent-gold);
  color: #fff;
  font-size: 0.75rem;
  font-weight: bold;
  padding: 2px 8px;
  border-radius: 10px;
}

.cat-card img {
  width: 170px;
  height: 170px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 14px;
}

.cat-card h3 {
  font-size: 1.2rem;
  color: var(--text-dark);
}

/* 發文區塊與表單（純白色框底） */
.post-box, .settings-card {
  background-color: #ffffff !important;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  padding: 22px;
  margin-bottom: 22px;
}

.post-box h3, .settings-card h3 { color: var(--dark-blue); margin-bottom: 14px; }

.form-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 10px;
}

.post-box input[type="text"], .post-box textarea, .post-box select,
.modal input, .settings-card input[type="text"], .settings-card input[type="password"] {
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 14px;
  border: 1.5px solid var(--border-color);
  border-radius: 8px;
  font-size: 0.95rem;
  background-color: #ffffff;
}

.post-box input:focus, .post-box textarea:focus, .post-box select:focus, .modal input:focus, .settings-card input:focus {
  outline: none;
  border-color: var(--primary-blue);
}

.field-label {
  display: block;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 6px;
  font-size: 0.95rem;
}

/* 使用者設定：頭像編輯列 */
.avatar-edit-row {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
  flex-wrap: wrap;
}

.avatar-preview-large {
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background-color: var(--primary-blue);
  color: #ffffff;
  font-size: 2rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 3px solid var(--border-color);
  flex-shrink: 0;
}

.avatar-preview-large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.avatar-edit-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}

/* 照片上傳與預覽區樣式 */
.upload-row {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 14px;
}

.upload-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: var(--light-blue);
  color: var(--dark-blue);
  border: 1.5px dashed var(--primary-blue);
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-btn:hover {
  background-color: #bbdefb;
}

.image-preview-box {
  position: relative;
  display: inline-block;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid var(--border-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.image-preview-box img {
  display: block;
  max-width: 240px;
  max-height: 200px;
  object-fit: cover;
}

.remove-img-btn {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 26px;
  height: 26px;
  padding: 0;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.65);
  color: #ffffff;
  font-size: 1.1rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-img-btn:hover {
  background-color: #e53935;
}

/* 貼文內的附圖顯示 */
.post-attached-img {
  margin-top: 12px;
  max-width: 100%;
  max-height: 360px;
  border-radius: 12px;
  object-fit: cover;
  border: 1px solid #e3f2fd;
  display: block;
}

/* 貼文卡片與社交互動列（純白色框底） */
.feed-list { display: flex; flex-direction: column; gap: 16px; }

.feed-card {
  background-color: #ffffff !important;
  border-left: 5px solid var(--primary-blue);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.feed-card.recommended {
  border-left-color: var(--accent-gold);
}

.feed-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 8px;
}

.topic-badge {
  background-color: var(--light-blue);
  color: var(--dark-blue);
  padding: 2px 10px;
  border-radius: 12px;
  font-weight: bold;
  font-size: 0.8rem;
}

.rec-badge {
  background-color: #fff8e1;
  color: #ef6c00;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.78rem;
  font-weight: bold;
}

.feed-card h4 { font-size: 1.15rem; margin-bottom: 8px; }

.adopt-action-row {
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid #eceff1;
  display: flex;
  align-items: center;
  gap: 10px;
}

.self-post-tag {
  font-size: 0.85rem;
  color: var(--text-muted);
  background-color: #f5f8fa;
  padding: 4px 12px;
  border-radius: 16px;
}

/* 按讚 / 留言 / 收藏按鈕列 */
.action-bar {
  display: flex;
  gap: 12px;
  margin-top: 14px;
  padding-top: 10px;
  border-top: 1px solid #eceff1;
}

.action-btn {
  background-color: #f5f8fa;
  color: var(--text-muted);
  padding: 5px 12px;
  border-radius: 16px;
  font-size: 0.88rem;
  display: flex;
  align-items: center;
  gap: 5px;
}

.action-btn:hover { background-color: var(--light-blue); color: var(--primary-blue); }
.action-btn.active-like { background-color: #ffebee; color: #e53935; }
.action-btn.active-bookmark { background-color: #fff8e1; color: #f57f17; }

/* 留言區 */
.comment-section {
  margin-top: 12px;
  background-color: #f9fcff;
  padding: 10px 14px;
  border-radius: 8px;
}

.comment-item {
  font-size: 0.9rem;
  padding: 4px 0;
  border-bottom: 1px dashed #e0e0e0;
}

.comment-input-row {
  display: flex;
  gap: 8px;
  margin-top: 8px;
}

.comment-input-row input {
  flex: 1;
  padding: 6px 10px;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  background-color: #ffffff;
}

/* =========================================
   私訊聊天室排版
   ========================================= */
.chat-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  background-color: #ffffff !important;
  border: 1.5px solid var(--border-color);
  border-radius: 16px;
  overflow: hidden;
  min-height: 500px;
  box-shadow: 0 4px 14px rgba(30, 136, 229, 0.08);
}

.chat-sidebar {
  border-right: 1px solid var(--border-color);
  background-color: #f9fcff;
  display: flex;
  flex-direction: column;
}

.chat-sidebar-header {
  padding: 14px 16px;
  font-weight: bold;
  color: var(--dark-blue);
  background-color: #e3f2fd;
  border-bottom: 1px solid var(--border-color);
}

.chat-room-list {
  flex: 1;
  overflow-y: auto;
}

.chat-room-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-bottom: 1px solid #eceff1;
  cursor: pointer;
  transition: background-color 0.15s;
}

.chat-room-item:hover {
  background-color: #eef6fc;
}

.chat-room-item.active {
  background-color: #d6ecff;
  border-left: 4px solid var(--primary-blue);
}

.chat-room-info {
  flex: 1;
  min-width: 0;
}

.chat-room-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2px;
}

.chat-room-name {
  font-weight: bold;
  color: var(--text-dark);
  font-size: 0.96rem;
}

.chat-room-time {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.chat-room-preview {
  font-size: 0.85rem;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-main {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
}

.chat-empty-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  padding: 30px;
  text-align: center;
}

.chat-active-box {
  display: flex;
  flex-direction: column;
  height: 500px;
}

.chat-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 18px;
  border-bottom: 1px solid var(--border-color);
  background-color: #ffffff;
}

.chat-partner-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.chat-pet-tag {
  font-size: 0.8rem;
  color: var(--primary-blue);
}

.chat-messages {
  flex: 1;
  padding: 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: #f4f9fd;
}

.msg-row {
  display: flex;
  flex-direction: column;
  max-width: 75%;
}

.msg-row.mine {
  align-self: flex-end;
  align-items: flex-end;
}

.msg-row.theirs {
  align-self: flex-start;
  align-items: flex-start;
}

.msg-bubble {
  padding: 10px 14px;
  border-radius: 16px;
  font-size: 0.95rem;
  line-height: 1.45;
  word-break: break-word;
}

.msg-row.mine .msg-bubble {
  background-color: var(--primary-blue);
  color: #ffffff;
  border-bottom-right-radius: 4px;
}

.msg-row.theirs .msg-bubble {
  background-color: #ffffff;
  color: var(--text-dark);
  border: 1px solid var(--border-color);
  border-bottom-left-radius: 4px;
}

.msg-time {
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-top: 3px;
}

.chat-input-area {
  display: flex;
  gap: 10px;
  padding: 12px 16px;
  border-top: 1px solid var(--border-color);
  background-color: #ffffff;
}

.chat-input-area input {
  flex: 1;
  padding: 10px 14px;
  border: 1.5px solid var(--border-color);
  border-radius: 20px;
  font-size: 0.95rem;
  outline: none;
}

.chat-input-area input:focus {
  border-color: var(--primary-blue);
}

/* 個人中心頁面（純白色框底） */
.profile-header-card {
  background-color: #ffffff !important;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.profile-user-info { display: flex; align-items: center; gap: 16px; }

.avatar-large {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background-color: var(--primary-blue);
  color: #ffffff;
  font-size: 1.7rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.avatar-large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.profile-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.tab-btn {
  background-color: #ffffff;
  color: var(--text-muted);
  border: 1px solid var(--border-color);
}

.tab-btn.active {
  background-color: var(--primary-blue);
  color: #ffffff;
  border-color: var(--primary-blue);
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  background-color: #ffffff !important;
  border-radius: 12px;
  color: var(--text-muted);
}

/* 彈窗與多選標籤 */
.modal {
  display: none;
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  justify-content: center;
  align-items: center;
  z-index: 200;
  padding: 16px;
}

.modal.show { display: flex; }

.modal-content {
  background-color: #ffffff !important;
  padding: 26px;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  position: relative;
  border-top: 6px solid var(--primary-blue);
  max-height: 90vh;
  overflow-y: auto;
}

.modal-large { max-width: 520px; }
.modal-sub { color: var(--text-muted); font-size: 0.9rem; margin-bottom: 16px; }

.close-btn {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 1.5rem;
  cursor: pointer;
  color: var(--text-muted);
}

.pref-group { margin-bottom: 18px; }
.group-title { display: block; font-weight: bold; color: var(--dark-blue); margin-bottom: 8px; }

.checkbox-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.check-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: #f4f9fd;
  border: 1.5px solid var(--border-color);
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.9rem;
}

.check-chip input[type="checkbox"] {
  width: auto;
  margin: 0;
}

/* =========================================
   手機版響應式版面優化 (單行標題 + 收合選單)
   ========================================= */
@media (max-width: 720px) {
  .navbar {
    flex-direction: column;
    align-items: stretch;
    padding: 10px 16px;
  }

  .nav-top-bar {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .nav-brand {
    font-size: 1.15rem;
    white-space: nowrap;
  }

  .hamburger-btn {
    display: block !important;
    cursor: pointer;
    z-index: 105;
  }

  .nav-collapse {
    display: none;
    flex-direction: column;
    align-items: stretch;
    margin-left: 0;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.25);
    gap: 12px;
  }

  .nav-collapse.open {
    display: flex !important;
  }

  .main-menu {
    flex-direction: column;
    gap: 6px;
  }

  .menu-item {
    display: block;
    padding: 10px 12px;
    background-color: rgba(255, 255, 255, 0.1);
  }

  .nav-actions {
    display: flex;
    justify-content: space-between;
    padding-top: 4px;
  }

  .nav-actions button,
  .nav-actions .lang-select {
    flex: 1;
  }

  .container {
    padding: 18px 14px;
  }

  .hero-text h1 {
    font-size: 1.4rem;
  }

  .img-box {
    width: 210px;
    height: 210px;
  }

  .category-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 14px;
  }

  .cat-card img {
    width: 115px;
    height: 115px;
    margin-bottom: 10px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .profile-header-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  /* 手機版聊天室自動切換清單與對話區 */
  .chat-layout {
    grid-template-columns: 1fr;
    min-height: 440px;
  }

  .chat-layout.in-conversation .chat-sidebar {
    display: none;
  }

  .chat-layout:not(.in-conversation) .chat-main {
    display: none;
  }

  .mobile-only-btn {
    display: inline-block;
    padding: 4px 10px;
    font-size: 0.85rem;
  }
}
