// ===== 언어 설정 =====

const translations = {
    ko: {
        home: "홈",
        planner: "여행 일정",
        budget: "예산 관리",
        packing: "여행 준비물",
        heroTitle: "나만의 여행을 계획해 보세요",
        heroText: "여행지를 찾고 일정과 예산을 관리하세요.",
        start: "여행 계획 시작",
        searchTitle: "여행지 검색",
        search: "검색",
        recommended: "추천 여행지",
        noResults: "검색 결과가 없습니다.",
        placeholder: "국가 또는 도시를 입력하세요",
        favorites: "즐겨찾기",
        all: "전체 여행지",
        details: "자세히 보기",
        attractions: "추천 관광지",
        season: "추천 여행 시기",
        tips: "여행 팁",
        addFavorite: "♡ 즐겨찾기 추가",
        removeFavorite: "♥ 즐겨찾기 삭제",
        noFavorites: "저장된 여행지가 없습니다.",
        close: "닫기"
    },

    en: {
        home: "Home",
        planner: "My Planner",
        budget: "Budget",
        packing: "Packing List",
        heroTitle: "Plan Your Perfect Trip",
        heroText: "Find destinations and manage your plans and budget.",
        start: "Start Planning",
        searchTitle: "Search Destinations",
        search: "Search",
        recommended: "Popular Destinations",
        noResults: "No destinations found.",
        placeholder: "Enter a country or city",
        favorites: "Favorites",
        all: "All Destinations",
        details: "View Details",
        attractions: "Top Attractions",
        season: "Best Time to Visit",
        tips: "Travel Tips",
        addFavorite: "♡ Add to Favorites",
        removeFavorite: "♥ Remove from Favorites",
        noFavorites: "No saved destinations yet.",
        close: "Close"
    },

    mn: {
        home: "Нүүр",
        planner: "Аяллын төлөвлөгөө",
        budget: "Төсөв",
        packing: "Аяллын бэлтгэл",
        heroTitle: "Өөрийн аяллаа төлөвлөөрэй",
        heroText: "Аялах газраа хайж, хуваарь болон төсвөө удирдаарай.",
        start: "Аяллаа төлөвлөх",
        searchTitle: "Аяллын газар хайх",
        search: "Хайх",
        recommended: "Санал болгох газрууд",
        noResults: "Илэрц олдсонгүй.",
        placeholder: "Улс эсвэл хотын нэр оруулна уу",
        favorites: "Дуртай газрууд",
        all: "Бүх аяллын газар",
        details: "Дэлгэрэнгүй",
        attractions: "Үзэх газрууд",
        season: "Аялахад тохиромжтой үе",
        tips: "Аяллын зөвлөгөө",
        addFavorite: "♡ Дуртай жагсаалтад нэмэх",
        removeFavorite: "♥ Жагсаалтаас устгах",
        noFavorites: "Хадгалсан аяллын газар байхгүй.",
        close: "Хаах"
    }
};


// ===== 여행지 데이터 =====
// 데이터 순서: 한국어, 영어, 몽골어

