
// ===== 언어 설정 =====

const plannerTranslations = {

    ko: {
        home: "홈",
        planner: "여행 일정",
        budget: "예산 관리",
        packing: "여행 준비물",
        title: "나의 여행 일정",
        subtitle: "여행 정보와 일정을 관리해 보세요.",
        tripInfo: "여행 정보",
        country: "국가",
        city: "도시",
        start: "출발 날짜",
        end: "귀국 날짜",
        saveTrip: "여행 정보 저장",
        schedule: "일정 추가",
        date: "날짜",
        time: "시간",
        activity: "활동",
        add: "일정 추가",
        mySchedule: "나의 여행 일정표",
        edit: "수정",
        delete: "삭제",
        empty: "등록된 일정이 없습니다.",
        saved: "저장되었습니다.",
        invalidDate: "날짜를 확인해 주세요.",
        dateRange: "여행 기간 내의 날짜를 선택하세요.",
        editPrompt: "활동 내용을 수정하세요.",
        confirmDelete: "이 일정을 삭제하시겠습니까?",

        countdownTitle: "여행 D-Day",
        destination: "여행지",
        duration: "여행 기간",
        departure: "출발일",
        selectDate: "여행 날짜를 선택하세요.",
        daysLeft: "여행까지 {n}일 남았습니다!",
        today: "오늘은 여행 출발일입니다!",
        traveling: "즐거운 여행 되세요!",
        finished: "여행이 종료되었습니다.",
        completed: "여행 완료",
        inProgress: "여행 중",
        days: "일",

        autoFilled: "선택한 여행지가 자동으로 입력되었습니다.",
        required: "여행 정보를 모두 입력해 주세요.",
        confirmReplace: "기존 여행 정보와 일정을 새 여행으로 변경하시겠습니까?"
    },

    en: {
        home: "Home",
        planner: "My Planner",
        budget: "Budget",
        packing: "Packing List",
        title: "My Travel Planner",
        subtitle: "Manage your trip and daily activities.",
        tripInfo: "Trip Information",
        country: "Country",
        city: "City",
        start: "Departure Date",
        end: "Return Date",
        saveTrip: "Save Trip",
        schedule: "Add Activity",
        date: "Date",
        time: "Time",
        activity: "Activity",
        add: "Add Activity",
        mySchedule: "My Itinerary",
        edit: "Edit",
        delete: "Delete",
        empty: "No activities yet.",
        saved: "Saved successfully.",
        invalidDate: "Please check the dates.",
        dateRange: "Choose a date within your trip.",
        editPrompt: "Edit the activity.",
        confirmDelete: "Delete this activity?",

        countdownTitle: "Trip Countdown",
        destination: "Destination",
        duration: "Trip Duration",
        departure: "Departure",
        selectDate: "Select your travel dates.",
        daysLeft: "{n} days until your trip!",
        today: "Your adventure starts today!",
        traveling: "Enjoy your trip!",
        finished: "Your trip has ended.",
        completed: "Trip Completed",
        inProgress: "Traveling",
        days: "days",

        autoFilled: "Your selected destination has been automatically entered.",
        required: "Please complete all trip information.",
        confirmReplace: "Replace your existing trip and itinerary with a new trip?"
    },

    mn: {
        home: "Нүүр",
        planner: "Аяллын төлөвлөгөө",
        budget: "Төсөв",
        packing: "Аяллын бэлтгэл",
        title: "Миний аяллын төлөвлөгөө",
        subtitle: "Аяллын мэдээлэл болон хуваариа удирдаарай.",
        tripInfo: "Аяллын мэдээлэл",
        country: "Улс",
        city: "Хот",
        start: "Явах өдөр",
        end: "Буцах өдөр",
        saveTrip: "Аяллаа хадгалах",
        schedule: "Хуваарь нэмэх",
        date: "Огноо",
        time: "Цаг",
        activity: "Хийх зүйл",
        add: "Нэмэх",
        mySchedule: "Миний аяллын хуваарь",
        edit: "Засах",
        delete: "Устгах",
        empty: "Одоогоор хуваарь байхгүй.",
        saved: "Амжилттай хадгаллаа.",
        invalidDate: "Огноогоо шалгана уу.",
        dateRange: "Аяллын хугацаанд багтах өдөр сонгоно уу.",
        editPrompt: "Хийх зүйлээ засаарай.",
        confirmDelete: "Энэ хуваарийг устгах уу?",

        countdownTitle: "Аяллын хоног тоологч",
        destination: "Аялах газар",
        duration: "Аяллын хугацаа",
        departure: "Явах өдөр",
        selectDate: "Аяллын огноогоо сонгоно уу.",
        daysLeft: "Аялал эхлэхэд {n} хоног үлдлээ!",
        today: "Өнөөдөр аялал эхэлнэ!",
        traveling: "Сайхан аялаарай!",
        finished: "Аялал дууссан байна.",
        completed: "Аялал дууссан",
        inProgress: "Аялж байна",
        days: "хоног",

        autoFilled: "Сонгосон аяллын газар автоматаар бөглөгдлөө.",
        required: "Аяллын мэдээллээ бүрэн оруулна уу.",
        confirmReplace: "Өмнөх аяллын мэдээлэл болон хуваарийг шинэ аяллаар солих уу?"
    }
};


