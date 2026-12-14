// 1. 四國語言包 (繁體中文、English、日本語、한국어)
const i18n = {
  zh: {
    appName: "🐾 毛小孩分享平台",
    menuHome: "首頁",
    menuCommunity: "寵物朋友圈",
    menuAdoption: "寵物尋家",
    login: "登入",
    logout: "登出帳號",
    welcomeTitle: "歡迎來到毛孩的溫暖天地",
    welcomeSub: "交流養寵日常經驗，或為流浪毛孩尋找幸福的家",
    communityTitle: "寵物朋友圈",
    communityDesc: "分享養寵經驗、照護問題與可愛日常",
    adoptionTitle: "寵物尋家（流浪動物領養）",
    adoptionDesc: "流浪動物領養資訊與愛心送養發布",
    selectCategory: "選擇寵物討論區",
    priorityHint: "⭐ 已將您飼養的寵物置頂顯示",
    myPetBadge: "⭐ 我的毛孩",
    backCategories: "← 返回分類",
    petNone: "無",
    cat: "小貓", dog: "小狗", hamster: "倉鼠", parrot: "鸚鵡", fish: "魚", others: "其他",
    topicFood: "飼料推薦", topicShare: "寵物分享", topicPetScience: "寵物科普", topicHealth: "健康照護", topicTrain: "行為訓練",
    createPostTitle: "分享經驗或發問",
    postTitlePlaceholder: "輸入標題（例如：幼貓換食要注意什麼？）",
    postContentPlaceholder: "寫下你的養寵心得或遇到的問題...",
    uploadPhotoBtn: "📷 上傳毛孩照片（選填）",
    publishBtn: "發布貼文",
    createAdoptTitle: "發布待領養毛孩資訊",
    adoptNamePlaceholder: "毛孩小名 / 品種（如：橘貓-小橘）",
    adoptLocationPlaceholder: "所在縣市（如：台北市文山區）",
    adoptContactPlaceholder: "聯絡方式（Line ID 或電話）",
    adoptDescPlaceholder: "描述毛孩的年齡、個性、健康狀況與領養條件...",
    uploadAdoptPhotoBtn: "📷 上傳待領養毛孩照片（選填）",
    publishAdoptBtn: "發布領養文",
    loginModalTitle: "會員登入 / 註冊",
    loginModalSub: "輸入暱稱與密碼即可快速登入體驗",
    usernamePlaceholder: "請輸入您的暱稱",
    passwordPlaceholder: "請輸入密碼",
    confirmLogin: "確認登入",
    prefTitle: "🎯 個人化寵物偏好設定",
    prefSub: "告訴我們您的喜好，為您量身打造專屬寵物圈！",
    prefTopicsLabel: "1. 想看的內容主題（可複選）：",
    prefPetsLabel: "2. 自己有養的寵物（將自動在朋友圈置頂）：",
    savePrefBtn: "儲存設定並開始探索",
    tabSettings: "⚙️ 偏好與密碼設定",
    tabLiked: "❤️ 點讚過的貼文",
    tabCommented: "💬 留言過的貼文",
    tabBookmarked: "🔖 收藏過的貼文",
    tabHistory: "🕒 瀏覽紀錄",
    commentPlaceholder: "寫下你的回覆...",
    replyBtn: "回覆",
    recBadge: "✨ 符合你的興趣",
    alertLoginFirst: "請先登入會員才能進行此操作喔！",
    alertFillAll: "請完整填寫內容再送出！",
    alertSaved: "設定已成功儲存！",
    alertPwdChanged: "密碼已更新成功！",
    forumSuffix: " 討論區",
    emptyRecords: "目前還沒有任何紀錄喔！"
  },
  en: {
    appName: "🐾 Furkids Sharing Platform",
    menuHome: "Home",
    menuCommunity: "Community",
    menuAdoption: "Adoption",
    login: "Login",
    logout: "Logout",
    welcomeTitle: "Welcome to a Cozy World for Pets",
    welcomeSub: "Share pet care tips or find a loving home for stray animals",
    communityTitle: "Pet Community",
    communityDesc: "Share pet care experiences, questions & daily moments",
    adoptionTitle: "Pet Adoption",
    adoptionDesc: "Adopt stray animals or post adoption listings",
    selectCategory: "Choose a Pet Category",
    priorityHint: "⭐ Your pets are pinned to the top",
    myPetBadge: "⭐ My Pet",
    backCategories: "← Back to Categories",
    petNone: "None",
    cat: "Cats", dog: "Dogs", hamster: "Hamsters", parrot: "Parrots", fish: "Fish", others: "Others",
    topicFood: "Food Tips", topicShare: "Pet Sharing", topicPetScience: "Pet Science", topicHealth: "Health Care", topicTrain: "Training",
    createPostTitle: "Share Experience or Ask a Question",
    postTitlePlaceholder: "Post title (e.g., Tips for switching kitten food?)",
    postContentPlaceholder: "Write your experience or question here...",
    uploadPhotoBtn: "📷 Upload Pet Photo (Optional)",
    publishBtn: "Publish Post",
    createAdoptTitle: "Post a Pet for Adoption",
    adoptNamePlaceholder: "Pet Name / Breed (e.g., Ginger Tabby - Leo)",
    adoptLocationPlaceholder: "City / District (e.g., Taipei City)",
    adoptContactPlaceholder: "Contact Info (Line ID / Phone / Email)",
    adoptDescPlaceholder: "Describe age, personality, health & adoption requirements...",
    uploadAdoptPhotoBtn: "📷 Upload Adoption Photo (Optional)",
    publishAdoptBtn: "Publish Adoption",
    loginModalTitle: "Member Login / Register",
    loginModalSub: "Enter a nickname and password to get started",
    usernamePlaceholder: "Enter your nickname",
    passwordPlaceholder: "Enter your password",
    confirmLogin: "Log In",
    prefTitle: "🎯 Personalize Your Pet Feed",
    prefSub: "Select your interests and pets to customize your community!",
    prefTopicsLabel: "1. Topics you want to see:",
    prefPetsLabel: "2. Pets you own (pinned to top in Community):",
    savePrefBtn: "Save & Explore",
    tabSettings: "⚙️ Settings & Password",
    tabLiked: "❤️ Liked Posts",
    tabCommented: "💬 Commented Posts",
    tabBookmarked: "🔖 Bookmarked Posts",
    tabHistory: "🕒 View History",
    commentPlaceholder: "Write a reply...",
    replyBtn: "Reply",
    recBadge: "✨ Recommended for You",
    alertLoginFirst: "Please log in first to perform this action!",
    alertFillAll: "Please fill in all required fields!",
    alertSaved: "Settings saved successfully!",
    alertPwdChanged: "Password updated successfully!",
    forumSuffix: " Forum",
    emptyRecords: "No records found yet!"
  },
  ja: {
    appName: "🐾 ペット共有プラットフォーム",
    menuHome: "ホーム",
    menuCommunity: "ペット広場",
    menuAdoption: "里親募集",
    login: "ログイン",
    logout: "ログアウト",
    welcomeTitle: "ペットたちの温かい世界へようこそ",
    welcomeSub: "飼育の経験を共有したり、保護犬・保護猫の新しい家族を探そう",
    communityTitle: "ペット広場",
    communityDesc: "飼育のコツ、お悩み相談、可愛い日常をシェア",
    adoptionTitle: "里親募集（保護動物）",
    adoptionDesc: "保護動物の里親情報と募集投稿",
    selectCategory: "ペットカテゴリーを選択",
    priorityHint: "⭐ 飼っているペットを上位に表示中",
    myPetBadge: "⭐ うちの子",
    backCategories: "← カテゴリーに戻る",
    petNone: "なし",
    cat: "猫", dog: "犬", hamster: "ハムスター", parrot: "インコ", fish: "魚", others: "その他",
    topicFood: "フード紹介", topicShare: "日常シェア", topicPetScience: "豆知識", topicHealth: "健康ケア", topicTrain: "しつけ",
    createPostTitle: "経験をシェア・質問する",
    postTitlePlaceholder: "タイトルを入力（例：子猫のフード切り替えの注意点は？）",
    postContentPlaceholder: "飼育の感想や相談したいことを書いてください...",
    uploadPhotoBtn: "📷 ペット写真をアップロード（任意）",
    publishBtn: "投稿する",
    createAdoptTitle: "里親募集情報を投稿する",
    adoptNamePlaceholder: "名前 / 種類（例：茶トラ猫・レオ）",
    adoptLocationPlaceholder: "地域（例：東京都渋谷区）",
    adoptContactPlaceholder: "連絡先（LINE ID やメールアドレス）",
    adoptDescPlaceholder: "年齢、性格、健康状態、譲渡条件などを入力...",
    uploadAdoptPhotoBtn: "📷 里親募集の写真をアップロード（任意）",
    publishAdoptBtn: "募集を投稿",
    loginModalTitle: "ログイン / 新規登録",
    loginModalSub: "ニックネームとパスワードを入力して始めましょう",
    usernamePlaceholder: "ニックネームを入力",
    passwordPlaceholder: "パスワードを入力",
    confirmLogin: "ログイン",
    prefTitle: "🎯 パーソナル設定",
    prefSub: "興味のあるテーマや飼っているペットを教えてください！",
    prefTopicsLabel: "1. 見たいテーマ（複数選択可）：",
    prefPetsLabel: "2. 飼っているペット（広場で上位に表示）：",
    savePrefBtn: "保存して始める",
    tabSettings: "⚙️ 設定・パスワード変更",
    tabLiked: "❤️ いいねした投稿",
    tabCommented: "💬 コメントした投稿",
    tabBookmarked: "🔖 保存した投稿",
    tabHistory: "🕒 閲覧履歴",
    commentPlaceholder: "返信を入力...",
    replyBtn: "返信",
    recBadge: "✨ おすすめ",
    alertLoginFirst: "この操作を行うにはログインが必要です！",
    alertFillAll: "すべての項目を入力してください！",
    alertSaved: "設定を保存しました！",
    alertPwdChanged: "パスワードを更新しました！",
    forumSuffix: " 掲示板",
    emptyRecords: "まだ記録がありません！"
  },
  ko: {
    appName: "🐾 반려동물 공유 플랫폼",
    menuHome: "홈",
    menuCommunity: "펫 커뮤니티",
    menuAdoption: "유기동물 입양",
    login: "로그인",
    logout: "로그아웃",
    welcomeTitle: "반려동물의 따뜻한 세상에 오신 것을 환영합니다",
    welcomeSub: "반려동물 양육 경험을 나누거나 유기동물에게 따뜻한 가족을 찾아주세요",
    communityTitle: "펫 커뮤니티",
    communityDesc: "양육 노하우, 건강 질문 및 귀여운 일상 공유",
    adoptionTitle: "유기동물 입양",
    adoptionDesc: "유기동물 입양 정보 및 임시보호/입양 공고",
    selectCategory: "반려동물 카테고리 선택",
    priorityHint: "⭐ 키우는 반려동물이 상단에 고정되었습니다",
    myPetBadge: "⭐ 내 반려동물",
    backCategories: "← 카테고리로 돌아가기",
    petNone: "없음",
    cat: "고양이", dog: "강아지", hamster: "햄스터", parrot: "앵무새", fish: "물고기", others: "기타",
    topicFood: "사료 추천", topicShare: "일상 공유", topicPetScience: "펫 상식", topicHealth: "건강 관리", topicTrain: "행동 훈련",
    createPostTitle: "경험 공유 또는 질문하기",
    postTitlePlaceholder: "제목 입력 (예: 아기 고양이 사료 교체 시 주의할 점은?)",
    postContentPlaceholder: "양육 후기나 궁금한 점을 자유롭게 적어주세요...",
    uploadPhotoBtn: "📷 반려동물 사진 업로드 (선택)",
    publishBtn: "게시글 올리기",
    createAdoptTitle: "입양 공고 등록하기",
    adoptNamePlaceholder: "이름 / 품종 (예: 치즈태비 - 레오)",
    adoptLocationPlaceholder: "지역 (예: 서울시 강남구)",
    adoptContactPlaceholder: "연락처 (카카오톡 ID 또는 전화번호)",
    adoptDescPlaceholder: "나이, 성격, 건강 상태 및 입양 조건을 적어주세요...",
    uploadAdoptPhotoBtn: "📷 입양 동물 사진 업로드 (선택)",
    publishAdoptBtn: "입양 공고 등록",
    loginModalTitle: "로그인 / 회원가입",
    loginModalSub: "닉네임과 비밀번호를 입력해 바로 시작하세요",
    usernamePlaceholder: "닉네임을 입력하세요",
    passwordPlaceholder: "비밀번호를 입력하세요",
    confirmLogin: "로그인 확인",
    prefTitle: "🎯 맞춤형 반려동물 설정",
    prefSub: "관심사와 반려동물을 선택하면 맞춤 피드를 구성해 드립니다!",
    prefTopicsLabel: "1. 보고 싶은 콘텐츠 주제 (중복 선택 가능):",
    prefPetsLabel: "2. 키우고 있는 반려동물 (커뮤니티 상단 고정):",
    savePrefBtn: "저장하고 시작하기",
    tabSettings: "⚙️ 설정 및 비밀번호 변경",
    tabLiked: "❤️ 좋아요한 글",
    tabCommented: "💬 댓글 단 글",
    tabBookmarked: "🔖 북마크한 글",
    tabHistory: "🕒 최근 본 기록",
    commentPlaceholder: "댓글을 입력하세요...",
    replyBtn: "등록",
    recBadge: "✨ 맞춤 추천",
    alertLoginFirst: "먼저 로그인해 주세요!",
    alertFillAll: "모든 내용을 입력해 주세요!",
    alertSaved: "설정이 저장되었습니다!",
    alertPwdChanged: "비밀번호가 변경되었습니다!",
    forumSuffix: " 게시판",
    emptyRecords: "아직 기록이 없습니다!"
  }
};

