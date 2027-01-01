const characterData = [
	{
		name: "野原新之助",
		kicker: "野原家・長男",
		age: "5歲",
		image: "圖片/主.jpg",
		alt: "春日部防衛隊拿著蠟筆一起畫畫",
		description: "活潑調皮、充滿好奇心的小男孩。喜歡巧克力餅乾、動感超人和漂亮的大姐姐，常用出乎意料的言行讓身邊的人哭笑不得。",
		detail: "最擅長把普通的一天變成全家的大事件，是野原家永遠停不下來的活力來源。"
	},
	{
		name: "野原美冴",
		kicker: "野原家・媽媽",
		age: "29歲",
		image: "圖片/角色.jpg",
		alt: "野原家與春日部居民角色圖",
		description: "直率又有些愛生氣，平時負責照顧家庭。常被小新的調皮搗蛋惹得抓狂，卻一直把家人放在心上。",
		detail: "忙著家務與照顧孩子的美冴，是讓野原家每天照常運轉的重要角色。"
	},
	{
		name: "野原廣志",
		kicker: "野原家・爸爸",
		age: "35歲",
		image: "圖片/角色.jpg",
		alt: "野原一家與春日部居民角色圖",
		description: "在公司工作的上班族，個性隨和幽默。雖然經常被小新和美冴捉弄，仍努力工作並照顧家庭。",
		detail: "廣志有時會和家人一起鬧成一團，有時也用可靠的一面，成為一家人的重要支柱。"
	},
	{
		name: "野原向日葵",
		kicker: "野原家・小女兒",
		age: "未滿1歲",
		image: "圖片/角色.jpg",
		alt: "野原一家與春日部居民角色圖",
		description: "小新的妹妹，特別喜歡閃亮的東西、帥氣的男生和珠寶。雖然還是嬰兒，個性可一點也不輸哥哥。",
		detail: "向日葵總能用嬰兒的方式加入家中熱鬧日常，也讓野原一家多了新的忙亂與歡笑。"
	},
	{
		name: "小白",
		kicker: "野原家・毛茸茸成員",
		age: "野原家的寵物狗",
		image: "圖片/介紹.webp",
		alt: "小白和小新在草地上奔跑",
		description: "外表可愛、聰明又乖巧的小狗，經常展現超乎想像的能力，是小新最親密的夥伴之一。",
		detail: "小白不只是野原家的寵物，也是家中不可或缺的一份子；關鍵時刻總是可靠又貼心。"
	},
	{
		name: "春日部防衛隊",
		kicker: "幼稚園・最佳拍檔",
		age: "成員：小新、風間、妮妮、正男和阿呆",
		image: "圖片/主.jpg",
		alt: "春日部防衛隊拿著蠟筆一起畫畫",
		description: "由小新和四位好友組成的團體。五個人個性各異，總是一起玩耍、冒險和執行有趣任務。",
		detail: "從遊戲到突發任務，他們展現童年友情與團隊合作，也讓每場冒險都變得熱鬧非凡。"
	}
];

const characterImage = document.querySelector("#character-image");
const characterName = document.querySelector("#character-name");
const characterKicker = document.querySelector("#character-kicker");
const characterAge = document.querySelector("#character-age");
const characterDescription = document.querySelector("#character-description");
const characterDetail = document.querySelector("#character-detail");
const characterIndex = document.querySelector("#character-index");
const characterCurrent = document.querySelector("#character-current");
const characterCopy = document.querySelector(".character-copy");
const characterMore = document.querySelector("#character-more");
const dotsContainer = document.querySelector("#character-dots");
let activeCharacter = 0;

function renderCharacter(index) {
	activeCharacter = (index + characterData.length) % characterData.length;
	const character = characterData[activeCharacter];
	characterImage.style.opacity = "0.35";
	window.setTimeout(() => {
		characterImage.src = character.image;
		characterImage.alt = character.alt;
		characterImage.style.opacity = "1";
	}, 100);
	characterName.textContent = character.name;
	characterKicker.textContent = character.kicker;
	characterAge.textContent = character.age;
	characterDescription.textContent = character.description;
	characterDetail.textContent = character.detail;
	characterIndex.textContent = `CHARACTER ${String(activeCharacter + 1).padStart(2, "0")}`;
	characterCurrent.textContent = String(activeCharacter + 1).padStart(2, "0");
	characterCopy.classList.remove("expanded");
	characterMore.setAttribute("aria-expanded", "false");
	characterMore.innerHTML = '角色小檔案 <span aria-hidden="true">＋</span>';
	[...dotsContainer.children].forEach((dot, dotIndex) => {
		dot.classList.toggle("active", dotIndex === activeCharacter);
		dot.setAttribute("aria-pressed", String(dotIndex === activeCharacter));
	});
}

