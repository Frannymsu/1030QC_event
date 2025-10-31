// Firebase 配置
const firebaseConfig = {
    apiKey: "AIzaSyCHZhYxnCOJYdvXHmKbpJmJJGt6v0PxPto",
    authDomain: "advantech-qc-event.firebaseapp.com",
    projectId: "advantech-qc-event",
    storageBucket: "advantech-qc-event.firebasestorage.app",
    messagingSenderId: "498895879691",
    appId: "1:498895879691:web:8e8f0a0e5f3c6b0d7e9c4a"
};

// 初始化 Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// 角色資料對應
const characters = {
    '韋一笑': {
        name: '韋一笑',
        description: '起步型導入者，急需 All-in-One 解決方案。我們為你準備了一部專屬影片【從零打造Edge AI應用】實戰Qualcomm Dragonwing 開發套件AOM-2721 Dev Kit，快速部署AI專案。',
        scoreRange: [0, 3],
        image: 'image/bat.png',
        additionalImage: 'image/banner_w1024.png'
    },
    '張無忌': {
        name: '張無忌',
        description: '你有基礎、具潛力，想加速導入流程。我們為你準備了一部專屬影片【從零打造Edge AI應用】實戰Qualcomm Dragonwing 開發套件AOM-2721 Dev Kit，快速部署AI專案。',
        scoreRange: [4, 6],
        image: 'image/boy.png',
        additionalImage: 'image/banner_w1024.png'
    },
    '張三豐': {
        name: '張三豐',
        description: '技術成熟、可切入進階合作。我們為你準備了一部專屬影片【從零打造Edge AI應用】實戰Qualcomm Dragonwing 開發套件AOM-2721 Dev Kit，快速部署AI專案。',
        scoreRange: [7, 9],
        image: 'image/fong.png',
        additionalImage: 'image/banner_w1024.png'
    }
};

// 全域變數
let totalScore = 0;
let userCharacter = '';
let currentQuestion = 1;
let answers = {
    q1: null,
    q2: null,
    q3: null
};

// 取得元素
const quizSection = document.getElementById('quiz-section');
const formSection = document.getElementById('form-section');
const userForm = document.getElementById('user-form');
const resultSection = document.getElementById('result-section');

// 切換到下一題
function nextQuestion(questionNumber) {
    const currentQ = `q${currentQuestion}`;
    const selectedOption = document.querySelector(`input[name="${currentQ}"]:checked`);
    
    if (!selectedOption) {
        alert('請選擇一個選項');
        return;
    }
    
    // 儲存答案
    answers[currentQ] = parseInt(selectedOption.value);
    
    // 隱藏目前問題
    document.getElementById(`question-${currentQuestion}`).classList.add('hidden');
    document.getElementById(`question-${currentQuestion}`).classList.remove('active');
    
    // 顯示下一題
    document.getElementById(`question-${questionNumber}`).classList.remove('hidden');
    document.getElementById(`question-${questionNumber}`).classList.add('active');
    
    // 更新進度
    currentQuestion = questionNumber;
    document.getElementById('current-question').textContent = questionNumber;
    
    // 滾動到問題區域
    document.getElementById(`question-${questionNumber}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// 提交問卷
function submitQuiz() {
    const currentQ = `q${currentQuestion}`;
    const selectedOption = document.querySelector(`input[name="${currentQ}"]:checked`);
    
    if (!selectedOption) {
        alert('請選擇一個選項');
        return;
    }
    
    // 儲存最後一題答案
    answers[currentQ] = parseInt(selectedOption.value);
    
    // 計算總分
    totalScore = answers.q1 + answers.q2 + answers.q3;
    
    // 判斷角色
    userCharacter = getCharacter(totalScore);
    
    // 隱藏問卷，顯示表單
    quizSection.classList.add('hidden');
    formSection.classList.remove('hidden');
    
    // 滾動到表單區域
    formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 使用者資料表單提交處理
userForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // 收集使用者資料
    const userData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        company: document.getElementById('company').value,
        score: totalScore,
        character: userCharacter,
        answers: answers,
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        submittedAt: new Date().toISOString()
    };
    
    console.log('準備儲存使用者資料:', userData);
    
    try {
        // 儲存到 Firestore
        const docRef = await db.collection('quiz_submissions').add(userData);
        console.log('✅ 資料已成功儲存到 Firestore, ID:', docRef.id);
        
        // 也保留 localStorage 備份
        saveToLocalStorage(userData);
        
        // 顯示結果
        showResult();
        
        // 隱藏表單，顯示結果
        formSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        
        // 滾動到結果區域
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
    } catch (error) {
        console.error('❌ 儲存資料時發生錯誤:', error);
        alert('提交時發生錯誤，請稍後再試。錯誤訊息: ' + error.message);
    }
});

// 根據分數判斷角色
function getCharacter(score) {
    for (let character in characters) {
        const [min, max] = characters[character].scoreRange;
        if (score >= min && score <= max) {
            return character;
        }
    }
    return '張無忌'; // 預設值
}

// 顯示結果
function showResult() {
    const character = characters[userCharacter];
    document.getElementById('result-character').textContent = `你是 ${character.name}`;
    document.getElementById('result-description').textContent = character.description;
    
    // 設定角色圖片
    const characterImage = document.getElementById('character-image');
    characterImage.src = character.image;
    characterImage.alt = character.name;
    
    // 設定額外圖片 (800x800px)
    const additionalImage = document.getElementById('result-additional-image');
    if (character.additionalImage) {
        additionalImage.src = character.additionalImage;
        additionalImage.alt = `${character.name} 額外圖片`;
    }
    
    // 除錯訊息
    console.log('載入角色圖片:', character.image);
    console.log('載入額外圖片:', character.additionalImage);
    characterImage.onerror = function() {
        console.error('圖片載入失敗:', character.image);
    };
    additionalImage.onerror = function() {
        console.error('額外圖片載入失敗:', character.additionalImage);
    };
}

// 儲存到 localStorage（示範用途）
function saveToLocalStorage(userData) {
    let submissions = JSON.parse(localStorage.getItem('quizSubmissions') || '[]');
    submissions.push(userData);
    localStorage.setItem('quizSubmissions', JSON.stringify(submissions));
    console.log('已儲存至 localStorage，共 ' + submissions.length + ' 筆資料');
}

// 頁面載入時的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('Quiz Game 已載入');
    
    // 可以在這裡加入其他初始化邏輯
    // 例如：檢查是否有儲存的資料、載入動畫等
});
