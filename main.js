// main.js - 로직 구현

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const levelGrid = document.querySelector('.level-grid');
const backBtn = document.getElementById('back-btn');
const starsEl = document.getElementById('stars');
const currentLevelEl = document.getElementById('current-level');
const num1El = document.getElementById('num1');
const num2El = document.getElementById('num2');
const optionsGrid = document.querySelector('.options-grid');
const feedbackOverlay = document.getElementById('feedback-overlay');
const feedbackText = document.getElementById('feedback-text');

let currentLevel = null;
let currentStars = 0;
let correctAnswer = 0;

// 맨 처음 시작 화면에 2단~9단 버튼 동적 생성
function initLevelButtons() {
    for (let i = 2; i <= 9; i++) {
        const btn = document.createElement('button');
        btn.className = `btn btn-${i}`;
        btn.textContent = `${i}단`;
        btn.onclick = () => startQuiz(i);
        levelGrid.appendChild(btn);
    }
    
    // 섞어서 풀기 (랜덤 모드) 버튼
    const randomBtn = document.createElement('button');
    randomBtn.className = 'btn btn-random';
    randomBtn.innerHTML = '🎲 섞어서 풀기! 🎲';
    randomBtn.onclick = () => startQuiz('random');
    levelGrid.appendChild(randomBtn);
}

// 퀴즈 시작 함수
function startQuiz(level) {
    currentLevel = level;
    
    // 화면 전환
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    
    // 단수 제목 변경
    if (level === 'random') {
        currentLevelEl.textContent = '🎲 모든 단수 도전! 🎲';
    } else {
        currentLevelEl.textContent = `${level}단 파이팅! 🚀`;
    }
    
    generateProblem();
}

// 문제 생성
function generateProblem() {
    let n1, n2;
    
    // 랜덤 모드일 때는 2~9 중 아무거나, 특정 단 모드일 때는 해당 단으로 고정
    if (currentLevel === 'random') {
        n1 = Math.floor(Math.random() * 8) + 2; // 2 ~ 9
    } else {
        n1 = currentLevel;
    }
    n2 = Math.floor(Math.random() * 9) + 1; // 1 ~ 9
    
    correctAnswer = n1 * n2;
    
    // HTML 업데이트
    num1El.textContent = n1;
    num2El.textContent = n2;
    
    // 4지선다 보기 생성
    generateOptions(correctAnswer);
}

// 4개의 보기(정답 1개, 오답 3개) 생성
function generateOptions(correct) {
    optionsGrid.innerHTML = '';
    const answers = [correct];
    
    // 오답 3개 만들기 (정답과 비슷한 값으로 유도)
    while(answers.length < 4) {
        let wrongDelta = Math.floor(Math.random() * 10) - 5; // -5 ~ +4
        if (wrongDelta === 0) wrongDelta = 3;
        
        let wrongBase = correct + wrongDelta;
        
        // 0 이하가 나오면 양수로 조정
        if (wrongBase <= 0) wrongBase = correct + Math.floor(Math.random() * 10) + 1;
        
        // 중복 오답 방지
        if (!answers.includes(wrongBase)) {
            answers.push(wrongBase);
        }
    }
    
    // 보기 배열 섞기
    answers.sort(() => Math.random() - 0.5);
    
    // 버튼 만들어서 화면에 붙이기
    answers.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = ans;
        btn.onclick = () => checkAnswer(ans);
        optionsGrid.appendChild(btn);
    });
}

// 정답 확인 및 피드백 액션
function checkAnswer(selected) {
    if (selected === correctAnswer) {
        // 정답일 때
        showFeedback(true);
        currentStars++;
        starsEl.textContent = currentStars;
        
        // Confetti(꽃가루) 라이브러리를 활용한 화려한 효과 팡팡!
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#ff4757', '#ffa502', '#2ed573', '#1e90ff', '#ff9ff3'],
            zIndex: 100
        });
        
        // 1.5초 후 다음 문제
        setTimeout(() => {
            generateProblem();
        }, 1500);
        
    } else {
        // 오답일 때
        showFeedback(false);
    }
}

// 정답/오답 팝업 오버레이 표시
function showFeedback(isCorrect) {
    feedbackOverlay.classList.remove('hidden');
    
    if (isCorrect) {
        feedbackText.innerHTML = '🎉 정답!<br>참 잘했어요! 🎉';
        feedbackText.className = 'correct-text';
    } else {
        feedbackText.innerHTML = '😢 아쉽네요<br>다시 도전해봐요! 💪';
        feedbackText.className = 'wrong-text';
        
        // 오답일 때 보기 화면 흔들기 효과
        optionsGrid.style.animation = 'shakeOptions 0.5s';
        setTimeout(() => {
            optionsGrid.style.animation = '';
        }, 500);
    }
    
    // 일정 시간 후 팝업 닫기
    setTimeout(() => {
        feedbackOverlay.classList.add('hidden');
    }, isCorrect ? 1500 : 1200); // 정답일 땐 좀 더 길게 칭찬(1.5초), 오답일 땐 1.2초
}

// 뒤로가기 버튼 클릭 처리
backBtn.onclick = () => {
    quizScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    // 별점 초기화
    currentStars = 0;
    starsEl.textContent = currentStars;
}

// 스크립트 로드 시 초기화 실행
initLevelButtons();