// 2. 分類基礎資料與預設貼文
const baseCategories = [
  { id: "cat", img: "images/pic3.jpg" },
  { id: "dog", img: "images/pic4.jpg" },
  { id: "hamster", img: "images/pic5.jpg" },
  { id: "parrot", img: "images/pic6.jpg" },
  { id: "fish", img: "images/pic7.jpg" },
  { id: "others", img: "images/pic8.jpg" }
];

const topicList = ["飼料推薦", "寵物分享", "寵物科普", "健康照護", "行為訓練"];

const defaultForumPosts = [
  {
    id: 1,
    category: "cat",
    topic: "寵物科普",
    author: "愛貓小美",
    title: "【寵物科普】為什麼貓咪喜歡把桌上的東西推下去？",
    content: "其實這是貓咪天生的狩獵本能！牠們會用肉墊測試物體會不會動，同時也是吸引鏟屎官注意力的小把戲喔。",
    image: "",
    time: "2026-12-09 14:20",
    likes: ["資深貓奴"],
    bookmarks: [],
    comments: [{ author: "資深貓奴", text: "我家主子每天早上都準時推水杯叫我起床 😂" }]
  },
  {
    id: 2,
    category: "cat",
    topic: "飼料推薦",
    author: "橘貓阿肥媽",
    title: "挑嘴成貓的無穀飼料推薦清單分享",
    content: "試了五六款飼料，整理出幾款適口性高、低碳水且便便不會太臭的無穀主食糧給大家參考！",
    image: "",
    time: "2026-12-09 15:10",
    likes: [],
    bookmarks: [],
    comments: []
  },
  {
    id: 3,
    category: "dog",
    topic: "寵物分享",
    author: "柴犬阿福爸",
    title: "帶阿福去河濱公園奔跑的週末日常",
    content: "天氣放晴立刻帶阿福去草地放電，跑完回家直接睡翻，分享幾張可愛笑容！",
    image: "",
    time: "2026-12-09 16:05",
    likes: [],
    bookmarks: [],
    comments: []
  }
];

