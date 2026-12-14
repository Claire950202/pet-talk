// 1. 四國語言包 (繁體中文、English、日本語、한국어)
const i18n = {
  zh: {
    appName: "🐾 毛小孩分享平台",
    menuHome: "首頁",
    menuCommunity: "寵物朋友圈",
    menuAdoption: "寵物尋家",
    menuChat: "聊天室",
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
    adoptDescPlaceholder: "描述毛孩的年齡、個性、健康狀況與領養條件...",
    uploadAdoptPhotoBtn: "📷 上傳待領養毛孩照片（選填）",
    publishAdoptBtn: "發布領養文",
    dmAuthorBtn: "💬 私訊送養人",
    selfPostTag: "📌 我發布的領養資訊",
    chatPageTitle: "💬 我的私訊聊天室",
    chatListHeader: "私訊列表",
    chatSelectHint: "👈 請從左側選擇聊天室，或至「寵物尋家」私訊送養人開始對話",
    chatBackList: "← 列表",
    chatInputPlaceholder: "輸入私訊內容...",
    chatSendBtn: "傳送",
    chatNoRooms: "目前還沒有任何私訊對話喔！",
    chatAskPrefix: "您好！我想詢問領養「",
    chatAskSuffix: "」的相關資訊：",
    chatInquiryLabel: "詢問毛孩：",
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
    tabSettings: "🎯 偏好設定",
    tabAccount: "👤 使用者設定",
    tabLiked: "❤️ 點讚過的貼文",
    tabCommented: "💬 留言過的貼文",
    tabBookmarked: "🔖 收藏過的貼文",
    tabHistory: "🕒 瀏覽紀錄",
    accountTitle: "👤 使用者資料與密碼設定",
    changeAvatarBtn: "📷 更換大頭貼照片",
    removeAvatarBtn: "移除頭像",
    editUsernameLabel: "使用者姓名（暱稱）：",
    editPasswordLabel: "變更密碼（若不修改請留空）：",
    newPasswordPlaceholder: "輸入新密碼（選填）",
    saveAccountBtn: "儲存使用者設定",
    alertNameTaken: "這個使用者名稱已經被使用了，請換一個名稱！",
    alertAccountSaved: "使用者資料已成功更新！",
    commentPlaceholder: "寫下你的回覆...",
    replyBtn: "回覆",
    recBadge: "✨ 符合你的興趣",
    alertLoginFirst: "請先登入會員才能進行此操作喔！",
    alertFillAll: "請完整填寫內容再送出！",
    alertSaved: "設定已成功儲存！",
    forumSuffix: " 討論區",
    emptyRecords: "目前還沒有任何紀錄喔！"
  },
  en: {
    appName: "🐾 Furkids Sharing Platform",
    menuHome: "Home",
    menuCommunity: "Community",
    menuAdoption: "Adoption",
    menuChat: "Chat",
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
    adoptDescPlaceholder: "Describe age, personality, health & adoption requirements...",
    uploadAdoptPhotoBtn: "📷 Upload Adoption Photo (Optional)",
    publishAdoptBtn: "Publish Adoption",
    dmAuthorBtn: "💬 Message Poster",
    selfPostTag: "📌 My Adoption Listing",
    chatPageTitle: "💬 My Private Messages",
    chatListHeader: "Conversations",
    chatSelectHint: "👈 Select a chat on the left or message a poster in Pet Adoption",
    chatBackList: "← List",
    chatInputPlaceholder: "Type a message...",
    chatSendBtn: "Send",
    chatNoRooms: "No private messages yet!",
    chatAskPrefix: "Hi! I'd like to ask about adopting \"",
    chatAskSuffix: "\": ",
    chatInquiryLabel: "Regarding: ",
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
    tabSettings: "🎯 Preferences",
    tabAccount: "👤 User Settings",
    tabLiked: "❤️ Liked Posts",
    tabCommented: "💬 Commented Posts",
    tabBookmarked: "🔖 Bookmarked Posts",
    tabHistory: "🕒 View History",
    accountTitle: "👤 User Profile & Password",
    changeAvatarBtn: "📷 Change Profile Photo",
    removeAvatarBtn: "Remove Photo",
    editUsernameLabel: "Username:",
    editPasswordLabel: "New Password (leave blank to keep current):",
    newPasswordPlaceholder: "Enter new password (optional)",
    saveAccountBtn: "Save User Settings",
    alertNameTaken: "This username is already taken. Please choose another!",
    alertAccountSaved: "User settings updated successfully!",
    commentPlaceholder: "Write a reply...",
    replyBtn: "Reply",
    recBadge: "✨ Recommended for You",
    alertLoginFirst: "Please log in first to perform this action!",
    alertFillAll: "Please fill in all required fields!",
    alertSaved: "Settings saved successfully!",
    forumSuffix: " Forum",
    emptyRecords: "No records found yet!"
  },
  ja: {
    appName: "🐾 ペット共有プラットフォーム",
    menuHome: "ホーム",
    menuCommunity: "ペット広場",
    menuAdoption: "里親募集",
    menuChat: "チャット",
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
    adoptDescPlaceholder: "年齢、性格、健康状態、譲渡条件などを入力...",
    uploadAdoptPhotoBtn: "📷 里親募集の写真をアップロード（任意）",
    publishAdoptBtn: "募集を投稿",
    dmAuthorBtn: "💬 投稿者にDMを送る",
    selfPostTag: "📌 自分の里親募集",
    chatPageTitle: "💬 DMチャットルーム",
    chatListHeader: "メッセージ一覧",
    chatSelectHint: "👈 左のリストから選ぶか、里親募集からDMを送ってみましょう",
    chatBackList: "← 一覧",
    chatInputPlaceholder: "メッセージを入力...",
    chatSendBtn: "送信",
    chatNoRooms: "まだメッセージがありません！",
    chatAskPrefix: "こんにちは！「",
    chatAskSuffix: "」の里親募集について質問があります：",
    chatInquiryLabel: "対象ペット：",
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
    tabSettings: "🎯 興味設定",
    tabAccount: "👤 ユーザー設定",
    tabLiked: "❤️ いいねした投稿",
    tabCommented: "💬 コメントした投稿",
    tabBookmarked: "🔖 保存した投稿",
    tabHistory: "🕒 閲覧履歴",
    accountTitle: "👤 プロフィール・パスワード設定",
    changeAvatarBtn: "📷 アイコン画像を変更",
    removeAvatarBtn: "画像を削除",
    editUsernameLabel: "ユーザー名：",
    editPasswordLabel: "新しいパスワード（変更しない場合は空欄）：",
    newPasswordPlaceholder: "新しいパスワード（任意）",
    saveAccountBtn: "ユーザー設定を保存",
    alertNameTaken: "このユーザー名は既に使用されています！",
    alertAccountSaved: "ユーザー設定を更新しました！",
    commentPlaceholder: "返信を入力...",
    replyBtn: "返信",
    recBadge: "✨ おすすめ",
    alertLoginFirst: "この操作を行うにはログインが必要です！",
    alertFillAll: "すべての項目を入力してください！",
    alertSaved: "設定を保存しました！",
    forumSuffix: " 掲示板",
    emptyRecords: "まだ記録がありません！"
  },
  ko: {
    appName: "🐾 반려동물 공유 플랫폼",
    menuHome: "홈",
    menuCommunity: "펫 커뮤니티",
    menuAdoption: "유기동물 입양",
    menuChat: "채팅방",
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
    adoptDescPlaceholder: "나이, 성격, 건강 상태 및 입양 조건을 적어주세요...",
    uploadAdoptPhotoBtn: "📷 입양 동물 사진 업로드 (선택)",
    publishAdoptBtn: "입양 공고 등록",
    dmAuthorBtn: "💬 작성자에게 1:1 채팅",
    selfPostTag: "📌 내가 올린 입양 공고",
    chatPageTitle: "💬 내 1:1 채팅방",
    chatListHeader: "채팅 목록",
    chatSelectHint: "👈 왼쪽에서 채팅방을 선택하거나 입양 공고에서 1:1 채팅을 시작하세요",
    chatBackList: "← 목록",
    chatInputPlaceholder: "메시지를 입력하세요...",
    chatSendBtn: "전송",
    chatNoRooms: "아직 대화 내역이 없습니다!",
    chatAskPrefix: "안녕하세요! \"",
    chatAskSuffix: "\" 입양 공고 보고 문의드립니다: ",
    chatInquiryLabel: "문의 동물: ",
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
    tabSettings: "🎯 취향 설정",
    tabAccount: "👤 사용자 설정",
    tabLiked: "❤️ 좋아요한 글",
    tabCommented: "💬 댓글 단 글",
    tabBookmarked: "🔖 북마크한 글",
    tabHistory: "🕒 최근 본 기록",
    accountTitle: "👤 프로필 및 비밀번호 설정",
    changeAvatarBtn: "📷 프로필 사진 변경",
    removeAvatarBtn: "사진 삭제",
    editUsernameLabel: "사용자 이름:",
    editPasswordLabel: "새 비밀번호 (변경하지 않으려면 비워두세요):",
    newPasswordPlaceholder: "새 비밀번호 입력 (선택)",
    saveAccountBtn: "사용자 설정 저장",
    alertNameTaken: "이미 사용 중인 이름입니다. 다른 이름을 입력해 주세요!",
    alertAccountSaved: "사용자 정보가 성공적으로 변경되었습니다!",
    commentPlaceholder: "댓글을 입력하세요...",
    replyBtn: "등록",
    recBadge: "✨ 맞춤 추천",
    alertLoginFirst: "먼저 로그인해 주세요!",
    alertFillAll: "모든 내용을 입력해 주세요!",
    alertSaved: "설정이 저장되었습니다!",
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
    desc: "在公園附近救援的親人小黑狗，已完成第一劑疫苗與體內外驅蟲，個性活潑愛撒嬌，希望尋找有耐心、不棄養的家庭。",
    image: "",
    time: "2026-12-09 11:30"
  }
];

