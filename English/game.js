let gameState = {
    playerName: "",
    playerAvatar: "🐻",
    currentChapter: 0,
    currentModule: 1,
    score: 0,
    totalScore: 0,
    completedChapters: [],
    medals: [],
    chapterScores: {},
    slowMode: false,
    studyTime: 0,
    restInterval: null
};

const synth = window.speechSynthesis;
let currentAudio = null;
let gameTimer = null;

function initGame() {
    loadGameState();
    updateUI();
    startStudyTimer();
}

function loadGameState() {
    const saved = localStorage.getItem('englishReadingGame');
    if (saved) {
        const parsed = JSON.parse(saved);
        gameState.playerName = parsed.playerName || "";
        gameState.playerAvatar = parsed.playerAvatar || "🐻";
        gameState.completedChapters = parsed.completedChapters || [];
        gameState.medals = parsed.medals || [];
        gameState.totalScore = parsed.totalScore || 0;
        gameState.chapterScores = parsed.chapterScores || {};
        
        if (gameState.playerName) {
            showChapterSelect();
        }
    }
}

function saveGameState() {
    const toSave = {
        playerName: gameState.playerName,
        playerAvatar: gameState.playerAvatar,
        completedChapters: gameState.completedChapters,
        medals: gameState.medals,
        totalScore: gameState.totalScore,
        chapterScores: gameState.chapterScores
    };
    localStorage.setItem('englishReadingGame', JSON.stringify(toSave));
}

function updateUI() {
    document.getElementById('profile-name').textContent = gameState.playerName || "小朋友";
    document.getElementById('profile-avatar').textContent = gameState.playerAvatar;
    document.getElementById('stat-chapters').textContent = gameState.completedChapters.length;
    document.getElementById('stat-score').textContent = gameState.totalScore;
    document.getElementById('stat-medals').textContent = gameState.medals.length;
    
    const progress = (gameState.completedChapters.length / 10) * 100;
    document.getElementById('profile-progress-fill').style.width = progress + "%";
    document.getElementById('progress-text').textContent = 
        `${gameState.completedChapters.length}/10 章节完成`;
    
    document.getElementById('completed-chapters').textContent = 
        `已完成 ${gameState.completedChapters.length}/10`;
    
    updateMedalsDisplay();
    updateProfileMedals();
}

function updateMedalsDisplay() {
    const medalEmojis = ["🎧", "🔤", "📖", "🏆"];
    const medalNames = ["伴读小能手", "单词小达人", "阅读小冠军", "英语阅读大师"];
    const medalDiv = document.getElementById('medals-display');
    
    medalDiv.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        const earned = gameState.completedChapters.length >= (i === 3 ? 10 : (i + 1) * 3);
        const span = document.createElement('span');
        span.className = 'medal ' + (earned ? '' : 'locked');
        span.title = medalNames[i];
        span.textContent = earned ? medalEmojis[i] : "🔒";
        medalDiv.appendChild(span);
    }
}

function updateProfileMedals() {
    const medalEmojis = ["🎧", "🔤", "📖", "🏆"];
    const medalNames = ["伴读小能手", "单词小达人", "阅读小冠军", "英语阅读大师"];
    const medalDiv = document.getElementById('profile-medals');
    
    medalDiv.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        const earned = gameState.completedChapters.length >= (i === 3 ? 10 : (i + 1) * 3);
        const span = document.createElement('span');
        span.className = 'medal ' + (earned ? '' : 'locked');
        span.textContent = earned ? medalEmojis[i] : "🔒";
        medalDiv.appendChild(span);
    }
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function startGame() {
    if (!gameState.playerName) {
        showPage('character-page');
    } else {
        showChapterSelect();
    }
}

function showChapterSelect() {
    showPage('chapter-page');
    renderChapterGrid();
    updateUI();
}