const destinations = [
    {
        city: ["다낭", "Da Nang", "Дананг"],
        country: ["베트남", "Vietnam", "Вьетнам"],
        image: "danang",

        description: [
            "아름다운 해변과 휴양지",
            "Beautiful beaches and resorts",
            "Үзэсгэлэнт далайн эрэг, амралтын газар"
        ],

        attractions: [
            "미케 해변, 바나힐, 오행산, 용다리",
            "My Khe Beach, Ba Na Hills, Marble Mountains, Dragon Bridge",
            "Ми Ке далайн эрэг, Ба На Хиллс, Гантиг уулс, Луугийн гүүр"
        ],

        season: [
            "2월 ~ 5월",
            "February to May",
            "2–5 дугаар сар"
        ],

        tips: [
            "자외선 차단제와 가벼운 옷을 준비하세요.",
            "Bring sunscreen and light clothing.",
            "Нарны тос болон нимгэн хувцас бэлдээрэй."
        ]
    },

    {
        city: ["방콕", "Bangkok", "Бангкок"],
        country: ["태국", "Thailand", "Тайланд"],
        image: "bangkok",

        description: [
            "맛있는 음식과 활기찬 도시",
            "Street food and vibrant city life",
            "Амттай хоол, эрч хүчтэй хот"
        ],

        attractions: [
            "왕궁, 왓 아룬, 짜뚜짝 시장",
            "Grand Palace, Wat Arun, Chatuchak Market",
            "Хааны ордон, Ват Арун, Чатучак зах"
        ],

        season: [
            "11월 ~ 2월",
            "November to February",
            "11–2 дугаар сар"
        ],

        tips: [
            "사원 방문 시 어깨와 무릎을 가리는 옷을 입으세요.",
            "Cover your shoulders and knees when visiting temples.",
            "Сүмд орохдоо мөр, өвдгөө халхалсан хувцас өмсөөрэй."
        ]
    },

    {
        city: ["도쿄", "Tokyo", "Токио"],
        country: ["일본", "Japan", "Япон"],
        image: "tokyo",

        description: [
            "쇼핑과 일본 문화 체험",
            "Shopping and Japanese culture",
            "Дэлгүүр хэсэх, Японы соёл"
        ],

        attractions: [
            "시부야, 센소지, 도쿄타워, 신주쿠",
            "Shibuya, Sensoji Temple, Tokyo Tower, Shinjuku",
            "Шибүяа, Сэнсожи сүм, Токиогийн цамхаг, Шинжүкү"
        ],

        season: [
            "3월 ~ 5월, 10월 ~ 11월",
            "March to May, October to November",
            "3–5 болон 10–11 дүгээр сар"
        ],

        tips: [
            "교통카드를 이용하면 대중교통이 편리합니다.",
            "Use a transit card for convenient public transport.",
            "Нийтийн тээврийн карт ашиглавал илүү хялбар."
        ]
    },

    {
        city: ["서울", "Seoul", "Сөүл"],
        country: ["한국", "South Korea", "Солонгос"],
        image: "seoul",

        description: [
            "쇼핑과 한국 문화",
            "Shopping and Korean culture",
            "Дэлгүүр, Солонгосын соёл"
        ],

        attractions: [
            "경복궁, 남산타워, 명동, 한강",
            "Gyeongbokgung Palace, N Seoul Tower, Myeongdong, Han River",
            "Кёнбок ордон, Намсан цамхаг, Мёндон, Хан мөрөн"
        ],

        season: [
            "4월 ~ 5월, 9월 ~ 10월",
            "April to May, September to October",
            "4–5 болон 9–10 дугаар сар"
        ],

        tips: [
            "지하철과 교통카드를 이용해 보세요.",
            "Use the subway and a transit card.",
            "Метро болон тээврийн карт ашиглаарай."
        ]
    },

    {
        city: ["파리", "Paris", "Парис"],
        country: ["프랑스", "France", "Франц"],
        image: "paris",

        description: [
            "예술과 낭만의 도시",
            "Art and romantic streets",
            "Урлаг, романтик хот"
        ],

        attractions: [
            "에펠탑, 루브르 박물관, 개선문",
            "Eiffel Tower, Louvre Museum, Arc de Triomphe",
            "Эйфелийн цамхаг, Луврын музей, Ялалтын хаалга"
        ],

        season: [
            "4월 ~ 6월, 9월 ~ 10월",
            "April to June, September to October",
            "4–6 болон 9–10 дугаар сар"
        ],

        tips: [
            "인기 관광지 입장권을 미리 예약하세요.",
            "Book popular attraction tickets in advance.",
            "Алдартай газруудын тасалбарыг урьдчилан захиалаарай."
        ]
    },

    {
        city: ["로마", "Rome", "Ром"],
        country: ["이탈리아", "Italy", "Итали"],
        image: "rome",

        description: [
            "역사적인 건축물과 음식",
            "Historic architecture and food",
            "Түүхэн барилга, амттай хоол"
        ],

        attractions: [
            "콜로세움, 트레비 분수, 판테온",
            "Colosseum, Trevi Fountain, Pantheon",
            "Колизей, Треви усан оргилуур, Пантеон"
        ],

        season: [
            "4월 ~ 6월, 9월 ~ 10월",
            "April to June, September to October",
            "4–6 болон 9–10 дугаар сар"
        ],

        tips: [
            "도보 여행을 위해 편한 신발을 준비하세요.",
            "Bring comfortable shoes for walking.",
            "Алхаж аялахад эвтэйхэн гутал бэлдээрэй."
        ]
    },

    {
        city: ["런던", "London", "Лондон"],
        country: ["영국", "United Kingdom", "Их Британи"],
        image: "london",

        description: [
            "유명한 관광지와 박물관",
            "Landmarks and museums",
            "Алдартай газрууд, музей"
        ],

        attractions: [
            "빅벤, 타워브리지, 대영박물관",
            "Big Ben, Tower Bridge, British Museum",
            "Биг Бен, Тауэрын гүүр, Британийн музей"
        ],

        season: [
            "5월 ~ 9월",
            "May to September",
            "5–9 дүгээр сар"
        ],

        tips: [
            "날씨 변화에 대비해 작은 우산을 준비하세요.",
            "Carry a small umbrella for changing weather.",
            "Цаг агаарын өөрчлөлтөд зориулж шүхэр авч яваарай."
        ]
    },

    {
        city: ["뉴욕", "New York", "Нью-Йорк"],
        country: ["미국", "United States", "Америк"],
        image: "newyork",

        description: [
            "도시 야경과 다양한 문화",
            "City lights and diverse culture",
            "Хотын гэрэл, олон төрлийн соёл"
        ],

        attractions: [
            "타임스퀘어, 센트럴파크, 자유의 여신상",
            "Times Square, Central Park, Statue of Liberty",
            "Таймс талбай, Сентрал парк, Эрх чөлөөний хөшөө"
        ],

        season: [
            "4월 ~ 6월, 9월 ~ 10월",
            "April to June, September to October",
            "4–6 болон 9–10 дугаар сар"
        ],

        tips: [
            "지하철을 이용하면 이동 시간을 줄일 수 있습니다.",
            "Use the subway to get around efficiently.",
            "Метро ашиглавал цаг хэмнэх боломжтой."
        ]
    },

    {
        city: ["시드니", "Sydney", "Сидней"],
        country: ["호주", "Australia", "Австрали"],
        image: "sydney",

        description: [
            "아름다운 항구와 해변",
            "Harbour views and beaches",
            "Боомт, үзэсгэлэнт далайн эрэг"
        ],

        attractions: [
            "오페라하우스, 본다이 비치, 하버브리지",
            "Opera House, Bondi Beach, Harbour Bridge",
            "Дуурийн театр, Бондай эрэг, Боомтын гүүр"
        ],

        season: [
            "9월 ~ 11월, 3월 ~ 5월",
            "September to November, March to May",
            "9–11 болон 3–5 дугаар сар"
        ],

        tips: [
            "햇빛이 강하므로 자외선 차단제를 사용하세요.",
            "Use sunscreen because the sun can be strong.",
            "Нарны туяа хүчтэй тул нарны тос хэрэглээрэй."
        ]
    },

    {
        city: ["두바이", "Dubai", "Дубай"],
        country: ["아랍에미리트", "UAE", "Арабын Нэгдсэн Эмират"],
        image: "dubai",

        description: [
            "현대적인 건축물과 사막",
            "Modern buildings and desert",
            "Орчин үеийн барилга, цөл"
        ],

        attractions: [
            "부르즈 할리파, 두바이몰, 사막 사파리",
            "Burj Khalifa, Dubai Mall, Desert Safari",
            "Бурж Халифа, Дубай молл, Цөлийн аялал"
        ],

        season: [
            "11월 ~ 3월",
            "November to March",
            "11–3 дугаар сар"
        ],

        tips: [
            "충분한 물을 준비하고 현지 문화를 존중하세요.",
            "Stay hydrated and respect local customs.",
            "Ус сайн ууж, нутгийн ёс заншлыг хүндлээрэй."
        ]
    },

    {
        city: ["울란바토르", "Ulaanbaatar", "Улаанбаатар"],
        country: ["몽골", "Mongolia", "Монгол"],
        image: "ulaanbaatar",

        description: [
            "몽골의 문화와 자연",
            "Mongolian culture and nature",
            "Монголын соёл, байгаль"
        ],

        attractions: [
            "수흐바타르 광장, 간단사원, 테를지 국립공원",
            "Sukhbaatar Square, Gandan Monastery, Terelj National Park",
            "Сүхбаатарын талбай, Гандан хийд, Тэрэлж"
        ],

        season: [
            "6월 ~ 8월",
            "June to August",
            "6–8 дугаар сар"
        ],

        tips: [
            "여름에도 밤에는 추울 수 있으니 따뜻한 옷을 준비하세요.",
            "Bring warm clothing for cool summer nights.",
            "Зуны шөнө сэрүүхэн байдаг тул дулаан хувцас бэлдээрэй."
        ]
    },

    {
        city: ["푸켓", "Phuket", "Пукет"],
        country: ["태국", "Thailand", "Тайланд"],
        image: "phuket",

        description: [
            "열대 해변과 휴양",
            "Tropical beaches and relaxation",
            "Халуун орны далайн эрэг"
        ],

        attractions: [
            "파통 비치, 카타 비치, 푸켓 올드타운",
            "Patong Beach, Kata Beach, Phuket Old Town",
            "Патонг эрэг, Ката эрэг, Пукетийн хуучин хот"
        ],

        season: [
            "11월 ~ 4월",
            "November to April",
            "11–4 дүгээр сар"
        ],

        tips: [
            "해변의 안전 표지판을 확인하고 수영하세요.",
            "Check beach safety flags before swimming.",
            "Усанд сэлэхээс өмнө аюулгүй байдлын тэмдэг шалгаарай."
        ]
    },

    {
        city: ["상하이", "Shanghai", "Шанхай"],
        country: ["중국", "China", "Хятад"],
        image: "shanghai",

        description: [
            "화려한 야경과 현대적인 도시",
            "Beautiful skyline and modern city",
            "Гоёмсог шөнийн үзэмж, орчин үеийн хот"
        ],

        attractions: [
            "와이탄, 동방명주, 예원",
            "The Bund, Oriental Pearl Tower, Yu Garden",
            "Бунд, Дорнын сувд цамхаг, Юй цэцэрлэг"
        ],

        season: [
            "3월 ~ 5월, 9월 ~ 11월",
            "March to May, September to November",
            "3–5 болон 9–11 дүгээр сар"
        ],

        tips: [
            "여행 전에 현지 결제 수단을 준비하세요.",
            "Prepare local payment methods before your trip.",
            "Аяллын өмнө төлбөрийн хэрэгслээ бэлдээрэй."
        ]
    },

    {
        city: ["홍콩", "Hong Kong", "Хонконг"],
        country: ["홍콩", "Hong Kong", "Хонконг"],
        image: "hongkong",

        description: [
            "아름다운 야경과 쇼핑 명소",
            "Amazing skyline and shopping",
            "Үзэсгэлэнт шөнийн хот, худалдааны газрууд"
        ],

        attractions: [
            "빅토리아 피크, 스타페리, 침사추이",
            "Victoria Peak, Star Ferry, Tsim Sha Tsui",
            "Виктория оргил, Стар гатлага онгоц, Цим Ша Цуй"
        ],

        season: [
            "10월 ~ 12월",
            "October to December",
            "10–12 дугаар сар"
        ],

        tips: [
            "옥토퍼스 카드를 이용하면 교통이 편리합니다.",
            "Use an Octopus card for convenient transport.",
            "Octopus карт ашиглавал тээврээр зорчиход хялбар."
        ]
    }
];