// 3. 系統狀態讀取 (localStorage)
let currentLang = localStorage.getItem("pawpal_lang") || "zh";
let currentCategory = "cat";
let currentProfileTab = "settings";
let activeChatRoomId = null;

let pendingPostImage = "";
let pendingAdoptImage = "";
let pendingUserAvatar = "";

let usersDB = JSON.parse(localStorage.getItem("pawpal_users_db")) || {};
let currentUser = localStorage.getItem("pawpal_current_user") || null;

// 防呆：確保舊版帳號資料結構完整，避免報錯卡死
if (currentUser) {
  if (!usersDB[currentUser]) {
    usersDB[currentUser] = { password: "", avatar: "", topics: [], pets: [], history: [] };
  } else {
    usersDB[currentUser].avatar = usersDB[currentUser].avatar || "";
    usersDB[currentUser].topics = Array.isArray(usersDB[currentUser].topics) ? usersDB[currentUser].topics : [];
    usersDB[currentUser].pets = Array.isArray(usersDB[currentUser].pets) ? usersDB[currentUser].pets : [];
    usersDB[currentUser].history = Array.isArray(usersDB[currentUser].history) ? usersDB[currentUser].history : [];
  }
}

let forumPosts = JSON.parse(localStorage.getItem("pawpal_forum_v2")) || defaultForumPosts;
let adoptionPosts = JSON.parse(localStorage.getItem("pawpal_adoption")) || defaultAdoptionPosts;
let chatRooms = JSON.parse(localStorage.getItem("pawpal_chat_rooms")) || [];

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
    localStorage.setItem("pawpal_chat_rooms", JSON.stringify(chatRooms));
  } catch (e) {
    alert(currentLang === "zh" ? "瀏覽器儲存空間已滿，請嘗試刪除舊貼文或使用較小的圖片！" : "Storage quota exceeded!");
  }
}