function renderChapterGrid() {
    const grid = document.getElementById('chapter-grid');
    grid.innerHTML = '';
    
    GAME_DATA.chapters.forEach((chapter, index) => {
        const isLocked = index > 0 && !gameState.completedChapters.includes(index - 1);
        const isCompleted = gameState.completedChapters.includes(index);
        const chapterScore = gameState.chapterScores[index] || 0;
        
        const card = document.createElement('div');
        card.className = 'chapter-card' + 
            (isLocked ? ' locked' : '') + 
            (isCompleted ? ' completed' : '');
        card.innerHTML = `
            <div class="chapter-number">${index + 1}</div>
            <div class="chapter-title">${chapter.title}</div>
            <div class="chapter-status">
                ${isLocked ? '🔒 未解锁' : 
                  (isCompleted ? `✅ ${chapterScore}分` : '📝 待闯关')}
            </div>
        `;
        
        if (!isLocked) {
            card.onclick = () => selectChapter(index);
        }
        
        grid.appendChild(card);
    });
}

function selectChapter(index) {
    gameState.currentChapter = index;
    gameState.currentModule = 1;
    gameState.score = 0;
    
    document.getElementById('current-chapter-title').textContent = 
        `第${index + 1}章 ${GAME_DATA.chapters[index].title}`;
    document.getElementById('current-score').textContent = '0';
    
    updateLevelDots();
    
    showPage('level-page');
    initModule1();
}

function updateLevelDots() {
    for (let i = 1; i <= 3; i++) {
        const dot = document.getElementById(`level-dot-${i}`);
        dot.classList.remove('active', 'completed');
        if (i < gameState.currentModule) {
            dot.classList.add('completed');
        } else if (i === gameState.currentModule) {
            dot.classList.add('active');
        }
    }
}

function goHome() {
    showPage('home-page');
}

function backToChapter() {
    showChapterSelect();
}

function initModule1() {
    document.getElementById('module-1').style.display = 'block';
    document.getElementById('module-2').style.display = 'none';
    document.getElementById('module-3').style.display = 'none';
    
    document.getElementById('score-feedback').style.display = 'none';
    document.getElementById('module1-next').style.display = 'none';
    
    const chapter = GAME_DATA.chapters[gameState.currentChapter];
    const highlightSet = new Set(chapter.highlightWords);
    
    const textPanel = document.getElementById('text-panel');
    textPanel.innerHTML = '';
    
    chapter.sentences.forEach(sentence => {
        let html = sentence;
        highlightSet.forEach(word => {
            const regex = new RegExp(`\\b${word}\\b`, 'gi');
            html = html.replace(regex, `<span class="highlight-word" data-word="${word}">${word}</span>`);
        });
        textPanel.innerHTML += `<p>${html}</p>`;
    });
    
    textPanel.querySelectorAll('.highlight-word').forEach(el => {
        el.onclick = () => speakWord(el.dataset.word);
    });
    
    const sentenceList = document.getElementById('sentence-list');
    sentenceList.innerHTML = '';
    
    chapter.sentences.forEach((sentence, index) => {
        const item = document.createElement('div');
        item.className = 'sentence-item';
        item.dataset.index = index;
        item.innerHTML = `
            <span class="sentence-text">${sentence}</span>
            <span class="sentence-status">🎤</span>
        `;
        item.onclick = () => startSentencePractice(index);
        sentenceList.appendChild(item);
    });
}

function startSentencePractice(index) {
    document.querySelectorAll('.sentence-item').forEach(item => {
        item.classList.remove('active');
    });
    
    const currentItem = document.querySelector(`.sentence-item[data-index="${index}"]`);
    currentItem.classList.add('active');
    
    const sentence = GAME_DATA.chapters[gameState.currentChapter].sentences[index];
    speakText(sentence, () => {
        setTimeout(() => {
            simulateReadingScore(index);
        }, 2000);
    });
}