const defaultAdoptionPosts = [
  {
    id: 101,
    author: "林小姐",
    petName: "米克斯小黑（約 4 個月大）",
    location: "台北市文山區",
    contact: "Line ID: lin_rescue88",
    desc: "在公園附近救援的親人小黑狗，已完成第一劑疫苗與體內外驅蟲，個性活潑愛撒嬌，希望尋找有耐心、不棄養的家庭。",
    image: "",
    time: "2026-12-09 11:30"
  }
];

// 3. 系統狀態讀取 (localStorage)
let currentLang = localStorage.getItem("pawpal_lang") || "zh";
let currentCategory = "cat";
let currentProfileTab = "settings";

let pendingPostImage = "";
let pendingAdoptImage = "";

let usersDB = JSON.parse(localStorage.getItem("pawpal_users_db")) || {};
let currentUser = localStorage.getItem("pawpal_current_user") || null;

let forumPosts = JSON.parse(localStorage.getItem("pawpal_forum_v2")) || defaultForumPosts;
let adoptionPosts = JSON.parse(localStorage.getItem("pawpal_adoption")) || defaultAdoptionPosts;

window.onload = () => {
  const selectEl = document.getElementById("langSelect");
  if (selectEl) selectEl.value = currentLang;

  updateAuthUI();
  applyLanguage();
  renderCategoryGrid();
  renderAdoptionPosts();
};