// ===== 현재 언어 및 즐겨찾기 =====

let currentLanguage =
    localStorage.getItem("language") || "ko";

if (!translations[currentLanguage]) {
    currentLanguage = "ko";
}

let favorites = [];

try {

    const saved = JSON.parse(
        localStorage.getItem("travelFavorites") || "[]"
    );

    if (Array.isArray(saved)) {

        favorites = [...new Set(saved)].filter(id =>
            destinations.some(place => place.image === id)
        );
    }

} catch (error) {

    favorites = [];
}

let favoritesOnly = false;

let selectedPlace = null;


// ===== HTML 요소 =====

const languageSelect =
    document.getElementById("languageSelect");

const searchInput =
    document.getElementById("searchInput");

const destinationList =
    document.getElementById("destinationList");

const noResults =
    document.getElementById("noResults");

const allBtn =
    document.getElementById("allBtn");

const favoritesBtn =
    document.getElementById("favoritesBtn");

const favoritesLink =
    document.getElementById("favoritesLink");

const favoriteCount =
    document.getElementById("favoriteCount");

const destinationTitle =
    document.getElementById("destinationTitle");

const modal =
    document.getElementById("destinationModal");

const modalFavoriteBtn =
    document.getElementById("modalFavoriteBtn");


// ===== 언어 인덱스 =====