function simulateReadingScore(index) {
    const scores = [70, 75, 80, 85, 90, 95, 88, 92, 78, 85];
    const score = scores[index] || 85;
    
    const currentItem = document.querySelector(`.sentence-item[data-index="${index}"]`);
    currentItem.classList.remove('active');
    currentItem.classList.add('completed');
    currentItem.querySelector('.sentence-status').textContent = score >= 60 ? `✅ ${score}分` : `❌ ${score}分`;
    
    let allCompleted = true;
    document.querySelectorAll('.sentence-item').forEach(item => {
        if (!item.classList.contains('completed')) {
            allCompleted = false;
        }
    });
    
    if (allCompleted) {
        showScoreFeedback(score);
    }
}

function showScoreFeedback(score) {
    const feedback = document.getElementById('score-feedback');
    const scoreValue = document.getElementById('reading-score');
    const comment = document.getElementById('score-comment');
    
    scoreValue.textContent = score;
    
    if (score >= 90) {
        comment.textContent = "太棒了！发音非常标准！";
    } else if (score >= 80) {
        comment.textContent = "很棒！继续加油！";
    } else if (score >= 60) {
        comment.textContent = "不错！多练习会更好！";
    } else {
        comment.textContent = "继续努力！多听几遍再试试！";
    }
    
    feedback.style.display = 'block';
    document.getElementById('module1-next').style.display = 'block';
    
    if (score >= 80) {
        gameState.score += 50;
    } else {
        gameState.score += 30;
    }
    document.getElementById('current-score').textContent = gameState.score;
}

function goToModule2() {
    gameState.currentModule = 2;
    updateLevelDots();
    
    document.getElementById('module-1').style.display = 'none';
    document.getElementById('module-2').style.display = 'block';
    document.getElementById('module-3').style.display = 'none';
    
    document.getElementById('game-selector').style.display = 'grid';
    document.getElementById('word-game-area').style.display = 'none';
    document.getElementById('module2-next').style.display = 'none';
    
    const games = ['match', 'fill', 'spell'];
    const shuffled = games.sort(() => Math.random() - 0.5);
    document.getElementById('game-match').style.display = 
        shuffled[0] === 'match' ? 'block' : 'none';
    document.getElementById('game-fill').style.display = 
        shuffled[1] === 'fill' ? 'block' : 'none';
    document.getElementById('game-spell').style.display = 
        shuffled[2] === 'spell' ? 'block' : 'none';
}

function startWordMatchGame() {
    document.getElementById('game-selector').style.display = 'none';
    const gameArea = document.getElementById('word-game-area');
    gameArea.style.display = 'block';
    
    const chapter = GAME_DATA.chapters[gameState.currentChapter];
    const pairs = [...chapter.wordGames.matchPairs];
    const cards = [];
    
    pairs.forEach(pair => {
        cards.push({ type: 'english', content: pair.english, match: pair.chinese });
        cards.push({ type: 'chinese', content: pair.chinese, match: pair.english });
    });
    
    cards.sort(() => Math.random() - 0.5);
    
    let selectedCards = [];
    let matchedPairs = 0;
    let timeLeft = 60;
    
    gameArea.innerHTML = `
        <div class="game-timer">⏱️ ${timeLeft}秒</div>
        <div class="game-progress">配对进度: 0/${pairs.length}</div>
        <div class="game-match-container" id="match-container"></div>
    `;
    
    const container = document.getElementById('match-container');
    
    cards.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = `match-card ${card.type}`;
        cardEl.dataset.content = card.content;
        cardEl.dataset.match = card.match;
        cardEl.textContent = card.content;
        cardEl.onclick = () => selectMatchCard(cardEl);
        container.appendChild(cardEl);
    });
    
    gameTimer = setInterval(() => {
        timeLeft--;
        gameArea.querySelector('.game-timer').textContent = `⏱️ ${timeLeft}秒`;
        if (timeLeft <= 0) {
            clearInterval(gameTimer);
            if (matchedPairs < pairs.length) {
                showNotification('时间到！继续加油！');
                document.getElementById('module2-next').style.display = 'block';
            }
        }
    }, 1000);
    
    function selectMatchCard(cardEl) {
        if (cardEl.classList.contains('matched') || 
            selectedCards.includes(cardEl)) return;
        
        cardEl.classList.add('selected');
        selectedCards.push(cardEl);
        
        if (selectedCards.length === 2) {
            const [card1, card2] = selectedCards;
            
            if (card1.dataset.match === card2.dataset.content) {
                card1.classList.remove('selected');
                card2.classList.remove('selected');
                card1.classList.add('matched');
                card2.classList.add('matched');
                matchedPairs++;
                gameArea.querySelector('.game-progress').textContent = 
                    `配对进度: ${matchedPairs}/${pairs.length}`;
                
                if (matchedPairs === pairs.length) {
                    clearInterval(gameTimer);
                    gameState.score += 80;
                    document.getElementById('current-score').textContent = gameState.score;
                    showNotification('🎉 配对成功！获得80分！');
                    document.getElementById('module2-next').style.display = 'block';
                }
            } else {
                setTimeout(() => {
                    card1.classList.remove('selected');
                    card2.classList.remove('selected');
                }, 500);
            }
            
            selectedCards = [];
        }
    }
}

