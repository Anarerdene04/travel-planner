
// ===== 3개 언어 설정 =====

const loginTranslations = {

    ko: {
        home: "홈",
        planner: "여행 일정",
        budget: "예산 관리",
        packing: "여행 준비물",
        loginTitle: "로그인",
        loginSubtitle: "나만의 여행을 시작해 보세요.",
        username: "아이디",
        password: "비밀번호",
        login: "로그인",
        backHome: "← 홈으로 돌아가기",
        success: "로그인되었습니다.",
        invalid: "아이디 또는 비밀번호가 올바르지 않습니다.",
        error: "서버 연결에 실패했습니다.",
        loading: "로그인 중..."
    },

    en: {
        home: "Home",
        planner: "My Planner",
        budget: "Budget",
        packing: "Packing List",
        loginTitle: "Login",
        loginSubtitle: "Start your perfect trip.",
        username: "Username",
        password: "Password",
        login: "Login",
        backHome: "← Back to Home",
        success: "Login successful.",
        invalid: "Incorrect username or password.",
        error: "Unable to connect to the server.",
        loading: "Logging in..."
    },

    mn: {
        home: "Нүүр",
        planner: "Аяллын төлөвлөгөө",
        budget: "Төсөв",
        packing: "Аяллын бэлтгэл",
        loginTitle: "Нэвтрэх",
        loginSubtitle: "Өөрийн аяллаа эхлүүлээрэй.",
        username: "Хэрэглэгчийн нэр",
        password: "Нууц үг",
        login: "Нэвтрэх",
        backHome: "← Нүүр хуудас руу буцах",
        success: "Амжилттай нэвтэрлээ.",
        invalid: "Нэр эсвэл нууц үг буруу байна.",
        error: "Сервертэй холбогдож чадсангүй.",
        loading: "Нэвтэрч байна..."
    }
};


// ===== 기본 설정 =====

let language = localStorage.getItem("language") || "ko";

if (!loginTranslations[language]) {
    language = "ko";
}

const languageSelect =
    document.getElementById("languageSelect");

const loginForm =
    document.getElementById("loginForm");

const loginMessage =
    document.getElementById("loginMessage");

const loginButton =
    document.getElementById("loginButton");


// ===== 번역 함수 =====

function t(key) {
    return loginTranslations[language][key] || key;
}


// ===== 언어 변경 =====

function changeLanguage(lang) {

    if (!loginTranslations[lang]) return;

    language = lang;

    localStorage.setItem("language", lang);

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {

            const key = element.dataset.i18n;

            element.textContent = t(key);
        });

    loginMessage.textContent = "";
}


// ===== 로그인 기능 =====

loginForm.addEventListener("submit", async event => {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    loginButton.disabled = true;

    loginMessage.style.color = "#279e99";

    loginMessage.textContent = t("loading");

    try {

        const response = await fetch("/api/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "same-origin",

            body: JSON.stringify({
                username,
                password
            })
        });

        if (response.status === 401) {

            loginMessage.style.color = "#e74c5c";

            loginMessage.textContent = t("invalid");

            return;
        }

        if (!response.ok) {
            throw new Error("Login request failed");
        }

        const data = await response.json();

        if (!data.success) {
            throw new Error("Login failed");
        }

        loginMessage.style.color = "#279e99";

        loginMessage.textContent = t("success");

        // 사용자 권한에 따라 페이지 이동

        if (data.role === "admin") {

            window.location.href = "/admin";

        } else {

            window.location.href = "index.html";
        }

    } catch (error) {

        console.error("Login error:", error);

        loginMessage.style.color = "#e74c5c";

        loginMessage.textContent = t("error");

    } finally {

        loginButton.disabled = false;
    }
});


// ===== 언어 변경 이벤트 =====

languageSelect.addEventListener("change", function() {

    changeLanguage(this.value);
});


// ===== 초기 실행 =====

languageSelect.value = language;

changeLanguage(language);