function getLanguageIndex() {

    return {
        ko: 0,
        en: 1,
        mn: 2
    }[currentLanguage];
}


// ===== 언어 변경 =====

function changeLanguage(lang) {

    currentLanguage = lang;

    localStorage.setItem("language", lang);

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            if (translations[lang][key]) {

                element.textContent =
                    translations[lang][key];
            }
        });

    searchInput.placeholder =
        translations[lang].placeholder;

    document.getElementById("closeModal")
        .setAttribute(
            "aria-label",
            translations[lang].close
        );

    renderDestinations(searchInput.value);

    if (selectedPlace && modal.open) {

        updateModal();
    }
}


// ===== 즐겨찾기 추가 및 삭제 =====

function toggleFavorite(placeId) {

    if (favorites.includes(placeId)) {

        favorites = favorites.filter(
            id => id !== placeId
        );

    } else {

        favorites.push(placeId);
    }

    localStorage.setItem(
        "travelFavorites",
        JSON.stringify(favorites)
    );

    renderDestinations(searchInput.value);

    if (selectedPlace && modal.open) {

        updateModal();
    }
}


// ===== 전체 / 즐겨찾기 필터 =====

function setFavoritesMode(value) {

    favoritesOnly = value;

    searchInput.value = "";

    renderDestinations();
}