function startFillBlankGame() {
    document.getElementById('game-selector').style.display = 'none';
    const gameArea = document.getElementById('word-game-area');
    gameArea.style.display = 'block';
    
    const chapter = GAME_DATA.chapters[gameState.currentChapter];
    const blanks = chapter.wordGames.fillBlanks;
    let currentIndex = 0;
    let correctCount = 0;
    
    function renderFillBlank() {
        if (currentIndex >= blanks.length) {
            gameArea.innerHTML = `
                <div class="quiz-result" style="display: block;">
                    <div class="result-content">
                        <h3>🎉 填空完成！</h3>
                        <p>正确: ${correctCount}/${blanks.length}</p>
                    </div>
                </div>
            `;
            gameState.score += correctCount >= blanks.length - 1 ? 80 : 50;
            document.getElementById('current-score').textContent = gameState.score;
            document.getElementById('module2-next').style.display = 'block';
            return;
        }
        
        const blank = blanks[currentIndex];
        const shuffledOptions = [...blank.options].sort(() => Math.random() - 0.5);
        
        gameArea.innerHTML = `
            <div class="fill-blank-container">
                <div class="game-progress">填空进度: ${currentIndex + 1}/${blanks.length}</div>
                <p class="blank-sentence">${blank.sentence}</p>
                <div class="options-container" id="fill-options"></div>
            </div>
        `;
        
        const optionsContainer = document.getElementById('fill-options');
        shuffledOptions.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = option;
            btn.onclick = () => checkFillAnswer(option, blank.correct);
            optionsContainer.appendChild(btn);
        });
    }
    
    function checkFillAnswer(selected, correct) {
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach(btn => {
            btn.disabled = true;
            if (btn.textContent === correct) {
                btn.classList.add('correct');
            } else if (btn.textContent === selected && selected !== correct) {
                btn.classList.add('wrong');
            }
        });
        
        if (selected === correct) {
            correctCount++;
            speakWord(selected);
        }
        
        setTimeout(() => {
            currentIndex++;
            renderFillBlank();
        }, 1500);
    }
    
    renderFillBlank();
}

