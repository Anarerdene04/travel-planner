
// ===== 3개 언어 설정 =====

const budgetTranslations = {

    ko: {
        home: "홈",
        planner: "여행 일정",
        budget: "예산 관리",
        packing: "여행 준비물",

        title: "여행 예산 관리",
        subtitle: "여행 경비를 입력하고 예산을 관리해 보세요.",
        expenseTitle: "여행 경비 입력",

        currency: "통화 선택",
        flight: "항공권",
        hotel: "숙박비",
        food: "식비",
        transport: "교통비",
        other: "기타 비용",

        save: "예산 저장",
        summary: "예산 요약",
        total: "총지출",
        saved: "예산이 저장되었습니다.",

        limit: "총예산 한도",
        remaining: "남은 예산",
        usage: "예산 사용률",
        chartTitle: "지출 분석",
        expenseDetails: "상세 지출 내역",

        setLimit: "총예산 한도를 설정해 주세요.",
        withinBudget: "예산 범위 내에서 사용 중입니다.",
        nearLimit: "예산 한도에 가까워지고 있습니다.",
        exceeded: "예산을 초과했습니다!",
        reached: "예산을 모두 사용했습니다.",
        noExpenses: "지출 내역을 입력해 주세요.",

        exchangeLoading: "환율을 불러오는 중입니다...",
        exchangeError: "환율을 불러올 수 없습니다. 다시 시도해 주세요.",
        exchangeUpdated: "환율 업데이트",
        exchangeConverted: "환율이 적용되었습니다.",
        exchangeHint: "통화를 변경하면 현재 환율이 적용됩니다.",
        saveError: "예산을 저장할 수 없습니다."
    },

    en: {
        home: "Home",
        planner: "My Planner",
        budget: "Budget",
        packing: "Packing List",

        title: "Travel Budget",
        subtitle: "Manage your travel expenses and budget.",
        expenseTitle: "Travel Expenses",

        currency: "Select Currency",
        flight: "Flights",
        hotel: "Accommodation",
        food: "Food",
        transport: "Transportation",
        other: "Other Expenses",

        save: "Save Budget",
        summary: "Budget Summary",
        total: "Total Expenses",
        saved: "Budget saved successfully.",

        limit: "Budget Limit",
        remaining: "Remaining Budget",
        usage: "Budget Usage",
        chartTitle: "Expense Breakdown",
        expenseDetails: "Expense Details",

        setLimit: "Please set your budget limit.",
        withinBudget: "You are within your budget.",
        nearLimit: "You are approaching your budget limit.",
        exceeded: "Budget exceeded!",
        reached: "You have reached your budget limit.",
        noExpenses: "Enter your travel expenses.",

        exchangeLoading: "Loading exchange rates...",
        exchangeError: "Unable to load exchange rates. Please try again.",
        exchangeUpdated: "Rates updated",
        exchangeConverted: "Currency converted successfully.",
        exchangeHint: "Change currency to apply current exchange rates.",
        saveError: "Unable to save your budget."
    },

    mn: {
        home: "Нүүр",
        planner: "Аяллын төлөвлөгөө",
        budget: "Төсөв",
        packing: "Аяллын бэлтгэл",

        title: "Аяллын төсөв",
        subtitle: "Аяллын зардал болон төсвөө удирдаарай.",
        expenseTitle: "Аяллын зардал",

        currency: "Валют сонгох",
        flight: "Онгоцны билет",
        hotel: "Буудал",
        food: "Хоол",
        transport: "Тээвэр",
        other: "Бусад зардал",

        save: "Төсөв хадгалах",
        summary: "Төсвийн хураангуй",
        total: "Нийт зардал",
        saved: "Төсөв амжилттай хадгалагдлаа.",

        limit: "Нийт төсвийн хязгаар",
        remaining: "Үлдсэн төсөв",
        usage: "Төсвийн ашиглалт",
        chartTitle: "Зардлын задаргаа",
        expenseDetails: "Зардлын дэлгэрэнгүй",

        setLimit: "Нийт төсвийн хязгаараа оруулна уу.",
        withinBudget: "Төсвийн хязгаарт багтаж байна.",
        nearLimit: "Төсвийн хязгаарт ойртож байна.",
        exceeded: "Төсөв хэтэрсэн байна!",
        reached: "Төсвөө бүрэн ашигласан байна.",
        noExpenses: "Аяллын зардлаа оруулна уу.",

        exchangeLoading: "Валютын ханш уншиж байна...",
        exchangeError: "Ханш авах боломжгүй байна. Дахин оролдоно уу.",
        exchangeUpdated: "Ханш шинэчлэгдсэн",
        exchangeConverted: "Валют амжилттай хөрвүүлэгдлээ.",
        exchangeHint: "Валют солиход шинэчлэгдсэн ханшаар хөрвүүлнэ.",
        saveError: "Төсөв хадгалах боломжгүй байна."
    }
};