// ===== 저장된 데이터 불러오기 =====

let language =
    localStorage.getItem("language") || "ko";

if (!plannerTranslations[language]) {
    language = "ko";
}

let trip = null;

let activities = [];

try {

    trip = JSON.parse(
        localStorage.getItem("travelTrip") || "null"
    );

    activities = JSON.parse(
        localStorage.getItem("travelActivities") || "[]"
    );

    if (!Array.isArray(activities)) {
        activities = [];
    }

} catch (error) {

    console.error("Data loading error:", error);

    trip = null;

    activities = [];
}

const languageSelect =
    document.getElementById("languageSelect");

let autoFilled = false;


// ===== 번역 함수 =====

function t(key) {

    return plannerTranslations[language][key];
}


// ===== 언어 변경 =====

function changePlannerLanguage(lang) {

    if (!plannerTranslations[lang]) return;

    language = lang;

    localStorage.setItem("language", lang);

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            if (t(key)) {

                element.textContent = t(key);
            }
        });

    const labels = {

        plannerTitle: "title",
        plannerSubtitle: "subtitle",
        tripInfoTitle: "tripInfo",
        countryLabel: "country",
        cityLabel: "city",
        startLabel: "start",
        endLabel: "end",
        saveTripBtn: "saveTrip",
        scheduleTitle: "schedule",
        activityDateLabel: "date",
        activityTimeLabel: "time",
        activityLabel: "activity",
        addActivityBtn: "add",
        myScheduleTitle: "mySchedule"
    };

    Object.entries(labels).forEach(([id, key]) => {

        document.getElementById(id).textContent =
            t(key);
    });

    renderSchedule();

    updateCountdown();

    updateAutoFillMessage();
}


// ===== 데이터 저장 =====

function saveData() {

    localStorage.setItem(
        "travelTrip",
        JSON.stringify(trip)
    );

    localStorage.setItem(
        "travelActivities",
        JSON.stringify(activities)
    );
}


// ===== 여행 정보 불러오기 =====

function loadTrip() {

    if (!trip) return;

    document.getElementById("country").value =
        trip.country;

    document.getElementById("city").value =
        trip.city;

    document.getElementById("startDate").value =
        trip.start;

    document.getElementById("endDate").value =
        trip.end;
}


// ===== 여행지 자동 입력 =====

function autoFillDestination() {

    // URL에서 국가와 도시 정보 가져오기

    const params =
        new URLSearchParams(window.location.search);

    const country = params.get("country");

    const city = params.get("city");

    if (
        !country ||
        !city ||
        !country.trim() ||
        !city.trim()
    ) {
        return;
    }

    // 선택한 여행지 자동 입력

    document.getElementById("country").value =
        country.trim();

    document.getElementById("city").value =
        city.trim();

    // 기존 여행지와 다른 경우 날짜 초기화

    if (
        trip &&
        (
            trip.country !== country.trim() ||
            trip.city !== city.trim()
        )
    ) {

        document.getElementById("startDate").value =
            "";

        document.getElementById("endDate").value =
            "";
    }

    autoFilled = true;

    updateAutoFillMessage();

    updateCountdown();
}


// ===== 자동 입력 안내 메시지 =====