function startSpellingGame() {
    document.getElementById('game-selector').style.display = 'none';
    const gameArea = document.getElementById('word-game-area');
    gameArea.style.display = 'block';
    
    const chapter = GAME_DATA.chapters[gameState.currentChapter];
    const words = [...chapter.wordGames.spellingWords];
    let currentWordIndex = 0;
    let correctCount = 0;
    let userInput = "";
    
    function renderSpellingGame() {
        if (correctCount >= 5 || currentWordIndex >= words.length) {
            gameArea.innerHTML = `
                <div class="quiz-result" style="display: block;">
                    <div class="result-content">
                        <h3>🚂 拼写完成！</h3>
                        <p>正确: ${correctCount}/5</p>
                    </div>
                </div>
            `;
            gameState.score += correctCount >= 4 ? 80 : correctCount * 20;
            document.getElementById('current-score').textContent = gameState.score;
            document.getElementById('module2-next').style.display = 'block';
            return;
        }
        
        const currentWord = words[currentWordIndex];
        const showHint = currentWord.length > 4;
        
        gameArea.innerHTML = `
            <div class="spelling-container">
                <div class="game-progress">拼写进度: ${correctCount}/5</div>
                <p style="margin-bottom: 15px; color: #666;">点击喇叭听发音</p>
                <div class="spelling-display">
                    ${showHint ? currentWord[0] : ''}${'*'.repeat(showHint ? currentWord.length - 1 : currentWord.length)}
                </div>
                <div class="spelling-controls" style="margin-bottom: 20px;">
                    <button class="spelling-btn play-btn" onclick="speakWord('${currentWord}')">
                        🔊 播放发音
                    </button>
                </div>
                <div class="virtual-keyboard" id="spelling-keyboard"></div>
                <div class="spelling-controls">
                    <button class="spelling-btn clear-btn" onclick="clearSpelling()">🔄 清除</button>
                    <button class="spelling-btn submit-btn" onclick="checkSpelling('${currentWord}')">✓ 确认</button>
                </div>
            </div>
        `;
        
        const keyboard = document.getElementById('spelling-keyboard');
        'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(letter => {
            const btn = document.createElement('button');
            btn.className = 'key-btn';
            btn.textContent = letter;
            btn.onclick = () => addLetter(letter);
            keyboard.appendChild(btn);
        });
    }
    
    function addLetter(letter) {
        userInput += letter.toLowerCase();
        updateSpellingDisplay();
    }
    
    function clearSpelling() {
        userInput = "";
        updateSpellingDisplay();
    }
    
    function updateSpellingDisplay() {
        const display = document.querySelector('.spelling-display');
        display.textContent = userInput.toUpperCase() || '点击键盘输入';
    }
    
    window.checkSpelling = function(correctWord) {
        if (userInput.toLowerCase() === correctWord.toLowerCase()) {
            correctCount++;
            showNotification('✅ 正确！火车前进！');
            speakWord(correctWord);
        } else {
            showNotification('❌ 再试一次！');
            speakWord(correctWord);
        }
        userInput = "";
        currentWordIndex++;
        setTimeout(renderSpellingGame, 1000);
    };
    
    window.clearSpelling = clearSpelling;
    window.speakWord = speakWord;
    
    renderSpellingGame();
}

function goToModule3() {
    gameState.currentModule = 3;
    updateLevelDots();
    
    document.getElementById('module-1').style.display = 'none';
    document.getElementById('module-2').style.display = 'none';
    document.getElementById('module-3').style.display = 'block';
    
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('complete-btn').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    
    initQuiz();
}