// ===== 여행지 표시 및 검색 =====

function renderDestinations(keyword = "") {

    destinationList.innerHTML = "";

    const query = keyword.trim().toLowerCase();

    const langIndex = getLanguageIndex();

    const t = translations[currentLanguage];

    const filtered = destinations.filter(place => {

        const names = [
            ...place.city,
            ...place.country
        ];

        const matchesSearch = names.some(name =>
            name.toLowerCase().includes(query)
        );

        const matchesFavorite =
            !favoritesOnly ||
            favorites.includes(place.image);

        return matchesSearch && matchesFavorite;
    });

    destinationTitle.textContent = favoritesOnly
        ? t.favorites
        : t.recommended;

    allBtn.classList.toggle(
        "active",
        !favoritesOnly
    );

    favoritesBtn.classList.toggle(
        "active",
        favoritesOnly
    );

    allBtn.setAttribute(
        "aria-pressed",
        String(!favoritesOnly)
    );

    favoritesBtn.setAttribute(
        "aria-pressed",
        String(favoritesOnly)
    );

    favoriteCount.textContent = favorites.length;

    filtered.forEach(place => {

        const card = document.createElement("div");

        card.className = "card";

        // 여행지 이미지

        const img = document.createElement("img");

        img.src =
            "images/" + place.image + ".jpeg";

        img.alt = place.city[langIndex];

        img.loading = "lazy";

        img.addEventListener("click", function() {

            openDetails(place);
        });

        // 즐겨찾기 버튼

        const heartBtn =
            document.createElement("button");

        heartBtn.className = "favorite-btn";

        const isFavorite =
            favorites.includes(place.image);

        heartBtn.textContent =
            isFavorite ? "♥" : "♡";

        heartBtn.classList.toggle(
            "saved",
            isFavorite
        );

        heartBtn.title = isFavorite
            ? t.removeFavorite
            : t.addFavorite;

        heartBtn.setAttribute(
            "aria-label",
            heartBtn.title
        );

        heartBtn.setAttribute(
            "aria-pressed",
            String(isFavorite)
        );

        heartBtn.addEventListener(
            "click",
            function() {

                toggleFavorite(place.image);
            }
        );

        // 카드 내용

        const content =
            document.createElement("div");

        content.className = "card-content";

        const title =
            document.createElement("h3");

        title.textContent =
            place.city[langIndex] + ", " +
            place.country[langIndex];

        const description =
            document.createElement("p");

        description.textContent =
            place.description[langIndex];

        // 상세 정보 버튼

        const detailsBtn =
            document.createElement("button");

        detailsBtn.className = "details-btn";

        detailsBtn.textContent = t.details + " →";

        detailsBtn.addEventListener(
            "click",
            function() {

                openDetails(place);
            }
        );

        content.append(
            title,
            description,
            detailsBtn
        );

        card.append(
            img,
            heartBtn,
            content
        );

        destinationList.appendChild(card);
    });

    noResults.hidden = filtered.length > 0;

    noResults.textContent =
        favoritesOnly && favorites.length === 0
            ? t.noFavorites
            : t.noResults;
}