function saveAllData() {
  try {
    localStorage.setItem("pawpal_users_db", JSON.stringify(usersDB));
    localStorage.setItem("pawpal_forum_v2", JSON.stringify(forumPosts));
    localStorage.setItem("pawpal_adoption", JSON.stringify(adoptionPosts));
  } catch (e) {
    alert(currentLang === "zh" ? "瀏覽器儲存空間已滿，請嘗試刪除舊貼文或使用較小的圖片！" : "Storage quota exceeded!");
  }
}

// 圖片上傳與自動壓縮處理（確保 localStorage 順暢儲存）
function handleImageUpload(inputEl, previewBoxId, previewImgId, targetType) {
  const file = inputEl.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      const maxWidth = 800;
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);

      const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.78);
      if (targetType === "post") {
        pendingPostImage = compressedDataUrl;
      } else {
        pendingAdoptImage = compressedDataUrl;
      }

      document.getElementById(previewImgId).src = compressedDataUrl;
      document.getElementById(previewBoxId).classList.remove("hidden");
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function clearUploadedImage(inputId, previewBoxId, targetType) {
  const inputEl = document.getElementById(inputId);
  if (inputEl) inputEl.value = "";
  document.getElementById(previewBoxId).classList.add("hidden");
  if (targetType === "post") {
    pendingPostImage = "";
  } else {
    pendingAdoptImage = "";
  }
}