function initQuiz() {
    const chapter = GAME_DATA.chapters[gameState.currentChapter];
    const questions = chapter.quiz;
    let currentQuestion = 0;
    let quizScore = 0;
    
    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('quiz-score').textContent = quizScore;
    
    function renderQuestion() {
        if (currentQuestion >= questions.length) {
            document.getElementById('quiz-container').style.display = 'none';
            document.getElementById('quiz-result').style.display = 'block';
            document.getElementById('final-score').textContent = quizScore;
            
            let stars = '';
            if (quizScore >= 90) stars = '⭐⭐⭐';
            else if (quizScore >= 70) stars = '⭐⭐';
            else if (quizScore >= 50) stars = '⭐';
            
            document.getElementById('result-stars').textContent = stars;
            
            gameState.score += quizScore;
            document.getElementById('current-score').textContent = gameState.score;
            document.getElementById('complete-btn').style.display = 'block';
            return;
        }
        
        const q = questions[currentQuestion];
        const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
        
        document.getElementById('question-text').textContent = q.question;
        document.getElementById('current-question').textContent = currentQuestion + 1;
        
        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';
        
        shuffledOptions.forEach((option, index) => {
            const btn = document.createElement('div');
            btn.className = 'quiz-option';
            btn.innerHTML = `
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
            `;
            btn.onclick = () => checkQuizAnswer(option, q.correct, btn);
            optionsContainer.appendChild(btn);
        });
    }
    
    function checkQuizAnswer(selected, correct, btnElement) {
        const options = document.querySelectorAll('.quiz-option');
        options.forEach(opt => opt.style.pointerEvents = 'none');
        
        if (selected === correct) {
            btnElement.classList.add('correct');
            quizScore += 20;
            showNotification('✅ 正确！Great!');
        } else {
            btnElement.classList.add('wrong');
            options.forEach(opt => {
                if (opt.querySelector('.option-text').textContent === correct) {
                    opt.classList.add('correct');
                }
            });
            showNotification('❌ 再试一次！');
        }
        
        document.getElementById('quiz-score').textContent = quizScore;
        
        setTimeout(() => {
            currentQuestion++;
            renderQuestion();
        }, 1500);
    }
    
    renderQuestion();
}

function completeChapter() {
    if (!gameState.completedChapters.includes(gameState.currentChapter)) {
        gameState.completedChapters.push(gameState.currentChapter);
        gameState.chapterScores[gameState.currentChapter] = gameState.score;
        gameState.totalScore += gameState.score;
        checkMedals();
    }
    
    saveGameState();
    updateUI();
    
    showNotification(`🎉 恭喜完成第${gameState.currentChapter + 1}章！获得${gameState.score}分！`);
    
    setTimeout(() => {
        showChapterSelect();
    }, 2000);
}

function checkMedals() {
    const medalEmojis = ["🎧", "🔤", "📖", "🏆"];
    const medalNames = ["伴读小能手", "单词小达人", "阅读小冠军", "英语阅读大师"];
    const thresholds = [3, 6, 9, 10];
    
    for (let i = 0; i < 4; i++) {
        const completedCount = gameState.completedChapters.length;
        if (completedCount >= thresholds[i] && !gameState.medals.includes(i)) {
            gameState.medals.push(i);
            showNotification(`🏅 解锁新勋章：${medalNames[i]}！`);
        }
    }
}

function showRankings() {
    showPage('ranking-page');
    showPersonalRanking();
}