// ===== 통화 정보 =====

const currencyInfo = {
    KRW: { symbol: "₩", decimals: 0 },
    USD: { symbol: "$", decimals: 2 },
    MNT: { symbol: "₮", decimals: 0 },
    JPY: { symbol: "¥", decimals: 0 },
    CNY: { symbol: "¥", decimals: 2 },
    VND: { symbol: "₫", decimals: 0 },
    THB: { symbol: "฿", decimals: 2 },
    EUR: { symbol: "€", decimals: 2 }
};


// ===== 지출 항목 =====

const expenseKeys = [
    "flight",
    "hotel",
    "food",
    "transport",
    "other"
];

const budgetFields = [
    "budgetLimit",
    ...expenseKeys
];


// ===== 그래프 색상 =====

const expenseColors = {
    flight: "#ff7866",
    hotel: "#39bdb8",
    food: "#ffcd91",
    transport: "#ffb4ce",
    other: "#929fdb"
};


// ===== 기본 설정 =====

let language =
    localStorage.getItem("language") || "ko";

if (!budgetTranslations[language]) {
    language = "ko";
}

const languageSelect =
    document.getElementById("languageSelect");

const currencySelect =
    document.getElementById("currency");

const saveMessage =
    document.getElementById("saveMessage");

const exchangeRate =
    document.getElementById("exchangeRate");

const exchangeUpdated =
    document.getElementById("exchangeUpdated");

const saveButton =
    document.getElementById("saveBudgetBtn");

let previousCurrency = currencySelect.value;

let isConverting = false;

let lastExchange = null;

let exchangeState = "hint";


// ===== 번역 함수 =====

function t(key) {
    return budgetTranslations[language][key] || key;
}


// ===== 통화 표시 =====

function formatMoney(amount) {

    const code = previousCurrency;

    const info = currencyInfo[code];

    const formatted = Math.abs(amount).toLocaleString(
        "en-US",
        {
            minimumFractionDigits: info.decimals,
            maximumFractionDigits: info.decimals
        }
    );

    const sign = amount < 0 ? "-" : "";

    return sign + info.symbol + formatted + " " + code;
}


// ===== 입력값 확인 =====

function getAmount(key) {

    const input = document.getElementById(key);

    const value = Number(input.value);

    if (!Number.isFinite(value) || value < 0) {
        return 0;
    }

    return value;
}


// ===== 예산 계산 =====

function calculateBudget() {

    const limit = getAmount("budgetLimit");

    const amounts = {};

    let total = 0;

    expenseKeys.forEach(key => {

        amounts[key] = getAmount(key);

        total += amounts[key];
    });

    const remaining = limit - total;

    // 총예산 한도
    document.getElementById("limitAmount").textContent =
        limit > 0 ? formatMoney(limit) : "—";

    // 총지출
    document.getElementById("totalAmount").textContent =
        formatMoney(total);

    // 남은 예산
    const remainingElement =
        document.getElementById("remainingAmount");

    remainingElement.textContent =
        limit > 0 ? formatMoney(remaining) : "—";

    remainingElement.style.color =
        limit > 0 && remaining < 0
            ? "#e74c5c"
            : "#279e99";

    // 예산 사용률
    const percent =
        limit > 0 ? (total / limit) * 100 : 0;

    document.getElementById("budgetPercent").textContent =
        limit > 0 ? percent.toFixed(1) + "%" : "—";

    const progressFill =
        document.getElementById("budgetProgressFill");

    progressFill.style.width =
        Math.min(percent, 100) + "%";

    // 예산 상태
    const status =
        document.getElementById("budgetStatus");

    status.className = "";

    const tolerance =
        Math.max(1, limit) * 0.000000001;

    if (limit <= 0) {

        status.textContent = t("setLimit");

        status.classList.add("budget-neutral");

        progressFill.style.background = "#39bdb8";

    } else if (total - limit > tolerance) {

        status.textContent = "⚠ " + t("exceeded");

        status.classList.add("budget-danger");

        progressFill.style.background = "#e74c5c";

    } else if (Math.abs(total - limit) <= tolerance) {

        status.textContent = "⚠ " + t("reached");

        status.classList.add("budget-warning");

        progressFill.style.background = "#ffae42";

    } else if (percent >= 80) {

        status.textContent = "⚠ " + t("nearLimit");

        status.classList.add("budget-warning");

        progressFill.style.background = "#ffae42";

    } else {

        status.textContent = "✓ " + t("withinBudget");

        status.classList.add("budget-success");

        progressFill.style.background = "#39bdb8";
    }

    renderBudgetChart(amounts, total);

    renderExpenseSummary(amounts, total);
}


