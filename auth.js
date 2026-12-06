
// ===== 로그인 메뉴 언어 설정 =====

const authTranslations = {

    ko: {
        login: "로그인",
        logout: "로그아웃",
        admin: "관리자",
        logoutError: "로그아웃에 실패했습니다."
    },

    en: {
        login: "Login",
        logout: "Logout",
        admin: "Admin",
        logoutError: "Logout failed."
    },

    mn: {
        login: "Нэвтрэх",
        logout: "Гарах",
        admin: "Админ",
        logoutError: "Гарах үйлдэл амжилтгүй."
    }
};


// ===== 현재 언어 확인 =====

function getAuthLanguage() {

    const lang =
        localStorage.getItem("language") || "ko";

    return authTranslations[lang] ? lang : "ko";
}

function authText(key) {

    return authTranslations[getAuthLanguage()][key];
}


// ===== 사용자 로그인 상태 =====

let currentUser = null;


// ===== 메뉴 생성 =====

function createAuthMenu() {

    const navList = document.querySelector("nav ul");

    if (!navList) return;

    const oldMenu =
        document.getElementById("authMenu");

    if (oldMenu) {
        oldMenu.remove();
    }

    const menu = document.createElement("li");

    menu.id = "authMenu";

    menu.className = "auth-menu";

    // 로그인하지 않은 사용자

    if (!currentUser) {

        const loginLink =
            document.createElement("a");

        loginLink.href = "/login.html";

        loginLink.className = "nav-login";

        loginLink.textContent = authText("login");

        menu.appendChild(loginLink);

    } else {

        // 로그인한 사용자 이름

        const username =
            document.createElement("span");

        username.className = "nav-username";

        username.textContent =
            "👤 " + currentUser.username;

        menu.appendChild(username);


        // 관리자 메뉴

        if (currentUser.role === "admin") {

            const adminLink =
                document.createElement("a");

            adminLink.href = "/admin";

            adminLink.className = "nav-admin";

            adminLink.textContent = authText("admin");

            menu.appendChild(adminLink);
        }


        // 로그아웃 버튼

        const logoutButton =
            document.createElement("button");

        logoutButton.type = "button";

        logoutButton.className = "nav-logout";

        logoutButton.textContent =
            authText("logout");

        logoutButton.addEventListener(
            "click",
            authLogout
        );

        menu.appendChild(logoutButton);
    }

    navList.appendChild(menu);
}


// ===== 로그인 상태 확인 =====

async function checkLoginStatus() {

    try {

        const response = await fetch("/api/user", {

            credentials: "same-origin",

            cache: "no-store"
        });

        if (!response.ok) {

            throw new Error("User API error");
        }

        const data = await response.json();

        currentUser =
            data.loggedIn ? data.user : null;

    } catch (error) {

        console.error("Login status error:", error);

        currentUser = null;
    }

    createAuthMenu();
}


// ===== 로그아웃 기능 =====

async function authLogout() {

    const button =
        document.querySelector(".nav-logout");

    if (button) {
        button.disabled = true;
    }

    try {

        const response = await fetch("/api/logout", {

            method: "POST",

            credentials: "same-origin"
        });

        if (!response.ok) {

            throw new Error("Logout failed");
        }

        const data = await response.json();

        if (!data.success) {

            throw new Error("Logout failed");
        }

        currentUser = null;

        window.location.replace("/index.html");

    } catch (error) {

        console.error("Logout error:", error);

        alert(authText("logoutError"));

    } finally {

        if (button) {
            button.disabled = false;
        }
    }
}


// ===== 언어 변경 감지 =====

function setupAuthLanguage() {

    const languageSelect =
        document.getElementById("languageSelect");

    if (languageSelect) {

        languageSelect.addEventListener(
            "change",
            () => {
                setTimeout(createAuthMenu, 0);
            }
        );
    }
}


// ===== 초기 실행 =====

function initializeAuth() {

    setupAuthLanguage();

    checkLoginStatus();
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeAuth
    );

} else {

    initializeAuth();
}