characterData.forEach((character, index) => {
	const dot = document.createElement("button");
	dot.className = "character-dot";
	dot.type = "button";
	dot.setAttribute("aria-label", `查看${character.name}`);
	dot.setAttribute("aria-pressed", String(index === 0));
	dot.addEventListener("click", () => renderCharacter(index));
	dotsContainer.append(dot);
});

document.querySelector("#character-prev").addEventListener("click", () => renderCharacter(activeCharacter - 1));
document.querySelector("#character-next").addEventListener("click", () => renderCharacter(activeCharacter + 1));
characterMore.addEventListener("click", () => {
	const expanded = characterMore.getAttribute("aria-expanded") !== "true";
	characterMore.setAttribute("aria-expanded", String(expanded));
	characterCopy.classList.toggle("expanded", expanded);
	characterMore.innerHTML = expanded ? '收起檔案 <span aria-hidden="true">−</span>' : '角色小檔案 <span aria-hidden="true">＋</span>';
});

document.querySelectorAll(".read-more").forEach((button) => {
	button.addEventListener("click", () => {
		const item = button.closest(".about-item");
		const expanded = button.getAttribute("aria-expanded") !== "true";
		button.setAttribute("aria-expanded", String(expanded));
		item.classList.toggle("expanded", expanded);
		button.innerHTML = expanded ? '收起內容 <span aria-hidden="true">−</span>' : '閱讀更多 <span aria-hidden="true">＋</span>';
	});
});

const categoryFilter = document.querySelector("#product-category");
const characterFilter = document.querySelector("#product-character");
const productCards = [...document.querySelectorAll(".product-card")];
const productResult = document.querySelector("#product-result");

function filterProducts() {
	let visibleCount = 0;
	productCards.forEach((card) => {
		const matchesCategory = categoryFilter.value === "all" || card.dataset.category === categoryFilter.value;
		const matchesCharacter = characterFilter.value === "all" || card.dataset.character === characterFilter.value;
		const visible = matchesCategory && matchesCharacter;
		card.hidden = !visible;
		if (visible) visibleCount += 1;
	});
	productResult.textContent = `共 ${visibleCount} 件好物`;
}

categoryFilter.addEventListener("change", filterProducts);
characterFilter.addEventListener("change", filterProducts);

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
	const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
	menuToggle.setAttribute("aria-expanded", String(expanded));
	menuToggle.setAttribute("aria-label", expanded ? "關閉導覽選單" : "開啟導覽選單");
	mainNav.classList.toggle("open", expanded);
});

document.querySelectorAll(".nav-link").forEach((link) => {
	link.addEventListener("click", () => {
		mainNav.classList.remove("open");
		menuToggle.setAttribute("aria-expanded", "false");
		menuToggle.setAttribute("aria-label", "開啟導覽選單");
	});
});

const soundToggle = document.querySelector(".sound-toggle");
let audioContext;
soundToggle.addEventListener("click", () => {
	const enabled = soundToggle.getAttribute("aria-pressed") !== "true";
	soundToggle.setAttribute("aria-pressed", String(enabled));
	soundToggle.querySelector(".sound-label").textContent = enabled ? "音效開" : "音效關";
	soundToggle.title = enabled ? "關閉互動音效" : "開啟互動音效";
});

function playFeedback() {
	if (soundToggle.getAttribute("aria-pressed") !== "true") return;
	audioContext ??= new AudioContext();
	const oscillator = audioContext.createOscillator();
	const gain = audioContext.createGain();
	oscillator.type = "sine";
	oscillator.frequency.setValueAtTime(660, audioContext.currentTime);
	oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.08);
	gain.gain.setValueAtTime(0.055, audioContext.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.12);
	oscillator.connect(gain);
	gain.connect(audioContext.destination);
	oscillator.start();
	oscillator.stop(audioContext.currentTime + 0.12);
}

document.querySelectorAll(".button, .circle-button, .character-dot, .read-more").forEach((button) => {
	button.addEventListener("click", playFeedback);
});

const topButton = document.querySelector(".top-button");
function updateTopButton() {
	topButton.classList.toggle("visible", window.scrollY > 420);
}
window.addEventListener("scroll", updateTopButton, { passive: true });
topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
updateTopButton();

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const sectionObserver = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (!entry.isIntersecting) return;
		navLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
	});
}, { rootMargin: "-30% 0px -60% 0px" });
sections.forEach((section) => sectionObserver.observe(section));