// ===== 여행지 상세 정보 =====

function openDetails(place) {

    selectedPlace = place;

    weatherData = null;

    weatherState = "loading";

    updateModal();

    if (!modal.open) {

        modal.showModal();
    }

    loadWeather(place);
}


function updateModal() {

    if (!selectedPlace) return;

    const place = selectedPlace;

    const index = getLanguageIndex();

    const t = translations[currentLanguage];

    document.getElementById("modalImage").src =
        "images/" + place.image + ".jpeg";

    document.getElementById("modalImage").alt =
        place.city[index];

    document.getElementById("modalTitle").textContent =
        place.city[index] + ", " +
        place.country[index];

    document.getElementById("modalDescription").textContent =
        place.description[index];

    document.getElementById("modalAttractions").textContent =
        place.attractions[index];

    document.getElementById("modalSeason").textContent =
        place.season[index];

    document.getElementById("modalTips").textContent =
        place.tips[index];

    const isFavorite =
        favorites.includes(place.image);

    modalFavoriteBtn.textContent = isFavorite
        ? t.removeFavorite
        : t.addFavorite;

    modalFavoriteBtn.classList.toggle(
        "saved",
        isFavorite
    );

    // 여행 계획 자동 입력

    const params = new URLSearchParams({
        country: place.country[index],
        city: place.city[index]
    });

    document.querySelector(".modal-plan-btn").href =
        "planner.html?" + params.toString();

    // 날씨 정보 표시

    renderWeather();
}


// ===== 상세 정보 닫기 =====

function closeDetails() {

    modal.close();
}

document.getElementById("closeModal")
    .addEventListener("click", closeDetails);

modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        closeDetails();
    }
});

modal.addEventListener("close", function() {

    selectedPlace = null;

    weatherRequest++;

    weatherData = null;
});

modalFavoriteBtn.addEventListener(
    "click",
    function() {

        if (selectedPlace) {

            toggleFavorite(selectedPlace.image);
        }
    }
);


// ===== 이벤트 설정 =====

languageSelect.addEventListener(
    "change",
    function() {

        changeLanguage(this.value);
    }
);

document.getElementById("searchBtn")
    .addEventListener("click", function() {

        renderDestinations(searchInput.value);
    });

searchInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            renderDestinations(searchInput.value);
        }
    }
);

allBtn.addEventListener("click", function() {

    setFavoritesMode(false);
});

favoritesBtn.addEventListener("click", function() {

    setFavoritesMode(true);
});

favoritesLink.addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        setFavoritesMode(true);

        document.getElementById("destinations")
            .scrollIntoView({
                behavior: "smooth"
            });
    }
);


// ===== 서버에서 여행지 목록 가져오기 =====

async function checkServerDestinations() {

    try {

        const response = await fetch(
            "/api/destinations"
        );

        if (!response.ok) {

            throw new Error("Server error");
        }

        const data = await response.json();

        console.log(
            "서버에서 가져온 여행지:",
            data
        );

        console.log(
            "총 여행지 수:",
            data.length
        );

    } catch (error) {

        console.error(
            "여행지 정보를 불러오지 못했습니다.",
            error
        );
    }
}


// ===== 날씨 정보 언어 설정 =====