// 4. 導覽列與手機選單開關
function closeMobileMenu() {
  const navCollapse = document.getElementById("navCollapse");
  if (navCollapse) navCollapse.classList.remove("open");
}

function navigateTo(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");

  document.querySelectorAll(".menu-item").forEach(m => m.classList.remove("active"));
  const activeMenu = document.getElementById(`menu-${viewName}`);
  if (activeMenu) activeMenu.classList.add("active");

  if (viewName === "categories") renderCategoryGrid();
  window.scrollTo(0, 0);
}

// 5. 四國語言切換
function changeLanguage(selectedLang) {
  currentLang = i18n[selectedLang] ? selectedLang : "zh";
  localStorage.setItem("pawpal_lang", currentLang);

  const selectEl = document.getElementById("langSelect");
  if (selectEl) selectEl.value = currentLang;

  applyLanguage();
  renderCategoryGrid();

  if (document.getElementById("view-forum").classList.contains("active")) {
    openForum(currentCategory);
  }
  if (document.getElementById("view-profile").classList.contains("active")) {
    updateProfileSummary();
    switchProfileTab(currentProfileTab);
  }
}

function applyLanguage() {
  const dict = i18n[currentLang] || i18n.zh;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerText = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.placeholder = dict[key];
  });
}

// 6. 會員登入與偏好設定彈窗
function openLoginModal() {
  document.getElementById("loginModal").classList.add("show");
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.remove("show");
}

function handleLogin() {
  const username = document.getElementById("usernameInput").value.trim();
  const password = document.getElementById("passwordInput").value.trim();
  if (!username || !password) {
    alert(i18n[currentLang].alertFillAll);
    return;
  }

  if (!usersDB[username]) {
    usersDB[username] = {
      password: password,
      topics: [],
      pets: [],
      history: []
    };
  } else if (usersDB[username].password !== password) {
    alert(currentLang === "zh" ? "密碼錯誤，請重新輸入！" : "Incorrect password!");
    return;
  }

  currentUser = username;
  localStorage.setItem("pawpal_current_user", currentUser);
  saveAllData();

  document.getElementById("usernameInput").value = "";
  document.getElementById("passwordInput").value = "";
  closeLoginModal();
  updateAuthUI();
  openPreferenceModal();
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem("pawpal_current_user");
  updateAuthUI();
  renderCategoryGrid();
  navigateTo("home");
}

function updateAuthUI() {
  const loginBtn = document.getElementById("loginNavBtn");
  const avatarNav = document.getElementById("userAvatarNav");

  if (currentUser) {
    loginBtn.classList.add("hidden");
    avatarNav.classList.remove("hidden");
    document.getElementById("navUsernameText").innerText = currentUser;
    document.getElementById("navAvatarText").innerText = currentUser.charAt(0).toUpperCase();
  } else {
    loginBtn.classList.remove("hidden");
    avatarNav.classList.add("hidden");
  }
}

function handlePetCheckboxChange(groupId, changedCheckbox) {
  const checkboxes = document.querySelectorAll(`#${groupId} input[type="checkbox"]`);
  if (changedCheckbox.value === "none" && changedCheckbox.checked) {
    checkboxes.forEach(cb => {
      if (cb.value !== "none") cb.checked = false;
    });
  } else if (changedCheckbox.value !== "none" && changedCheckbox.checked) {
    checkboxes.forEach(cb => {
      if (cb.value === "none") cb.checked = false;
    });
  }
}

function openPreferenceModal() {
  const userObj = usersDB[currentUser];
  document.querySelectorAll("#modalTopicsGroup input").forEach(cb => {
    cb.checked = userObj.topics.includes(cb.value);
  });
  document.querySelectorAll("#modalPetsGroup input").forEach(cb => {
    cb.checked = userObj.pets.includes(cb.value);
  });
  document.getElementById("preferenceModal").classList.add("show");
}

function saveModalPreferences() {
  const userObj = usersDB[currentUser];
  userObj.topics = Array.from(document.querySelectorAll("#modalTopicsGroup input:checked")).map(cb => cb.value);
  userObj.pets = Array.from(document.querySelectorAll("#modalPetsGroup input:checked")).map(cb => cb.value);
  saveAllData();
  document.getElementById("preferenceModal").classList.remove("show");
  renderCategoryGrid();
  if (document.getElementById("view-forum").classList.contains("active")) {
    renderForumPosts();
  }
}

