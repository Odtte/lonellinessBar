// Повний масив тверджень за оригінальним бланком
const questions = [
    "1. Я нещасливий, коли займаюся багатьма справами на самоті",
    "2. Мені ні з ким поспілкуватися",
    "3. Для мене нестерпно бути таким самотнім",
    "4. Мені не вистачає спілкування",
    "5. Я відчуваю, що ніхто не розуміє мене",
    "6. Я часто чекаю на те, що знайомі або друзі подзвонять мені або напишуть",
    "7. Немає такої людини, до якої я міг би звернутися",
    "8. Я зараз не маю близької людини",
    "9. Ті люди, що мене оточують, не поділяють мої думки та ідеї",
    "10. Я відчуваю себе покинутим",
    "11. Я не здатен розслабитися та спілкуватися з тими людьми, що мене оточують",
    "12. Я почуваюся зовсім самотнім",
    "13. Мої соціальні зв'язки і контакти поверхневі",
    "14. Мені дуже не вистачає компанії",
    "15. Ніхто не знає яким я є насправді",
    "16. Я відчуваю, ніби мене ізольовано від інших людей",
    "17. Я дуже нещасливий, відчуваючи, що я дійсно відторгнутий",
    "18. Мені важко знаходити друзів",
    "19. Я відчуваю, що я виключений із соціуму",
    "20. Навколо мене є люди, але вони не зі мною"
];

let currentQuestionIndex = 0;
let totalScore = 0;
let userAnswers = [];
let respondentName = "";

// Навігація екранами
const screenOnboarding = document.getElementById("screen-onboarding");
const screenTest = document.getElementById("screen-test");
const screenResults = document.getElementById("screen-results");

// Елементи UI
const questionTextEl = document.getElementById("question-text");
const currentQNumEl = document.getElementById("current-q-num");
const progressBarEl = document.getElementById("progress-bar");
const scoreDisplayEl = document.getElementById("score-display");
const interpretationTextEl = document.getElementById("interpretation-text");
const scoreCircleEl = document.getElementById("score-circle");
const nameInputEl = document.getElementById("respondent-name");

function startTest() {
    respondentName = nameInputEl.value.trim() || "Анонім";
    
    // Скидаємо змінні
    currentQuestionIndex = 0;
    totalScore = 0;
    userAnswers = [];
    
    screenOnboarding.classList.add("hidden");
    screenTest.classList.remove("hidden");
    
    renderQuestion();
}

function renderQuestion() {
    // Перезапуск анімації появи
    questionTextEl.classList.remove("fade-in");
    void questionTextEl.offsetWidth; // trigger reflow
    questionTextEl.classList.add("fade-in");

    // Оновлюємо текст і прогрес
    questionTextEl.textContent = questions[currentQuestionIndex];
    currentQNumEl.textContent = currentQuestionIndex + 1;
    
    const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
    progressBarEl.style.width = `${progressPercent}%`;
}

function handleAnswer(scoreValue, textValue) {
    // Зберігаємо відповідь
    userAnswers.push({
        question: questions[currentQuestionIndex],
        score: scoreValue,
        text: textValue
    });
    
    totalScore += scoreValue;
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        setTimeout(renderQuestion, 150); // Легка затримка для мікроінтеракції
    } else {
        setTimeout(showResults, 150);
    }
}

function showResults() {
    screenTest.classList.add("hidden");
    screenResults.classList.remove("hidden");
    
    // Встановлюємо 100% в прогресі про всяк випадок
    progressBarEl.style.width = "100%";
    
    scoreDisplayEl.textContent = totalScore;
    
    // Анімація кругової діаграми
    const deg = (totalScore / 60) * 360;
    setTimeout(() => {
        scoreCircleEl.style.background = `conic-gradient(var(--primary) ${deg}deg, #dfe6e9 0deg)`;
    }, 100);

    // Інтерпретація за методикою
    let interpretation = "";
    if (totalScore >= 40 && totalScore <= 60) {
        interpretation = "Високий ступінь самотності (40-60 балів).";
    } else if (totalScore >= 20 && totalScore < 40) {
        interpretation = "Середній рівень самотності (20-40 балів).";
    } else {
        interpretation = "Низький рівень самотності (0-20 балів).";
    }
    
    interpretationTextEl.innerHTML = `<strong>Висновок:</strong><br>${interpretation}`;
}

function downloadReport() {
    const timestamp = new Date().toLocaleString('uk-UA');
    
    let text = `ЗВІТ ПСИХОЛОГА: ШКАЛА САМОТНОСТІ\n`;
    text += `Автори: Д. Рассел, Л. Пепло, М. Фергюсон\n`;
    text += `-----------------------------------\n`;
    text += `Респондент: ${respondentName}\n`;
    text += `Дата: ${timestamp}\n`;
    text += `Загальний бал: ${totalScore} / 60\n`;
    text += `Інтерпретація: ${document.getElementById("interpretation-text").innerText.replace('Висновок:\n', '')}\n\n`;
    text += `ДЕТАЛЬНІ ВІДПОВІДІ:\n`;
    
    userAnswers.forEach((ans) => {
        text += `${ans.question}\nВідповідь: ${ans.text} (${ans.score} б.)\n\n`;
    });

    // Створюємо та завантажуємо файл
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const anchor = document.createElement('a');
    anchor.download = `loneliness_report_${respondentName.replace(/\s+/g, '_')}.txt`;
    anchor.href = window.URL.createObjectURL(blob);
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
}

function restartTest() {
    screenResults.classList.add("hidden");
    screenOnboarding.classList.remove("hidden");
    scoreCircleEl.style.background = `conic-gradient(var(--primary) 0deg, #dfe6e9 0deg)`;
    nameInputEl.value = "";
}