const weatherText = {

    ko: [
        "현재 날씨",
        "날씨를 불러오는 중...",
        "날씨를 불러올 수 없습니다.",
        "체감온도",
        "습도",
        "풍속",
        "7일 예보",
        "맑음",
        "구름",
        "안개",
        "비",
        "눈",
        "뇌우",
        "알 수 없음"
    ],

    en: [
        "Current Weather",
        "Loading weather...",
        "Unable to load weather.",
        "Feels like",
        "Humidity",
        "Wind",
        "7-Day Forecast",
        "Clear",
        "Cloudy",
        "Fog",
        "Rain",
        "Snow",
        "Thunderstorm",
        "Unknown"
    ],

    mn: [
        "Одоогийн цаг агаар",
        "Мэдээлэл уншиж байна...",
        "Цаг агаарын мэдээлэл авах боломжгүй.",
        "Мэдрэгдэх хэм",
        "Чийгшил",
        "Салхи",
        "7 хоногийн төлөв",
        "Цэлмэг",
        "Үүлтэй",
        "Манантай",
        "Бороотой",
        "Цастай",
        "Аянгатай",
        "Тодорхойгүй"
    ]
};


// ===== 날씨 기본 설정 =====

let weatherData = null;

let weatherState = "loading";

let weatherRequest = 0;


// ===== 날씨 상태 및 아이콘 =====

function weatherCondition(code) {

    const t = weatherText[currentLanguage];

    // 맑음

    if (code === 0) {

        return "☀️ " + t[7];
    }

    // 구름

    if ([1, 2, 3].includes(code)) {

        return "☁️ " + t[8];
    }

    // 안개

    if ([45, 48].includes(code)) {

        return "🌫️ " + t[9];
    }

    // 비

    if ([
        51, 53, 55,
        56, 57,
        61, 63, 65,
        66, 67,
        80, 81, 82
    ].includes(code)) {

        return "🌧️ " + t[10];
    }

    // 눈

    if ([
        71, 73, 75,
        77, 85, 86
    ].includes(code)) {

        return "❄️ " + t[11];
    }

    // 뇌우

    if ([95, 96, 99].includes(code)) {

        return "⛈️ " + t[12];
    }

    return t[13];
}


// ===== 서버에서 날씨 데이터 가져오기 =====

// ===== 여행지 좌표 =====

const weatherCoordinates = {
    danang: [16.0544, 108.2022],
    bangkok: [13.7563, 100.5018],
    tokyo: [35.6762, 139.6503],
    seoul: [37.5665, 126.9780],
    paris: [48.8566, 2.3522],
    rome: [41.9028, 12.4964],
    london: [51.5074, -0.1278],
    newyork: [40.7128, -74.0060],
    sydney: [-33.8688, 151.2093],
    dubai: [25.2048, 55.2708],
    ulaanbaatar: [47.8864, 106.9057],
    phuket: [7.8804, 98.3923],
    shanghai: [31.2304, 121.4737],
    hongkong: [22.3193, 114.1694]
};

// ===== 브라우저 날씨 캐시 =====

const browserWeatherCache = new Map();

// ===== 날씨 데이터 확인 =====

function isValidWeather(data) {
    return data &&
        data.current &&
        data.daily &&
        Array.isArray(data.daily.time) &&
        Array.isArray(data.daily.weather_code) &&
        Array.isArray(data.daily.temperature_2m_min) &&
        Array.isArray(data.daily.temperature_2m_max);
}

// ===== Open-Meteo 직접 연결 =====

async function fetchDirectWeather(place) {

    const coordinates = weatherCoordinates[place.image];

    if (!coordinates) {
        throw new Error("City coordinates not found");
    }

    const [latitude, longitude] = coordinates;

    const params = new URLSearchParams({

        latitude: latitude,
        longitude: longitude,

        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "weather_code",
            "wind_speed_10m"
        ].join(","),

        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min"
        ].join(","),

        timezone: "auto",
        forecast_days: "7",
        temperature_unit: "celsius",
        wind_speed_unit: "kmh"
    });

    const url =
        "https://api.open-meteo.com/v1/forecast?" +
        params.toString();

    const response = await fetch(url, {
        signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
        throw new Error(
            `Open-Meteo error: ${response.status}`
        );
    }

    const data = await response.json();

    if (!isValidWeather(data)) {
        throw new Error("Invalid weather data");
    }

    return {
        success: true,
        city: place.image,
        timezone: data.timezone,
        current: data.current,
        daily: data.daily
    };
}

// ===== 서버 및 브라우저 날씨 API =====

