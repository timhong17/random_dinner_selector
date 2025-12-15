const westernMeals = ["牛排", "義大利麵", "燉飯", "沙拉", "披薩"];
const chineseMeals = ["炒飯", "小籠包", "雞腿飯", "自助餐", "燒肉飯", "肉燥飯", "牛肉麵", "火鍋"];
const fastMeals = ["麥當勞", "肯德基", "漢堡王", "摩斯漢堡", "Subway"];

function getRandomOption(arr) {
	if (!Array.isArray(arr) || arr.length === 0) return null;
	const idx = Math.floor(Math.random() * arr.length);
	return arr[idx];
}

function suggestWesternFood() {
    const result = getRandomOption(westernMeals);
    document.getElementById('westernFoodResult').textContent = result ? `建議您吃：${result}` : '沒有西餐選項。';
}


function suggestChineseFood() {
    const result = getRandomOption(chineseMeals);
    document.getElementById('chineseFoodResult').textContent = result ? `建議您吃：${result}` : '沒有中餐選項。';
}


function suggestFastFood() {
    const result = getRandomOption(fastMeals);
    document.getElementById('fastFoodResult').textContent = result ? `建議您吃：${result}` : '沒有速食選項。';
}

document.addEventListener('DOMContentLoaded', () => {
    const targets = document.querySelectorAll('section, h1, h2');
    targets.forEach(t => t.classList.add('reveal'));

    const io = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
});