// 7. 寵物朋友圈分類頁
function renderCategoryGrid() {
  const grid = document.getElementById("categoryGrid");
  const dict = i18n[currentLang];
  const rawPets = currentUser && usersDB[currentUser] ? usersDB[currentUser].pets : [];
  const ownedPets = rawPets.filter(p => p !== "none");

  const hintEl = document.getElementById("priorityHint");
  if (ownedPets.length > 0) {
    hintEl.classList.remove("hidden");
  } else {
    hintEl.classList.add("hidden");
  }

  const sortedCategories = [...baseCategories].sort((a, b) => {
    const aOwned = ownedPets.includes(a.id) ? 1 : 0;
    const bOwned = ownedPets.includes(b.id) ? 1 : 0;
    return bOwned - aOwned;
  });

  grid.innerHTML = sortedCategories.map(cat => {
    const isOwned = ownedPets.includes(cat.id);
    return `
      <div class="cat-card ${isOwned ? "pinned" : ""}" onclick="openForum('${cat.id}')">
        ${isOwned ? `<span class="pin-tag">${dict.myPetBadge}</span>` : ""}
        <img src="${cat.img}" alt="${dict[cat.id]}" />
        <h3>${dict[cat.id]}</h3>
      </div>
    `;
  }).join("");
}

// 8. 討論區與社交互動
function openForum(category) {
  currentCategory = category;
  const dict = i18n[currentLang];
  document.getElementById("forum-title").innerText = dict[category] + dict.forumSuffix;
  renderForumPosts();
  navigateTo("forum");
}

function recordViewHistory(postId) {
  if (!currentUser || !usersDB[currentUser]) return;
  let history = usersDB[currentUser].history || [];
  history = history.filter(id => id !== postId);
  history.unshift(postId);
  usersDB[currentUser].history = history;
  saveAllData();
}

function renderForumPosts() {
  const listEl = document.getElementById("forumPostList");
  const userTopics = currentUser && usersDB[currentUser] ? usersDB[currentUser].topics : [];

  const filtered = forumPosts
    .filter(p => p.category === currentCategory)
    .sort((a, b) => {
      const aMatch = userTopics.includes(a.topic) ? 1 : 0;
      const bMatch = userTopics.includes(b.topic) ? 1 : 0;
      return bMatch - aMatch;
    });

  listEl.innerHTML = filtered.map(post => buildPostCardHTML(post, userTopics)).join("");
}

function buildPostCardHTML(post, userTopics = []) {
  const dict = i18n[currentLang];
  const isRecommended = userTopics.includes(post.topic);
  const isLiked = currentUser && post.likes.includes(currentUser);
  const isBookmarked = currentUser && post.bookmarks.includes(currentUser);

  return `
    <div class="feed-card ${isRecommended ? "recommended" : ""}" onclick="recordViewHistory(${post.id})">
      <div class="feed-meta">
        <div>
          <span class="topic-badge"># ${escapeHTML(post.topic)}</span>
          ${isRecommended ? `<span class="rec-badge">${dict.recBadge}</span>` : ""}
          <span style="margin-left:6px;">👤 ${escapeHTML(post.author)}</span>
        </div>
        <span>${post.time}</span>
      </div>
      <h4>${escapeHTML(post.title)}</h4>
      <p>${escapeHTML(post.content)}</p>
      ${post.image ? `<img src="${post.image}" alt="貼文照片" class="post-attached-img" />` : ""}

      <div class="action-bar" onclick="event.stopPropagation()">
        <button class="action-btn ${isLiked ? "active-like" : ""}" onclick="toggleLike(${post.id})">
          ${isLiked ? "❤️" : "🤍"} ${post.likes.length}
        </button>
        <button class="action-btn" onclick="focusComment(${post.id})">
          💬 ${post.comments.length}
        </button>
        <button class="action-btn ${isBookmarked ? "active-bookmark" : ""}" onclick="toggleBookmark(${post.id})">
          ${isBookmarked ? "🔖" : "📑"}
        </button>
      </div>

      <div class="comment-section" onclick="event.stopPropagation()">
        ${post.comments.map(c => `
          <div class="comment-item"><strong>${escapeHTML(c.author)}：</strong>${escapeHTML(c.text)}</div>
        `).join("")}
        <div class="comment-input-row">
          <input type="text" id="comment-input-${post.id}" placeholder="${dict.commentPlaceholder}" />
          <button class="btn-back" onclick="addComment(${post.id})">${dict.replyBtn}</button>
        </div>
      </div>
    </div>
  `;
}