function updateAutoFillMessage() {

    let message =
        document.getElementById("autoFillMessage");

    if (!autoFilled) {

        if (message) {
            message.remove();
        }

        return;
    }

    if (!message) {

        message = document.createElement("p");

        message.id = "autoFillMessage";

        message.style.background = "#e8f8f5";

        message.style.color = "#279e99";

        message.style.padding = "14px";

        message.style.borderRadius = "12px";

        message.style.marginBottom = "18px";

        message.style.fontSize = "14px";

        message.style.fontWeight = "600";

        message.setAttribute("role", "status");

        const form =
            document.getElementById("tripForm");

        form.prepend(message);
    }

    message.textContent =
        "✓ " + t("autoFilled");
}


// ===== 날짜 계산 =====

function getDateNumber(dateString) {

    const [year, month, day] =
        dateString.split("-").map(Number);

    return Date.UTC(year, month - 1, day);
}


// ===== 여행 D-Day 계산 =====

function updateCountdown() {

    const number =
        document.getElementById("countdownNumber");

    const message =
        document.getElementById("countdownMessage");

    const destination =
        document.getElementById("countdownDestination");

    const duration =
        document.getElementById("tripDuration");

    const departure =
        document.getElementById("departureDisplay");

    const country =
        document.getElementById("country").value.trim();

    const city =
        document.getElementById("city").value.trim();

    const startValue =
        document.getElementById("startDate").value;

    const endValue =
        document.getElementById("endDate").value;

    destination.textContent =
        [city, country].filter(Boolean).join(", ") || "—";

    departure.textContent =
        startValue || "—";

    // 날짜를 선택하지 않은 경우

    if (!startValue || !endValue) {

        number.textContent = "D-?";

        message.textContent = t("selectDate");

        duration.textContent = "—";

        return;
    }

    // 날짜 오류 확인

    if (endValue < startValue) {

        number.textContent = "D-?";

        message.textContent = t("invalidDate");

        duration.textContent = "—";

        return;
    }

    const now = new Date();

    const today = Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    const start = getDateNumber(startValue);

    const end = getDateNumber(endValue);

    const oneDay = 1000 * 60 * 60 * 24;

    const remainingDays =
        Math.round((start - today) / oneDay);

    const totalDays =
        Math.round((end - start) / oneDay) + 1;

    duration.textContent =
        language === "ko"
            ? totalDays + t("days")
            : totalDays + " " + t("days");

    // 여행 시작 전

    if (remainingDays > 0) {

        number.textContent =
            "D-" + remainingDays;

        message.textContent =
            t("daysLeft").replace("{n}", remainingDays);
    }

    // 출발 당일

    else if (remainingDays === 0) {

        number.textContent = "D-DAY";

        message.textContent = t("today");
    }

    // 여행 중

    else if (today <= end) {

        number.textContent = t("inProgress");

        message.textContent = t("traveling");
    }

    // 여행 종료

    else {

        number.textContent = t("completed");

        message.textContent = t("finished");
    }
}


// ===== 여행 정보 저장 =====

document.getElementById("tripForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        const country =
            document.getElementById("country").value.trim();

        const city =
            document.getElementById("city").value.trim();

        const start =
            document.getElementById("startDate").value;

        const end =
            document.getElementById("endDate").value;

        // 필수 정보 확인

        if (!country || !city || !start || !end) {

            alert(t("required"));

            return;
        }

        // 날짜 확인

        if (end < start) {

            alert(t("invalidDate"));

            return;
        }

        // 기존 여행지 변경 확인

        const destinationChanged =
            trip &&
            (
                trip.country !== country ||
                trip.city !== city
            );

        const invalidActivities =
            activities.some(item =>
                item.date < start ||
                item.date > end
            );

        if (
            trip &&
            (
                destinationChanged ||
                invalidActivities
            )
        ) {

            if (!confirm(t("confirmReplace"))) {

                return;
            }

            if (destinationChanged) {

                activities = [];

            } else {

                activities = activities.filter(item =>
                    item.date >= start &&
                    item.date <= end
                );
            }
        }

        // 여행 정보 저장

        trip = {
            country,
            city,
            start,
            end
        };

        saveData();

        autoFilled = false;

        updateAutoFillMessage();

        // URL의 자동 입력 정보 제거

        const url = new URL(window.location.href);

        url.searchParams.delete("country");

        url.searchParams.delete("city");

        window.history.replaceState(
            {},
            "",
            url.pathname + url.search + url.hash
        );

        renderSchedule();

        updateCountdown();

        alert(t("saved"));
    });


// ===== 일정 추가 =====