function showPersonalRanking() {
    document.querySelectorAll('.ranking-tabs .tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const rankingList = document.getElementById('ranking-list');
    
    const mockRankings = [
        { name: gameState.playerName || "小明", avatar: gameState.playerAvatar, score: gameState.totalScore, chapters: gameState.completedChapters.length },
        { name: "小红", avatar: "🐰", score: 850, chapters: 8 },
        { name: "小华", avatar: "🦊", score: 720, chapters: 7 },
        { name: "小刚", avatar: "🐻", score: 650, chapters: 6 },
        { name: "小丽", avatar: "🐱", score: 520, chapters: 5 }
    ].sort((a, b) => b.score - a.score);
    
    rankingList.innerHTML = '';
    mockRankings.forEach((rank, index) => {
        const item = document.createElement('div');
        item.className = 'ranking-item' + (index < 3 ? ' top-3' : '');
        item.innerHTML = `
            <span class="rank">${index + 1}</span>
            <span class="avatar">${rank.avatar}</span>
            <div class="info">
                <div class="name">${rank.name}</div>
                <div class="details">已完成 ${rank.chapters} 章节</div>
            </div>
            <span class="score">${rank.score}分</span>
        `;
        rankingList.appendChild(item);
    });
}

function showClassRanking() {
    document.querySelectorAll('.ranking-tabs .tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const rankingList = document.getElementById('ranking-list');
    
    const classRankings = [
        { name: "三年级(1)班", avatar: "🏫", score: 4250, chapters: 42 },
        { name: "三年级(2)班", avatar: "🏫", score: 3890, chapters: 38 },
        { name: "三年级(3)班", avatar: "🏫", score: 3650, chapters: 35 },
        { name: "三年级(4)班", avatar: "🏫", score: 3100, chapters: 30 }
    ].sort((a, b) => b.score - a.score);
    
    rankingList.innerHTML = '';
    classRankings.forEach((rank, index) => {
        const item = document.createElement('div');
        item.className = 'ranking-item' + (index < 3 ? ' top-3' : '');
        item.innerHTML = `
            <span class="rank">${index + 1}</span>
            <span class="avatar">${rank.avatar}</span>
            <div class="info">
                <div class="name">${rank.name}</div>
                <div class="details">累计完成 ${rank.chapters} 章节</div>
            </div>
            <span class="score">${rank.score}分</span>
        `;
        rankingList.appendChild(item);
    });
}

function showProfile() {
    showPage('profile-page');
    updateUI();
}

function resetGame() {
    if (confirm('确定要重新开始吗？所有进度将会被清除！')) {
        localStorage.removeItem('englishReadingGame');
        gameState = {
            playerName: "",
            playerAvatar: "🐻",
            currentChapter: 0,
            currentModule: 1,
            score: 0,
            totalScore: 0,
            completedChapters: [],
            medals: [],
            chapterScores: {},
            slowMode: false,
            studyTime: 0,
            restInterval: null
        };
        showPage('home-page');
        showNotification('游戏已重置！');
    }
}

function confirmCharacter() {
    const name = document.getElementById('player-name').value.trim();
    if (!name) {
        showNotification('请输入你的名字！');
        return;
    }
    
    const selectedAvatar = document.querySelector('.avatar-option.selected');
    gameState.playerName = name;
    gameState.playerAvatar = selectedAvatar ? selectedAvatar.dataset.avatar : "🐻";
    
    saveGameState();
    showChapterSelect();
}

function speakWord(word) {
    if (synth) {
        synth.cancel();
        const utterance = new SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = gameState.slowMode ? 0.7 : 0.9;
        synth.speak(utterance);
    }
}

function speakText(text, callback) {
    if (synth) {
        synth.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = gameState.slowMode ? 0.7 : 0.9;
        utterance.onend = callback;
        synth.speak(utterance);
    } else if (callback) {
        callback();
    }
}

function playFullAudio() {
    const chapter = GAME_DATA.chapters[gameState.currentChapter];
    speakText(chapter.content);
}

function toggleSlowMode() {
    gameState.slowMode = !gameState.slowMode;
    showNotification(gameState.slowMode ? '🐢 慢速模式已开启' : '🐇 正常速度');
}

function resetAudio() {
    if (synth) {
        synth.cancel();
    }
    playFullAudio();
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 2000);
}

function startStudyTimer() {
    gameState.studyTime = 0;
    gameState.restInterval = setInterval(() => {
        gameState.studyTime++;
        if (gameState.studyTime >= 20) {
            showRestModal();
            gameState.studyTime = 0;
        }
    }, 60000);
}

function showRestModal() {
    document.getElementById('rest-modal').style.display = 'flex';
    document.getElementById('study-time').textContent = '20';
    
    setTimeout(() => {
        closeRestModal();
    }, 5000);
}

function closeRestModal() {
    document.getElementById('rest-modal').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    initGame();
    
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.avatar-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            option.classList.add('selected');
        });
    });
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GAME_DATA };
}