// 渲染頭像（若有上傳大頭貼則顯示圖片，否則顯示首字母）
function renderAvatarContent(containerEl, username, avatarUrl) {
  if (!containerEl) return;
  if (avatarUrl) {
    containerEl.innerHTML = `<img src="${avatarUrl}" alt="${escapeHTML(username)}" />`;
  } else {
    containerEl.innerText = String(username || "U").charAt(0).toUpperCase();
  }
}

// 圖片上傳與自動壓縮處理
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
  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.classList.add("active");

  document.querySelectorAll(".menu-item").forEach(m => m.classList.remove("active"));
  const activeMenu = document.getElementById(`menu-${viewName}`);
  if (activeMenu) activeMenu.classList.add("active");

  if (viewName === "categories") renderCategoryGrid();
  if (viewName === "adoption") renderAdoptionPosts();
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
  renderAdoptionPosts();

  if (document.getElementById("view-forum").classList.contains("active")) {
    openForum(currentCategory);
  }
  if (document.getElementById("view-chat").classList.contains("active")) {
    renderChatSidebar();
    if (activeChatRoomId) renderActiveChatMessages();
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
      avatar: "",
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
  renderAdoptionPosts();
  openPreferenceModal();
}

function handleLogout() {
  currentUser = null;
  activeChatRoomId = null;
  localStorage.removeItem("pawpal_current_user");
  updateAuthUI();
  renderCategoryGrid();
  renderAdoptionPosts();
  navigateTo("home");
}

