
// ===== 언어 설정 =====

const translations = {
    ko: {
        home: "홈",
        planner: "여행 일정",
        budget: "예산 관리",
        packing: "여행 준비물",
        title: "🧳 여행 준비물 체크리스트",
        subtitle: "여행에 필요한 물건을 준비해 보세요!",
        progress: "준비 진행률",
        addTitle: "준비물 추가",
        placeholder: "준비물을 입력하세요",
        documents: "서류",
        clothing: "의류",
        electronics: "전자기기",
        personal: "개인용품",
        other: "기타",
        add: "+ 추가",
        remove: "삭제",
        reset: "체크 초기화",
        completed: "준비 완료",
        empty: "준비물이 없습니다."
    },

    en: {
        home: "Home",
        planner: "My Planner",
        budget: "Budget",
        packing: "Packing List",
        title: "🧳 Travel Packing List",
        subtitle: "Get ready for your next adventure!",
        progress: "Packing Progress",
        addTitle: "Add New Item",
        placeholder: "Enter an item",
        documents: "Documents",
        clothing: "Clothing",
        electronics: "Electronics",
        personal: "Personal Care",
        other: "Other",
        add: "+ Add",
        remove: "Delete",
        reset: "Reset Checklist",
        completed: "items packed",
        empty: "No items yet."
    },

    mn: {
        home: "Нүүр",
        planner: "Аяллын төлөвлөгөө",
        budget: "Төсөв",
        packing: "Аяллын бэлтгэл",
        title: "🧳 Аяллын бэлтгэлийн жагсаалт",
        subtitle: "Аялалд хэрэгтэй зүйлсээ бэлдээрэй!",
        progress: "Бэлтгэлийн явц",
        addTitle: "Шинэ зүйл нэмэх",
        placeholder: "Бэлтгэх зүйлээ оруулна уу",
        documents: "Бичиг баримт",
        clothing: "Хувцас",
        electronics: "Цахилгаан хэрэгсэл",
        personal: "Хувийн хэрэглээ",
        other: "Бусад",
        add: "+ Нэмэх",
        remove: "Устгах",
        reset: "Чагтыг арилгах",
        completed: "зүйл бэлдсэн",
        empty: "Жагсаалт хоосон байна."
    }
};


// ===== 기본 준비물 =====

const defaultItems = [
    {
        id: 1,
        name: {
            ko: "여권",
            en: "Passport",
            mn: "Гадаад паспорт"
        },
        category: "documents",
        done: false
    },
    {
        id: 2,
        name: {
            ko: "항공권",
            en: "Flight tickets",
            mn: "Онгоцны тасалбар"
        },
        category: "documents",
        done: false
    },
    {
        id: 3,
        name: {
            ko: "호텔 예약 확인서",
            en: "Hotel reservation",
            mn: "Зочид буудлын захиалга"
        },
        category: "documents",
        done: false
    },
    {
        id: 4,
        name: {
            ko: "티셔츠",
            en: "T-shirts",
            mn: "Футболк"
        },
        category: "clothing",
        done: false
    },
    {
        id: 5,
        name: {
            ko: "속옷",
            en: "Underwear",
            mn: "Дотуур хувцас"
        },
        category: "clothing",
        done: false
    },
    {
        id: 6,
        name: {
            ko: "수영복",
            en: "Swimsuit",
            mn: "Усны хувцас"
        },
        category: "clothing",
        done: false
    },
    {
        id: 7,
        name: {
            ko: "휴대폰 충전기",
            en: "Phone charger",
            mn: "Утасны цэнэглэгч"
        },
        category: "electronics",
        done: false
    },
    {
        id: 8,
        name: {
            ko: "보조 배터리",
            en: "Power bank",
            mn: "Зөөврийн цэнэглэгч"
        },
        category: "electronics",
        done: false
    },
    {
        id: 9,
        name: {
            ko: "이어폰",
            en: "Earphones",
            mn: "Чихэвч"
        },
        category: "electronics",
        done: false
    },
    {
        id: 10,
        name: {
            ko: "선크림",
            en: "Sunscreen",
            mn: "Нарны тос"
        },
        category: "personal",
        done: false
    },
    {
        id: 11,
        name: {
            ko: "칫솔과 치약",
            en: "Toothbrush and toothpaste",
            mn: "Шүдний сойз, оо"
        },
        category: "personal",
        done: false
    },
    {
        id: 12,
        name: {
            ko: "상비약",
            en: "Personal medication",
            mn: "Хэрэглэдэг эм"
        },
        category: "personal",
        done: false
    },
    {
        id: 13,
        name: {
            ko: "선글라스",
            en: "Sunglasses",
            mn: "Нарны шил"
        },
        category: "other",
        done: false
    },
    {
        id: 14,
        name: {
            ko: "여행용 가방",
            en: "Travel bag",
            mn: "Аяллын цүнх"
        },
        category: "other",
        done: false
    }
];