function submitForumPost() {
  const dict = i18n[currentLang];
  if (!currentUser) { alert(dict.alertLoginFirst); openLoginModal(); return; }

  const title = document.getElementById("postTitleInput").value.trim();
  const topic = document.getElementById("postTopicSelect").value;
  const content = document.getElementById("postContentInput").value.trim();
  if (!title || !content) { alert(dict.alertFillAll); return; }

  const newPost = {
    id: Date.now(),
    category: currentCategory,
    topic,
    author: currentUser,
    title,
    content,
    image: pendingPostImage,
    time: new Date().toLocaleString(),
    likes: [],
    bookmarks: [],
    comments: []
  };

  forumPosts.unshift(newPost);
  saveAllData();
  document.getElementById("postTitleInput").value = "";
  document.getElementById("postContentInput").value = "";
  clearUploadedImage("postImageInput", "postImagePreviewBox", "post");
  renderForumPosts();
}

function toggleLike(postId) {
  if (!currentUser) { alert(i18n[currentLang].alertLoginFirst); openLoginModal(); return; }
  recordViewHistory(postId);
  const post = forumPosts.find(p => p.id === postId);
  if (!post) return;

  const idx = post.likes.indexOf(currentUser);
  if (idx === -1) post.likes.push(currentUser);
  else post.likes.splice(idx, 1);

  saveAllData();
  refreshCurrentViewPosts();
}

function toggleBookmark(postId) {
  if (!currentUser) { alert(i18n[currentLang].alertLoginFirst); openLoginModal(); return; }
  recordViewHistory(postId);
  const post = forumPosts.find(p => p.id === postId);
  if (!post) return;

  const idx = post.bookmarks.indexOf(currentUser);
  if (idx === -1) post.bookmarks.push(currentUser);
  else post.bookmarks.splice(idx, 1);

  saveAllData();
  refreshCurrentViewPosts();
}

function focusComment(postId) {
  recordViewHistory(postId);
  const input = document.getElementById(`comment-input-${postId}`);
  if (input) input.focus();
}

function addComment(postId) {
  if (!currentUser) { alert(i18n[currentLang].alertLoginFirst); openLoginModal(); return; }
  recordViewHistory(postId);
  const input = document.getElementById(`comment-input-${postId}`);
  const text = input.value.trim();
  if (!text) return;

  const post = forumPosts.find(p => p.id === postId);
  if (post) {
    post.comments.push({ author: currentUser, text });
    saveAllData();
    refreshCurrentViewPosts();
  }
}

function refreshCurrentViewPosts() {
  if (document.getElementById("view-forum").classList.contains("active")) {
    renderForumPosts();
  } else if (document.getElementById("view-profile").classList.contains("active")) {
    switchProfileTab(currentProfileTab);
  }
}

// 9. 個人中心頁面與 5 大分頁
function openProfile() {
  if (!currentUser) return;
  document.getElementById("profileUsername").innerText = currentUser;
  document.getElementById("profileAvatarLarge").innerText = currentUser.charAt(0).toUpperCase();
  updateProfileSummary();
  navigateTo("profile");
  switchProfileTab("settings");
}

function updateProfileSummary() {
  const userObj = usersDB[currentUser];
  const dict = i18n[currentLang];
  let petText = "";
  if (userObj.pets.includes("none")) {
    petText = dict.petNone;
  } else if (userObj.pets.length > 0) {
    petText = userObj.pets.map(p => dict[p]).join("、");
  } else {
    petText = dict.petNone;
  }

  document.getElementById("profileSummary").innerText = `🐾 ${petText}`;
}

