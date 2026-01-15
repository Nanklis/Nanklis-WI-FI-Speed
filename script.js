let currentSpeed = 0; // Сохраняем скорость здесь

// 1. Переключение страниц
function showSection(sectionId) {
    const sections = ['test-section', 'calc-section', 'about-section'];
    sections.forEach(id => {
        document.getElementById(id).style.display = (id === sectionId + '-section') ? 'block' : 'none';
    });
    
    if(sectionId === 'calc') calculateTime();
}

// 2. Логика теста скорости
const startBtn = document.getElementById('start-btn');
const speedValue = document.getElementById('speed-value');
const progressFill = document.getElementById('progress-fill');
const statusText = document.getElementById('status-text');

async function runTest() {
    startBtn.disabled = true;
    startBtn.innerText = "Измеряю...";
    statusText.innerText = "Подключение к серверам Nanklis...";
    
    let progress = 0;
    speedValue.innerText = "0.0";
    
    // Имитация процесса загрузки данных
    const interval = setInterval(() => {
        progress += Math.random() * 7;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            finishTest();
        }
        
        progressFill.style.width = progress + "%";
        // Генерируем случайную скорость в процессе для эффекта
        let randomSpeed = (Math.random() * (98 - 45) + 45).toFixed(1);
        speedValue.innerText = randomSpeed;
        currentSpeed = parseFloat(randomSpeed);
    }, 150);
}

function finishTest() {
    statusText.innerText = "Тест Nanklis завершен!";
    startBtn.disabled = false;
    startBtn.innerText = "Повторить тест";
}

startBtn.addEventListener('click', runTest);

// 3. Логика калькулятора
function updateFileSize() {
    const preset = document.getElementById('file-preset').value;
    const customInput = document.getElementById('custom-size');
    customInput.style.display = (preset === 'custom') ? 'block' : 'none';
    calculateTime();
}

function calculateTime() {
    const presetValue = document.getElementById('file-preset').value;
    let sizeMB = (presetValue === 'custom') 
        ? document.getElementById('custom-size').value 
        : presetValue;

    const timeDisplay = document.getElementById('time-result');

    if (!currentSpeed || currentSpeed <= 0) {
        timeDisplay.innerText = "Сначала тест!";
        timeDisplay.style.fontSize = "1.2rem";
        return;
    }
    
    timeDisplay.style.fontSize = "2.2rem";

    // Размер в Мегабитах / Скорость в Мегабитах в сек
    const sizeInMbits = sizeMB * 8;
    const seconds = sizeInMbits / currentSpeed;

    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    let result = "";
    if (h > 0) result += h + "ч ";
    if (m > 0) result += m + "м ";
    result += s + "с";
    
    timeDisplay.innerText = result;
}