function updateAuthUI() {
  const loginBtn = document.getElementById("loginNavBtn");
  const avatarNav = document.getElementById("userAvatarNav");

  if (currentUser && usersDB[currentUser]) {
    loginBtn.classList.add("hidden");
    avatarNav.classList.remove("hidden");
    document.getElementById("navUsernameText").innerText = currentUser;
    renderAvatarContent(
      document.getElementById("navAvatarContainer") || document.getElementById("navAvatarText"),
      currentUser,
      usersDB[currentUser].avatar
    );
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

// 9. 個人中心頁面與 6 大分頁
function openProfile() {
  if (!currentUser || !usersDB[currentUser]) return;
  refreshProfileHeader();
  navigateTo("profile");
  switchProfileTab("settings");
}

function refreshProfileHeader() {
  if (!currentUser || !usersDB[currentUser]) return;
  document.getElementById("profileUsername").innerText = currentUser;
  renderAvatarContent(
    document.getElementById("profileAvatarContainer") || document.getElementById("profileAvatarLarge"),
    currentUser,
    usersDB[currentUser].avatar
  );
  updateProfileSummary();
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
  const activeTabBtn = document.getElementById(`tab-${tabName}`);
  if (activeTabBtn) activeTabBtn.classList.add("active");

  const container = document.getElementById("profileTabContent");
  const userObj = usersDB[currentUser];
  const dict = i18n[currentLang];

  if (tabName === "settings") {
    container.innerHTML = `
      <div class="settings-card">
        <h3>🎯 ${dict.prefTopicsLabel}</h3>
        <div class="checkbox-grid" id="profileTopicsGroup" style="margin-bottom:18px;">
          ${topicList.map(t => `
            <label class="check-chip">
              <input type="checkbox" value="${t}" ${userObj.topics.includes(t) ? "checked" : ""} />
              <span>${t}</span>
            </label>
          `).join("")}
        </div>

        <h3>🐾 ${dict.prefPetsLabel}</h3>
        <div class="checkbox-grid" id="profilePetsGroup" style="margin-bottom:18px;">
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
    `;
    return;
  }

  if (tabName === "account") {
    pendingUserAvatar = userObj.avatar || "";
    container.innerHTML = `
      <div class="settings-card">
        <h3>${dict.accountTitle}</h3>

        <div class="avatar-edit-row">
          <div class="avatar-preview-large" id="accountAvatarPreview"></div>
          <div class="avatar-edit-actions">
            <label for="avatarUploadInput" class="upload-btn">${dict.changeAvatarBtn}</label>
            <input type="file" id="avatarUploadInput" accept="image/*" class="hidden" onchange="handleAvatarUpload(this)" />
            <button type="button" class="btn-danger" onclick="removeAvatarPreview()">${dict.removeAvatarBtn}</button>
          </div>
        </div>

        <label class="field-label" for="editUsernameInput">${dict.editUsernameLabel}</label>
        <input type="text" id="editUsernameInput" value="${escapeHTML(currentUser)}" />

        <label class="field-label" for="newPasswordInput">${dict.editPasswordLabel}</label>
        <input type="password" id="newPasswordInput" placeholder="${dict.newPasswordPlaceholder}" />

        <button class="btn-primary" onclick="saveAccountSettings()">${dict.saveAccountBtn}</button>
      </div>
    `;
    renderAvatarContent(document.getElementById("accountAvatarPreview"), currentUser, pendingUserAvatar);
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

function handleAvatarUpload(inputEl) {
  const file = inputEl.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      const size = 300;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");

      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;

      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      pendingUserAvatar = canvas.toDataURL("image/jpeg", 0.82);

      const previewName = document.getElementById("editUsernameInput")?.value.trim() || currentUser;
      renderAvatarContent(document.getElementById("accountAvatarPreview"), previewName, pendingUserAvatar);
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

function removeAvatarPreview() {
  pendingUserAvatar = "";
  const inputEl = document.getElementById("avatarUploadInput");
  if (inputEl) inputEl.value = "";
  const previewName = document.getElementById("editUsernameInput")?.value.trim() || currentUser;
  renderAvatarContent(document.getElementById("accountAvatarPreview"), previewName, "");
}

function saveAccountSettings() {
  const dict = i18n[currentLang];
  const newUsername = document.getElementById("editUsernameInput").value.trim();
  const newPwd = document.getElementById("newPasswordInput").value.trim();

  if (!newUsername) {
    alert(dict.alertFillAll);
    return;
  }

  if (newUsername !== currentUser) {
    if (usersDB[newUsername]) {
      alert(dict.alertNameTaken);
      return;
    }

    const oldUsername = currentUser;
    usersDB[newUsername] = { ...usersDB[oldUsername] };
    delete usersDB[oldUsername];
    currentUser = newUsername;
    localStorage.setItem("pawpal_current_user", currentUser);

    forumPosts.forEach(p => {
      if (p.author === oldUsername) p.author = newUsername;
      p.likes = p.likes.map(u => (u === oldUsername ? newUsername : u));
      p.bookmarks = p.bookmarks.map(u => (u === oldUsername ? newUsername : u));
      p.comments.forEach(c => {
        if (c.author === oldUsername) c.author = newUsername;
      });
    });

    adoptionPosts.forEach(a => {
      if (a.author === oldUsername) a.author = newUsername;
    });

    chatRooms.forEach(room => {
      room.participants = room.participants.map(u => (u === oldUsername ? newUsername : u));
      room.messages.forEach(m => {
        if (m.sender === oldUsername) m.sender = newUsername;
      });
    });
  }

  usersDB[currentUser].avatar = pendingUserAvatar;
  if (newPwd) {
    usersDB[currentUser].password = newPwd;
  }

  saveAllData();
  updateAuthUI();
  refreshProfileHeader();
  renderAdoptionPosts();
  document.getElementById("newPasswordInput").value = "";
  alert(dict.alertAccountSaved);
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

// 10. 寵物尋家（領養）功能：站內私訊按鈕
function renderAdoptionPosts() {
  const listEl = document.getElementById("adoptionPostList");
  const dict = i18n[currentLang];

  listEl.innerHTML = adoptionPosts.map(item => {
    const isSelf = currentUser && item.author === currentUser;
    return `
      <div class="feed-card">
        <div class="feed-meta">
          <span>👤 ${escapeHTML(item.author)}</span>
          <span>${item.time}</span>
        </div>
        <span class="topic-badge">📍 ${escapeHTML(item.location)}</span>
        <h4>${escapeHTML(item.petName)}</h4>
        <p>${escapeHTML(item.desc)}</p>
        ${item.image ? `<img src="${item.image}" alt="待領養毛孩照片" class="post-attached-img" />` : ""}
        <div class="adopt-action-row">
          ${isSelf
            ? `<span class="self-post-tag">${dict.selfPostTag}</span>`
            : `<button class="btn-primary" onclick="startPrivateChat('${escapeAttr(item.author)}', '${escapeAttr(item.petName)}')">${dict.dmAuthorBtn}</button>`
          }
        </div>
      </div>
    `;
  }).join("");
}

function submitAdoptionPost() {
  const dict = i18n[currentLang];
  if (!currentUser) { alert(dict.alertLoginFirst); openLoginModal(); return; }

  const petName = document.getElementById("adoptNameInput").value.trim();
  const location = document.getElementById("adoptLocationInput").value.trim();
  const desc = document.getElementById("adoptDescInput").value.trim();
  if (!petName || !location || !desc) { alert(dict.alertFillAll); return; }

  adoptionPosts.unshift({
    id: Date.now(),
    author: currentUser,
    petName,
    location,
    desc,
    image: pendingAdoptImage,
    time: new Date().toLocaleString()
  });

  saveAllData();
  document.getElementById("adoptNameInput").value = "";
  document.getElementById("adoptLocationInput").value = "";
  document.getElementById("adoptDescInput").value = "";
  clearUploadedImage("adoptImageInput", "adoptImagePreviewBox", "adopt");
  renderAdoptionPosts();
}

// 11. 私訊聊天室功能
function openChatList() {
  const dict = i18n[currentLang];
  if (!currentUser) {
    alert(dict.alertLoginFirst);
    openLoginModal();
    return;
  }

  navigateTo("chat");
  const layout = document.getElementById("chatLayout");
  if (layout) layout.classList.remove("in-conversation");

  renderChatSidebar();

  if (activeChatRoomId) {
    const roomExists = chatRooms.some(r => r.id === activeChatRoomId && r.participants.includes(currentUser));
    if (roomExists) {
      selectChatRoom(activeChatRoomId, false);
      return;
    }
  }

  activeChatRoomId = null;
  document.getElementById("chatEmptyPlaceholder").classList.remove("hidden");
  document.getElementById("chatActiveBox").classList.add("hidden");
}

function startPrivateChat(targetUser, petName = "") {
  const dict = i18n[currentLang];
  if (!currentUser) {
    alert(dict.alertLoginFirst);
    openLoginModal();
    return;
  }

  if (targetUser === currentUser) return;

  let room = chatRooms.find(
    r => r.participants.includes(currentUser) && r.participants.includes(targetUser)
  );

  if (!room) {
    room = {
      id: "chat_" + Date.now(),
      participants: [currentUser, targetUser],
      petContext: petName,
      messages: []
    };
    chatRooms.unshift(room);
    saveAllData();
  } else if (petName) {
    room.petContext = petName;
    saveAllData();
  }

  navigateTo("chat");
  renderChatSidebar();
  selectChatRoom(room.id, true);

  const inputEl = document.getElementById("chatMessageInput");
  if (inputEl && petName && room.messages.length === 0) {
    inputEl.value = `${dict.chatAskPrefix}${petName}${dict.chatAskSuffix}`;
    inputEl.focus();
  }
}

function renderChatSidebar() {
  const listEl = document.getElementById("chatRoomList");
  const dict = i18n[currentLang];
  if (!listEl || !currentUser) return;

  const myRooms = chatRooms.filter(r => r.participants.includes(currentUser));

  if (myRooms.length === 0) {
    listEl.innerHTML = `<div style="padding:24px 16px; text-align:center; color:#607d8b; font-size:0.9rem;">${dict.chatNoRooms}</div>`;
    return;
  }

  listEl.innerHTML = myRooms.map(room => {
    const partner = room.participants.find(p => p !== currentUser) || currentUser;
    const partnerAvatar = usersDB[partner]?.avatar || "";
    const lastMsg = room.messages[room.messages.length - 1];
    const previewText = lastMsg ? lastMsg.text : (room.petContext ? `${dict.chatInquiryLabel}${room.petContext}` : "...");
    const timeText = lastMsg ? lastMsg.time.split(" ").pop() : "";
    const isActive = room.id === activeChatRoomId;

    return `
      <div class="chat-room-item ${isActive ? "active" : ""}" onclick="selectChatRoom('${room.id}', true)">
        <div class="avatar-circle">
          ${partnerAvatar ? `<img src="${partnerAvatar}" alt="${escapeHTML(partner)}" />` : escapeHTML(partner.charAt(0).toUpperCase())}
        </div>
        <div class="chat-room-info">
          <div class="chat-room-top">
            <span class="chat-room-name">${escapeHTML(partner)}</span>
            <span class="chat-room-time">${escapeHTML(timeText)}</span>
          </div>
          <div class="chat-room-preview">${escapeHTML(previewText)}</div>
        </div>
      </div>
    `;
  }).join("");
}

function selectChatRoom(roomId, enterMobileConv = true) {
  const room = chatRooms.find(r => r.id === roomId);
  if (!room) return;

  activeChatRoomId = roomId;
  const dict = i18n[currentLang];
  const partner = room.participants.find(p => p !== currentUser) || currentUser;
  const partnerAvatar = usersDB[partner]?.avatar || "";

  document.getElementById("chatEmptyPlaceholder").classList.add("hidden");
  document.getElementById("chatActiveBox").classList.remove("hidden");

  document.getElementById("chatPartnerName").innerText = partner;
  renderAvatarContent(document.getElementById("chatPartnerAvatar"), partner, partnerAvatar);

  const petContextEl = document.getElementById("chatPetContext");
  petContextEl.innerText = room.petContext ? `${dict.chatInquiryLabel}${room.petContext}` : "";

  if (enterMobileConv) {
    document.getElementById("chatLayout").classList.add("in-conversation");
  }

  renderChatSidebar();
  renderActiveChatMessages();
}

function backToChatSidebar() {
  document.getElementById("chatLayout").classList.remove("in-conversation");
}

function renderActiveChatMessages() {
  const container = document.getElementById("chatMessagesContainer");
  const room = chatRooms.find(r => r.id === activeChatRoomId);
  if (!container || !room) return;

  container.innerHTML = room.messages.map(m => {
    const isMine = m.sender === currentUser;
    return `
      <div class="msg-row ${isMine ? "mine" : "theirs"}">
        <div class="msg-bubble">${escapeHTML(m.text)}</div>
        <div class="msg-time">${escapeHTML(m.time)}</div>
      </div>
    `;
  }).join("");

  container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
  if (!currentUser || !activeChatRoomId) return;
  const inputEl = document.getElementById("chatMessageInput");
  const text = inputEl.value.trim();
  if (!text) return;

  const room = chatRooms.find(r => r.id === activeChatRoomId);
  if (!room) return;

  room.messages.push({
    sender: currentUser,
    text,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });

  chatRooms = [room, ...chatRooms.filter(r => r.id !== room.id)];

  inputEl.value = "";
  saveAllData();
  renderChatSidebar();
  renderActiveChatMessages();
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

function escapeAttr(str) {
  return String(str).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, "&quot;");
}