function switchProfileTab(tabName) {
  currentProfileTab = tabName;
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
  document.getElementById(`tab-${tabName}`).classList.add("active");

  const container = document.getElementById("profileTabContent");
  const userObj = usersDB[currentUser];
  const dict = i18n[currentLang];

  if (tabName === "settings") {
    container.innerHTML = `
      <div class="settings-card">
        <h3>🎯 ${dict.prefTopicsLabel}</h3>
        <div class="checkbox-grid" id="profileTopicsGroup" style="margin-bottom:16px;">
          ${topicList.map(t => `
            <label class="check-chip">
              <input type="checkbox" value="${t}" ${userObj.topics.includes(t) ? "checked" : ""} />
              <span>${t}</span>
            </label>
          `).join("")}
        </div>

        <h3>🐾 ${dict.prefPetsLabel}</h3>
        <div class="checkbox-grid" id="profilePetsGroup" style="margin-bottom:16px;">
          <label class="check-chip">
            <input type="checkbox" value="none" ${userObj.pets.includes("none") ? "checked" : ""} onchange="handlePetCheckboxChange('profilePetsGroup', this)" />
            <span>${dict.petNone}</span>
          </label>
          ${baseCategories.map(c => `
            <label class="check-chip">
              <input type="checkbox" value="${c.id}" ${userObj.pets.includes(c.id) ? "checked" : ""} onchange="handlePetCheckboxChange('profilePetsGroup', this)" />
              <span>${dict[c.id]}</span>
            </label>
          `).join("")}
        </div>
        <button class="btn-primary" onclick="saveProfilePreferences()">${dict.savePrefBtn}</button>
      </div>

      <div class="settings-card">
        <h3>🔒 ${dict.tabSettings}</h3>
        <input type="password" id="newPasswordInput" placeholder="${dict.passwordPlaceholder}" />
        <button class="btn-primary" onclick="changeUserPassword()">${dict.savePrefBtn}</button>
      </div>
    `;
    return;
  }

  let targetPosts = [];
  if (tabName === "liked") {
    targetPosts = forumPosts.filter(p => p.likes.includes(currentUser));
  } else if (tabName === "commented") {
    targetPosts = forumPosts.filter(p => p.comments.some(c => c.author === currentUser));
  } else if (tabName === "bookmarked") {
    targetPosts = forumPosts.filter(p => p.bookmarks.includes(currentUser));
  } else if (tabName === "history") {
    const historyIds = userObj.history || [];
    targetPosts = historyIds.map(id => forumPosts.find(p => p.id === id)).filter(Boolean);
  }

  if (targetPosts.length === 0) {
    container.innerHTML = `<div class="empty-state">${dict.emptyRecords}</div>`;
  } else {
    container.innerHTML = `<div class="feed-list">${targetPosts.map(p => buildPostCardHTML(p, userObj.topics)).join("")}</div>`;
  }
}

function saveProfilePreferences() {
  const userObj = usersDB[currentUser];
  userObj.topics = Array.from(document.querySelectorAll("#profileTopicsGroup input:checked")).map(cb => cb.value);
  userObj.pets = Array.from(document.querySelectorAll("#profilePetsGroup input:checked")).map(cb => cb.value);
  saveAllData();
  updateProfileSummary();
  renderCategoryGrid();
  alert(i18n[currentLang].alertSaved);
}

function changeUserPassword() {
  const newPwd = document.getElementById("newPasswordInput").value.trim();
  if (!newPwd) { alert(i18n[currentLang].alertFillAll); return; }
  usersDB[currentUser].password = newPwd;
  saveAllData();
  document.getElementById("newPasswordInput").value = "";
  alert(i18n[currentLang].alertPwdChanged);
}

// 10. 寵物尋家（領養）功能
function renderAdoptionPosts() {
  const listEl = document.getElementById("adoptionPostList");
  listEl.innerHTML = adoptionPosts.map(item => `
    <div class="feed-card">
      <div class="feed-meta">
        <span>👤 ${escapeHTML(item.author)}</span>
        <span>${item.time}</span>
      </div>
      <span class="topic-badge">📍 ${escapeHTML(item.location)}</span>
      <h4>${escapeHTML(item.petName)}</h4>
      <p>${escapeHTML(item.desc)}</p>
      ${item.image ? `<img src="${item.image}" alt="待領養毛孩照片" class="post-attached-img" />` : ""}
      <p style="margin-top:8px; color:#1565c0; font-weight:600;">📞 ${escapeHTML(item.contact)}</p>
    </div>
  `).join("");
}

function submitAdoptionPost() {
  const dict = i18n[currentLang];
  if (!currentUser) { alert(dict.alertLoginFirst); openLoginModal(); return; }

  const petName = document.getElementById("adoptNameInput").value.trim();
  const location = document.getElementById("adoptLocationInput").value.trim();
  const contact = document.getElementById("adoptContactInput").value.trim();
  const desc = document.getElementById("adoptDescInput").value.trim();
  if (!petName || !location || !contact || !desc) { alert(dict.alertFillAll); return; }

  adoptionPosts.unshift({
    id: Date.now(),
    author: currentUser,
    petName,
    location,
    contact,
    desc,
    image: pendingAdoptImage,
    time: new Date().toLocaleString()
  });

  saveAllData();
  document.getElementById("adoptNameInput").value = "";
  document.getElementById("adoptLocationInput").value = "";
  document.getElementById("adoptContactInput").value = "";
  document.getElementById("adoptDescInput").value = "";
  clearUploadedImage("adoptImageInput", "adoptImagePreviewBox", "adopt");
  renderAdoptionPosts();
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}