// ===== 카테고리 =====

const categories = [
    { key: "documents", icon: "📄" },
    { key: "clothing", icon: "👕" },
    { key: "electronics", icon: "🔌" },
    { key: "personal", icon: "🧴" },
    { key: "other", icon: "🎒" }
];


// ===== 저장된 데이터 불러오기 =====

let currentLanguage =
    localStorage.getItem("language") || "ko";

if (!translations[currentLanguage]) {
    currentLanguage = "ko";
}

let items;

try {
    const saved = JSON.parse(
        localStorage.getItem("travelPackingList")
    );

    items = Array.isArray(saved)
        ? saved
        : defaultItems;

} catch (error) {
    items = defaultItems;
}


// ===== HTML 요소 =====

const languageSelect =
    document.getElementById("languageSelect");

const packingList =
    document.getElementById("packingList");

const itemInput =
    document.getElementById("itemInput");

const categorySelect =
    document.getElementById("categorySelect");


// ===== 자동 저장 =====

function saveItems() {

    localStorage.setItem(
        "travelPackingList",
        JSON.stringify(items)
    );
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

    itemInput.placeholder =
        translations[lang].placeholder;

    renderItems();
}


// ===== 준비 진행률 =====

function updateProgress() {

    const total = items.length;

    const completed = items.filter(
        item => item.done
    ).length;

    const percent = total === 0
        ? 0
        : Math.round(completed / total * 100);

    document.getElementById("progressPercent")
        .textContent = percent + "%";

    document.getElementById("progressFill")
        .style.width = percent + "%";

    document.getElementById("progressText")
        .textContent =
            completed + " / " + total + " " +
            translations[currentLanguage].completed;
}


// ===== 준비물 목록 표시 =====

function renderItems() {

    packingList.innerHTML = "";

    const t = translations[currentLanguage];

    if (items.length === 0) {

        const message = document.createElement("p");

        message.className = "packing-empty";
        message.textContent = t.empty;

        packingList.appendChild(message);
    }

    categories.forEach(category => {

        const categoryItems = items.filter(
            item => item.category === category.key
        );

        if (categoryItems.length === 0) return;

        const section = document.createElement("section");

        section.className = "packing-category";

        const title = document.createElement("h3");

        title.textContent =
            category.icon + " " + t[category.key];

        section.appendChild(title);

        categoryItems.forEach(item => {

            const row = document.createElement("div");

            row.className = "packing-item";

            if (item.done) {
                row.classList.add("completed");
            }

            const label = document.createElement("label");

            label.className = "packing-label";

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";
            checkbox.checked = item.done;

            checkbox.addEventListener("change", function() {

                item.done = this.checked;

                row.classList.toggle("completed", item.done);

                saveItems();
                updateProgress();
            });

            const name = document.createElement("span");

            name.textContent =
                typeof item.name === "string"
                    ? item.name
                    : item.name[currentLanguage];

            label.append(checkbox, name);

            const deleteBtn = document.createElement("button");

            deleteBtn.className = "packing-delete";

            deleteBtn.textContent = "×";

            deleteBtn.title = t.remove;

            deleteBtn.setAttribute("aria-label", t.remove);

            deleteBtn.addEventListener("click", function() {

                items = items.filter(
                    current => current.id !== item.id
                );

                saveItems();
                renderItems();
            });

            row.append(label, deleteBtn);

            section.appendChild(row);
        });

        packingList.appendChild(section);
    });

    updateProgress();
}


// ===== 새로운 준비물 추가 =====

document.getElementById("packingForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = itemInput.value.trim();

        if (!name) return;

        items.push({
            id: Date.now(),
            name: name,
            category: categorySelect.value,
            done: false
        });

        itemInput.value = "";

        saveItems();

        renderItems();

        itemInput.focus();
    });


// ===== 체크 초기화 =====

document.getElementById("resetBtn")
    .addEventListener("click", function() {

        items.forEach(item => {
            item.done = false;
        });

        saveItems();
        renderItems();
    });


// ===== 언어 선택 =====

languageSelect.addEventListener("change", function() {

    changeLanguage(this.value);
});


// ===== 초기 실행 =====

languageSelect.value = currentLanguage;

changeLanguage(currentLanguage);

saveItems();