// ===== 도넛 그래프 =====

function renderBudgetChart(amounts, total) {

    const chart =
        document.getElementById("budgetChart");

    const legend =
        document.getElementById("chartLegend");

    document.getElementById("chartTotal").textContent =
        formatMoney(total);

    legend.innerHTML = "";

    chart.setAttribute("role", "img");

    // 지출이 없는 경우
    if (total === 0) {

        chart.style.background = "#e9edf2";

        chart.setAttribute("aria-label", t("noExpenses"));

        const empty = document.createElement("p");

        empty.textContent = t("noExpenses");

        empty.className = "chart-empty";

        legend.appendChild(empty);

        return;
    }

    let currentPercent = 0;

    const gradientParts = [];

    const chartDescriptions = [];

    expenseKeys.forEach(key => {

        const amount = amounts[key];

        const percent = (amount / total) * 100;

        const start = currentPercent;

        const end = Math.min(100, start + percent);

        if (amount > 0) {

            gradientParts.push(
                `${expenseColors[key]} ${start}% ${end}%`
            );
        }

        currentPercent = end;

        // 그래프 범례
        const row = document.createElement("div");

        row.className = "chart-legend-row";

        const dot = document.createElement("span");

        dot.className = "chart-color-dot";

        dot.style.background = expenseColors[key];

        const name = document.createElement("span");

        name.className = "chart-category";

        name.textContent = t(key);

        const value = document.createElement("strong");

        value.textContent = percent.toFixed(1) + "%";

        row.append(dot, name, value);

        legend.appendChild(row);

        chartDescriptions.push(
            `${t(key)}: ${percent.toFixed(1)}%`
        );
    });

    chart.style.background =
        `conic-gradient(${gradientParts.join(", ")})`;

    chart.setAttribute(
        "aria-label",
        chartDescriptions.join(", ")
    );
}


// ===== 상세 지출 내역 =====

function renderExpenseSummary(amounts, total) {

    const summary =
        document.getElementById("expenseSummary");

    summary.innerHTML = "";

    expenseKeys.forEach(key => {

        const amount = amounts[key];

        const percent =
            total > 0 ? (amount / total) * 100 : 0;

        const item = document.createElement("div");

        item.className = "expense-detail-item";

        const row = document.createElement("div");

        row.className = "expense-detail-row";

        const name = document.createElement("span");

        name.textContent = t(key);

        const value = document.createElement("strong");

        value.textContent = formatMoney(amount);

        row.append(name, value);

        const track = document.createElement("div");

        track.className = "expense-detail-track";

        const fill = document.createElement("div");

        fill.className = "expense-detail-fill";

        fill.style.width = percent + "%";

        fill.style.background = expenseColors[key];

        track.appendChild(fill);

        item.append(row, track);

        summary.appendChild(item);
    });
}


// ===== 환율 정보 표시 =====

function renderExchangeInfo() {

    exchangeRate.style.color = "#279e99";

    exchangeUpdated.textContent = "";

    if (exchangeState === "loading") {

        exchangeRate.textContent =
            t("exchangeLoading");

        return;
    }

    if (exchangeState === "error") {

        exchangeRate.textContent =
            t("exchangeError");

        exchangeRate.style.color = "#e74c5c";

        return;
    }

    if (!lastExchange) {

        exchangeRate.textContent =
            t("exchangeHint");

        return;
    }

    const locale = {
        ko: "ko-KR",
        en: "en-US",
        mn: "mn-MN"
    }[language];

    exchangeRate.textContent =
        `1 ${lastExchange.from} = ` +
        `${lastExchange.rate.toLocaleString("en-US", {
            maximumFractionDigits: 8
        })} ${lastExchange.to}`;

    const updatedDate =
        new Date(lastExchange.updated);

    if (!Number.isNaN(updatedDate.getTime())) {

        exchangeUpdated.textContent =
            t("exchangeUpdated") + ": " +
            updatedDate.toLocaleString(locale);
    }
}


// ===== 실제 환율 변환 =====