document.getElementById("activityForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        const date =
            document.getElementById("activityDate").value;

        const time =
            document.getElementById("activityTime").value;

        const activity =
            document.getElementById("activity").value.trim();

        // 여행 정보 저장 여부 확인

        if (
            !trip ||
            autoFilled ||
            document.getElementById("country").value.trim() !== trip.country ||
            document.getElementById("city").value.trim() !== trip.city ||
            document.getElementById("startDate").value !== trip.start ||
            document.getElementById("endDate").value !== trip.end
        ) {

            alert(t("saveTrip"));

            return;
        }

        // 여행 기간 확인

        if (
            !date ||
            date < trip.start ||
            date > trip.end
        ) {

            alert(t("dateRange"));

            return;
        }

        if (!activity || !time) return;

        activities.push({

            id: Date.now().toString() +
                Math.random().toString(36).slice(2),

            date,
            time,
            activity
        });

        saveData();

        renderSchedule();

        document.getElementById("activityForm").reset();
    });


// ===== 일정 수정 =====

function editActivity(id) {

    const item =
        activities.find(a => a.id === id);

    if (!item) return;

    const newText = prompt(

        t("editPrompt"),

        item.activity
    );

    if (
        newText !== null &&
        newText.trim()
    ) {

        item.activity = newText.trim();

        saveData();

        renderSchedule();
    }
}


// ===== 일정 삭제 =====

function deleteActivity(id) {

    if (!confirm(t("confirmDelete"))) return;

    activities =
        activities.filter(a => a.id !== id);

    saveData();

    renderSchedule();
}


// ===== 일정표 표시 =====

function renderSchedule() {

    const summary =
        document.getElementById("tripSummary");

    const list =
        document.getElementById("scheduleList");

    summary.innerHTML = "";

    list.innerHTML = "";

    // 저장된 여행 정보 표시

    if (trip) {

        const heading =
            document.createElement("h4");

        heading.textContent =
            `${trip.city}, ${trip.country}`;

        const dates =
            document.createElement("p");

        dates.textContent =
            `${trip.start} ~ ${trip.end}`;

        summary.append(heading, dates);
    }

    // 일정이 없는 경우

    if (activities.length === 0) {

        list.textContent = t("empty");

        return;
    }

    // 날짜 및 시간 순서로 정렬

    const sorted = [...activities].sort((a, b) =>

        a.date.localeCompare(b.date) ||

        a.time.localeCompare(b.time)
    );

    let currentDate = "";

    sorted.forEach(item => {

        // 날짜별 일정 구분

        if (item.date !== currentDate) {

            currentDate = item.date;

            const dayHeading =
                document.createElement("h4");

            dayHeading.className = "day-heading";

            dayHeading.textContent = currentDate;

            list.appendChild(dayHeading);
        }

        // 일정 항목 생성

        const row =
            document.createElement("div");

        row.className = "activity-row";

        const description =
            document.createElement("span");

        description.textContent =
            `${item.time} — ${item.activity}`;

        const buttons =
            document.createElement("div");

        buttons.className = "activity-buttons";

        // 수정 버튼

        const editBtn =
            document.createElement("button");

        editBtn.textContent = t("edit");

        editBtn.addEventListener("click", () =>

            editActivity(item.id)
        );

        // 삭제 버튼

        const deleteBtn =
            document.createElement("button");

        deleteBtn.textContent = t("delete");

        deleteBtn.addEventListener("click", () =>

            deleteActivity(item.id)
        );

        buttons.append(editBtn, deleteBtn);

        row.append(description, buttons);

        list.appendChild(row);
    });
}


// ===== 실시간 D-Day 업데이트 =====

["country", "city", "startDate", "endDate"]
    .forEach(id => {

        document.getElementById(id)
            .addEventListener(
                "input",
                updateCountdown
            );
    });


// ===== 언어 선택 이벤트 =====

languageSelect.addEventListener(
    "change",
    function() {

        changePlannerLanguage(this.value);
    }
);


// ===== 초기 실행 =====

languageSelect.value = language;

// 저장된 여행 정보 불러오기

loadTrip();

// 선택한 여행지 자동 입력

autoFillDestination();

// 언어 및 화면 설정

changePlannerLanguage(language);

updateCountdown();


// ===== 1분마다 날짜 확인 =====

setInterval(updateCountdown, 60000);
