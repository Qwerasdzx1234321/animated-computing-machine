// Инициализируем приложение Telegram
const tg = window.Telegram.WebApp;
tg.expand(); // Расширяем приложение на весь экран

// Получаем элементы со страницы
const scoreValue = document.getElementById('score-value');
const clickButton = document.getElementById('click-button');

const upgradeClickButton = document.getElementById('upgrade-click-button');
const upgradeClickCostSpan = document.getElementById('upgrade-click-cost');
const clickPowerDisplay = document.getElementById('click-power-display');

const upgradePassiveButton = document.getElementById('upgrade-passive-button');
const upgradePassiveCostSpan = document.getElementById('upgrade-passive-cost');
const passiveIncomeDisplay = document.getElementById('passive-income-display');

// Игровые переменные
let score = 0;
let clickPower = 1;
let passiveIncome = 0;

let upgradeClickCost = 10;
let upgradePassiveCost = 50;

// Функция для обновления отображения счета
function updateScore() {
    scoreValue.textContent = Math.floor(score);
    // Добавим тактильный отклик при обновлении счета от пассивного дохода
    if (passiveIncome > 0) {
        tg.HapticFeedback.impactOccurred('light');
    }
}

// Функция для сохранения прогресса
function saveProgress() {
    const progress = {
        score: score,
        clickPower: clickPower,
        passiveIncome: passiveIncome,
        upgradeClickCost: upgradeClickCost,
        upgradePassiveCost: upgradePassiveCost
    };
    localStorage.setItem('clickerProgress', JSON.stringify(progress));
}

// Функция для загрузки прогресса
function loadProgress() {
    const savedProgress = localStorage.getItem('clickerProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        score = progress.score;
        clickPower = progress.clickPower;
        passiveIncome = progress.passiveIncome;
        upgradeClickCost = progress.upgradeClickCost;
        upgradePassiveCost = progress.upgradePassiveCost;
    }
    // Обновляем отображение после загрузки
    updateScore();
    clickPowerDisplay.textContent = clickPower;
    upgradeClickCostSpan.textContent = upgradeClickCost;
    passiveIncomeDisplay.textContent = passiveIncome;
    upgradePassiveCostSpan.textContent = upgradePassiveCost;
}

// Обработчик нажатия на главную кнопку
clickButton.addEventListener('click', () => {
    score += clickPower;
    updateScore();
    // Добавляем тактильный отклик
    tg.HapticFeedback.impactOccurred('medium');
});

// Обработчик покупки улучшения клика
upgradeClickButton.addEventListener('click', () => {
    if (score >= upgradeClickCost) {
        score -= upgradeClickCost;
        clickPower += 1;
        upgradeClickCost = Math.floor(upgradeClickCost * 1.5); // Увеличиваем стоимость

        // Обновляем отображение
        updateScore();
        clickPowerDisplay.textContent = clickPower;
        upgradeClickCostSpan.textContent = upgradeClickCost;
        tg.HapticFeedback.notificationOccurred('success');
    } else {
        tg.HapticFeedback.notificationOccurred('error');
    }
});

// Обработчик покупки пассивного дохода
upgradePassiveButton.addEventListener('click', () => {
    if (score >= upgradePassiveCost) {
        score -= upgradePassiveCost;
        passiveIncome += 1;
        upgradePassiveCost = Math.floor(upgradePassiveCost * 1.8);

        // Обновляем отображение
        updateScore();
        passiveIncomeDisplay.textContent = passiveIncome;
        upgradePassiveCostSpan.textContent = upgradePassiveCost;
        tg.HapticFeedback.notificationOccurred('success');
    } else {
        tg.HapticFeedback.notificationOccurred('error');
    }
});

// Запускаем пассивный доход
setInterval(() => {
    score += passiveIncome;
    updateScore();
}, 1000); // Каждую секунду

// Запускаем сохранение прогресса
setInterval(saveProgress, 5000); // Каждые 5 секунд

// Загружаем прогресс при старте
window.addEventListener('load', loadProgress);