async function convertCurrency() {

    if (isConverting) return;

    const newCurrency = currencySelect.value;

    const oldCurrency = previousCurrency;

    if (newCurrency === oldCurrency) return;

    isConverting = true;

    currencySelect.disabled = true;

    saveButton.disabled = true;

    budgetFields.forEach(key => {

        document.getElementById(key).readOnly = true;
    });

    saveMessage.textContent = "";

    exchangeState = "loading";

    renderExchangeInfo();

    try {

        // 서버에서 환율 데이터 요청
        const response = await fetch(
            `/api/exchange/${oldCurrency}`
        );

        if (!response.ok) {

            throw new Error("Exchange request failed");
        }

        const data = await response.json();

        const rate = data.rates?.[newCurrency];

        if (
            !data.success ||
            !Number.isFinite(rate) ||
            rate <= 0
        ) {

            throw new Error("Invalid exchange rate");
        }

        // 변환된 금액 계산
        const convertedAmounts = {};

        budgetFields.forEach(key => {

            const oldAmount = getAmount(key);

            const converted = oldAmount * rate;

            if (!Number.isFinite(converted)) {

                throw new Error("Invalid converted amount");
            }

            convertedAmounts[key] =
                Number(converted.toFixed(8));
        });

        // 모든 예산 항목 업데이트
        budgetFields.forEach(key => {

            document.getElementById(key).value =
                convertedAmounts[key];
        });

        previousCurrency = newCurrency;

        lastExchange = {
            from: oldCurrency,
            to: newCurrency,
            rate: rate,
            updated: data.updated
        };

        exchangeState = "success";

        renderExchangeInfo();

        calculateBudget();

        saveMessage.textContent =
            "✓ " + t("exchangeConverted");

    } catch (error) {

        console.error("Currency conversion error:", error);

        // 오류 발생 시 이전 통화 복원
        currencySelect.value = oldCurrency;

        exchangeState = "error";

        renderExchangeInfo();

        calculateBudget();

    } finally {

        isConverting = false;

        currencySelect.disabled = false;

        saveButton.disabled = false;

        budgetFields.forEach(key => {

            document.getElementById(key).readOnly = false;
        });
    }
}


// ===== 언어 변경 =====

function changeBudgetLanguage(lang) {

    if (!budgetTranslations[lang]) return;

    language = lang;

    localStorage.setItem("language", lang);

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            if (budgetTranslations[language][key]) {

                element.textContent = t(key);
            }
        });

    const labels = {
        budgetTitle: "title",
        budgetSubtitle: "subtitle",
        expenseTitle: "expenseTitle",
        currencyLabel: "currency",
        budgetLimitLabel: "limit",
        flightLabel: "flight",
        hotelLabel: "hotel",
        foodLabel: "food",
        transportLabel: "transport",
        otherLabel: "other",
        saveBudgetBtn: "save",
        summaryTitle: "summary",
        totalLabel: "total"
    };

    Object.entries(labels).forEach(([id, key]) => {

        document.getElementById(id).textContent = t(key);
    });

    saveMessage.textContent = "";

    calculateBudget();

    renderExchangeInfo();
}


// ===== 예산 저장 =====

function saveBudget() {

    if (isConverting) return;

    const data = {
        currency: previousCurrency,
        budgetLimit: getAmount("budgetLimit"),
        lastExchange: lastExchange
    };

    expenseKeys.forEach(key => {

        data[key] = getAmount(key);
    });

    try {

        localStorage.setItem(
            "travelBudget",
            JSON.stringify(data)
        );

        saveMessage.textContent =
            "✓ " + t("saved");

    } catch (error) {

        console.error(error);

        saveMessage.textContent =
            t("saveError");
    }
}


// ===== 저장된 예산 불러오기 =====

function loadBudget() {

    try {

        const saved = JSON.parse(
            localStorage.getItem("travelBudget") || "null"
        );

        if (!saved) return;

        if (currencyInfo[saved.currency]) {

            currencySelect.value = saved.currency;

            previousCurrency = saved.currency;
        }

        budgetFields.forEach(key => {

            const value = Number(saved[key]);

            document.getElementById(key).value =
                Number.isFinite(value) && value >= 0
                    ? value
                    : 0;
        });

        if (
            saved.lastExchange &&
            saved.lastExchange.to === previousCurrency &&
            currencyInfo[saved.lastExchange.from] &&
            Number.isFinite(saved.lastExchange.rate) &&
            saved.lastExchange.rate > 0
        ) {

            lastExchange = saved.lastExchange;

            exchangeState = "success";
        }

    } catch (error) {

        console.log(
            "저장된 예산을 불러올 수 없습니다."
        );
    }
}


// ===== 입력 시 자동 계산 =====

budgetFields.forEach(key => {

    document.getElementById(key)
        .addEventListener("input", () => {

            saveMessage.textContent = "";

            calculateBudget();
        });
});


// ===== 통화 변경 이벤트 =====

currencySelect.addEventListener(
    "change",
    convertCurrency
);


// ===== 언어 변경 이벤트 =====

languageSelect.addEventListener(
    "change",
    function() {

        changeBudgetLanguage(this.value);
    }
);


// ===== 예산 저장 이벤트 =====

document.getElementById("budgetForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        saveBudget();
    });


// ===== 초기 실행 =====

languageSelect.value = language;

loadBudget();

previousCurrency = currencySelect.value;

changeBudgetLanguage(language);