async function loadWeather(place) {

    const request = ++weatherRequest;

    weatherData = null;
    weatherState = "loading";

    renderWeather();

    try {

        let data;

        const cached =
            browserWeatherCache.get(place.image);

        // 10분 동안 저장된 날씨 데이터 사용

        if (
            cached &&
            Date.now() - cached.savedAt < 600000
        ) {

            data = cached.data;

        } else {

            try {

                // 서버 API 우선 사용

                const response = await fetch(
                    `/api/weather/${place.image}`,
                    {
                        signal: AbortSignal.timeout(15000)
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        `Server API error: ${response.status}`
                    );
                }

                data = await response.json();

                if (
                    !data.success ||
                    !isValidWeather(data)
                ) {
                    throw new Error("Invalid server weather data");
                }

                console.log("Weather source: Server API");

            } catch (serverError) {

                // 다른 여행지를 선택한 경우 중단

                if (
                    request !== weatherRequest ||
                    selectedPlace !== place
                ) {
                    return;
                }

                // 서버 오류 시 브라우저에서 직접 요청

                console.warn(
                    "Server weather API failed. Using fallback.",
                    serverError
                );

                data = await fetchDirectWeather(place);

                console.log(
                    "Weather source: Direct Open-Meteo API"
                );
            }

            browserWeatherCache.set(place.image, {
                savedAt: Date.now(),
                data: data
            });
        }

        // 다른 여행지를 선택한 경우 중단

        if (
            request !== weatherRequest ||
            selectedPlace !== place
        ) {
            return;
        }

        weatherData = data;
        weatherState = "success";

    } catch (error) {

        console.error("Weather API error:", error);

        if (
            request !== weatherRequest ||
            selectedPlace !== place
        ) {
            return;
        }

        weatherState = "error";
    }

    renderWeather();
}


// ===== 날씨 정보 화면 표시 =====

function renderWeather() {

    const t = weatherText[currentLanguage];

    const title =
        document.getElementById("weatherTitle");

    const content =
        document.getElementById("weatherContent");

    if (!title || !content) return;

    title.textContent = t[0];

    content.replaceChildren();

    // HTML 요소 생성 함수

    function add(parent, tag, text, className) {

        const element =
            document.createElement(tag);

        element.textContent = text;

        if (className) {

            element.className = className;
        }

        parent.appendChild(element);

        return element;
    }

    // 로딩 및 오류 메시지

    if (
        weatherState !== "success" ||
        !weatherData
    ) {

        add(
            content,
            "p",
            weatherState === "error"
                ? t[2]
                : t[1]
        );

        return;
    }

    const current = weatherData.current;

    const daily = weatherData.daily;

    // 현재 온도

    add(
        content,
        "strong",
        `${current.temperature_2m}°C`,
        "weather-temp"
    );

    // 현재 날씨 상태

    add(
        content,
        "p",
        weatherCondition(current.weather_code)
    );

    // 체감온도, 습도, 풍속

    const stats = add(
        content,
        "div",
        "",
        "weather-stats"
    );

    add(
        stats,
        "span",
        `🌡️ ${t[3]}: ${current.apparent_temperature}°C`
    );

    add(
        stats,
        "span",
        `💧 ${t[4]}: ${current.relative_humidity_2m}%`
    );

    add(
        stats,
        "span",
        `💨 ${t[5]}: ${current.wind_speed_10m} km/h`
    );

    // 7일 날씨 예보

    add(
        content,
        "h4",
        t[6]
    );

    const days = add(
        content,
        "div",
        "",
        "weather-days"
    );

    daily.time.forEach((date, index) => {

        const day = add(
            days,
            "div",
            "",
            "weather-day"
        );

        // 날짜

        add(
            day,
            "strong",
            date.slice(5)
        );

        // 날씨 상태

        add(
            day,
            "span",
            weatherCondition(
                daily.weather_code[index]
            )
        );

        // 최저 및 최고 온도

        add(
            day,
            "span",
            `${daily.temperature_2m_min[index]}° / ${daily.temperature_2m_max[index]}°C`
        );
    });
}


// ===== 초기 실행 =====

languageSelect.value = currentLanguage;

changeLanguage(currentLanguage);

checkServerDestinations();