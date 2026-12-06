
// ===== 관리자 페이지 언어 설정 =====

const adminTranslations = {

    ko: {
        home: "홈",
        dashboard: "관리자 페이지",
        adminTitle: "관리자 대시보드",
        logout: "로그아웃",
        serverStatus: "서버 상태",
        totalUsers: "전체 사용자",
        totalDestinations: "전체 여행지",
        userManagement: "사용자 정보",
        destinationManagement: "여행지 정보",
        number: "번호",
        username: "아이디",
        role: "권한",
        city: "도시",
        country: "국가",
        admin: "관리자",
        user: "일반 사용자",
        online: "정상 작동",
        offline: "연결 실패",
        welcome: "님, 환영합니다!",
        error: "데이터를 불러오지 못했습니다.",
        logoutError: "로그아웃에 실패했습니다."
    },

    en: {
        home: "Home",
        dashboard: "Admin Dashboard",
        adminTitle: "Administrator Dashboard",
        logout: "Logout",
        serverStatus: "Server Status",
        totalUsers: "Total Users",
        totalDestinations: "Total Destinations",
        userManagement: "User Information",
        destinationManagement: "Destination Information",
        number: "No.",
        username: "Username",
        role: "Role",
        city: "City",
        country: "Country",
        admin: "Administrator",
        user: "User",
        online: "Online",
        offline: "Offline",
        welcome: ", welcome!",
        error: "Unable to load data.",
        logoutError: "Logout failed."
    },

    mn: {
        home: "Нүүр",
        dashboard: "Админы хуудас",
        adminTitle: "Админы удирдлагын самбар",
        logout: "Гарах",
        serverStatus: "Серверийн төлөв",
        totalUsers: "Нийт хэрэглэгч",
        totalDestinations: "Нийт аяллын газар",
        userManagement: "Хэрэглэгчийн мэдээлэл",
        destinationManagement: "Аяллын газрын мэдээлэл",
        number: "Дугаар",
        username: "Хэрэглэгчийн нэр",
        role: "Эрх",
        city: "Хот",
        country: "Улс",
        admin: "Админ",
        user: "Хэрэглэгч",
        online: "Хэвийн ажиллаж байна",
        offline: "Холболтгүй",
        welcome: ", тавтай морил!",
        error: "Мэдээлэл татаж чадсангүй.",
        logoutError: "Гарах үйлдэл амжилтгүй."
    }
};


// ===== 기본 설정 =====

let language = localStorage.getItem("language") || "ko";

if (!adminTranslations[language]) {
    language = "ko";
}

let adminData = null;
let serverOnline = false;

const languageSelect =
    document.getElementById("languageSelect");

const adminMessage =
    document.getElementById("adminMessage");

const logoutButton =
    document.getElementById("logoutButton");


// ===== 번역 함수 =====

function t(key) {

    return adminTranslations[language][key] || key;
}


// ===== 언어 변경 =====

function changeLanguage(lang) {

    if (!adminTranslations[lang]) return;

    language = lang;

    localStorage.setItem("language", lang);

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            element.textContent = t(key);
        });

    adminMessage.textContent = "";

    renderServerStatus();

    if (adminData) {
        renderAdminData();
    }
}


// ===== 서버 상태 표시 =====

function renderServerStatus() {

    const status =
        document.getElementById("serverStatus");

    status.textContent =
        serverOnline ? t("online") : t("offline");

    status.style.color =
        serverOnline ? "#279e99" : "#e74c5c";
}


// ===== 서버 상태 확인 =====

async function checkServerStatus() {

    try {

        const response = await fetch("/api/status", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Server status error");
        }

        const data = await response.json();

        serverOnline = data.success === true;

    } catch (error) {

        console.error("Server status error:", error);

        serverOnline = false;
    }

    renderServerStatus();
}


// ===== 관리자 데이터 불러오기 =====

async function loadAdminData() {

    try {

        const response = await fetch("/api/admin", {

            credentials: "same-origin",

            cache: "no-store"
        });

        // 관리자 권한이 없는 경우

        if (
            response.status === 401 ||
            response.status === 403
        ) {

            window.location.replace("/login.html");

            return;
        }

        if (!response.ok) {

            throw new Error("Admin API request failed");
        }

        const data = await response.json();

        if (!data.success) {

            throw new Error("Invalid admin data");
        }

        adminData = data;

        renderAdminData();

    } catch (error) {

        console.error("Admin data error:", error);

        adminMessage.style.color = "#e74c5c";

        adminMessage.textContent = t("error");
    }
}


// ===== 관리자 정보 화면 표시 =====

function renderAdminData() {

    if (!adminData) return;

    document.getElementById("adminWelcome")
        .textContent =
            adminData.username + t("welcome");

    document.getElementById("userCount")
        .textContent = adminData.userCount;

    document.getElementById("destinationCount")
        .textContent = adminData.destinationCount;

    renderUsers();

    renderDestinations();
}


// ===== 테이블 셀 생성 =====

function createCell(value) {

    const td = document.createElement("td");

    td.textContent = value;

    return td;
}


// ===== 사용자 목록 표시 =====

function renderUsers() {

    const tableBody =
        document.getElementById("userTableBody");

    tableBody.replaceChildren();

    adminData.users.forEach((user, index) => {

        const row = document.createElement("tr");

        row.appendChild(
            createCell(index + 1)
        );

        row.appendChild(
            createCell(user.username)
        );

        const roleCell = document.createElement("td");

        const roleBadge = document.createElement("span");

        roleBadge.className =
            user.role === "admin"
                ? "role-badge role-admin"
                : "role-badge role-user";

        roleBadge.textContent =
            user.role === "admin"
                ? t("admin")
                : t("user");

        roleCell.appendChild(roleBadge);

        row.appendChild(roleCell);

        tableBody.appendChild(row);
    });
}


// ===== 여행지 목록 표시 =====

function renderDestinations() {

    const tableBody =
        document.getElementById("destinationTableBody");

    tableBody.replaceChildren();

    adminData.destinations.forEach(
        (destination, index) => {

            const row = document.createElement("tr");

            row.appendChild(
                createCell(index + 1)
            );

            row.appendChild(
                createCell(destination.city)
            );

            row.appendChild(
                createCell(destination.country)
            );

            tableBody.appendChild(row);
        }
    );
}


// ===== 로그아웃 기능 =====

async function logout() {

    logoutButton.disabled = true;

    try {

        const response = await fetch("/api/logout", {

            method: "POST",

            credentials: "same-origin"
        });

        if (!response.ok) {

            throw new Error("Logout request failed");
        }

        const data = await response.json();

        if (!data.success) {

            throw new Error("Logout failed");
        }

        window.location.replace("/login.html");

    } catch (error) {

        console.error("Logout error:", error);

        adminMessage.style.color = "#e74c5c";

        adminMessage.textContent = t("logoutError");

    } finally {

        logoutButton.disabled = false;
    }
}


// ===== 이벤트 설정 =====

languageSelect.addEventListener("change", function() {

    changeLanguage(this.value);
});

logoutButton.addEventListener("click", logout);


// ===== 초기 실행 =====

languageSelect.value = language;

changeLanguage(language);

loadAdminData();

checkServerStatus();
