
const express = require("express");
const path = require("path");
const session = require("express-session");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;


// ===== 서버 기본 설정 =====

app.disable("x-powered-by");

app.set("trust proxy", 1);

app.use(express.json({ limit: "10kb" }));

app.use((req, res, next) => {

    res.setHeader("X-Content-Type-Options", "nosniff");

    res.setHeader("X-Frame-Options", "DENY");

    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");

    next();
});


// ===== SESSION 설정 =====

app.use(session({

    secret: process.env.SESSION_SECRET ||
        crypto.randomBytes(32).toString("hex"),

    resave: false,

    saveUninitialized: false,

    cookie: {

        httpOnly: true,

        secure: process.env.NODE_ENV === "production",

        sameSite: "lax",

        maxAge: 60 * 60 * 1000
    }
}));


// ===== 비밀번호 암호화 =====

function hashPassword(password, salt) {

    return crypto.scryptSync(password, salt, 64);
}

function createUser(password, role) {

    const salt = crypto.randomBytes(16).toString("hex");

    return {

        salt,

        passwordHash: hashPassword(password, salt),

        role
    };
}


// ===== 기본 사용자 데이터 =====

const users = {

    test: createUser(
        process.env.TEST_PASSWORD || "test1234",
        "user"
    ),

    admin: createUser(
        process.env.ADMIN_PASSWORD ||
        crypto.randomBytes(24).toString("hex"),
        "admin"
    )
};


// ===== 로그인 시도 제한 =====

const loginAttempts = new Map();

const MAX_ATTEMPTS = 10;

const BLOCK_TIME = 5 * 60 * 1000;

function checkLoginAttempts(req, res, next) {

    const ip = req.ip;

    const now = Date.now();

    let record = loginAttempts.get(ip);

    if (!record || now >= record.expiresAt) {

        record = {
            count: 0,
            expiresAt: now + BLOCK_TIME
        };

        loginAttempts.set(ip, record);
    }

    if (record.count >= MAX_ATTEMPTS) {

        return res.status(429).json({

            success: false,

            message: "Too many login attempts"
        });
    }

    record.count++;

    next();
}

const cleanupTimer = setInterval(() => {

    const now = Date.now();

    for (const [ip, record] of loginAttempts) {

        if (now >= record.expiresAt) {

            loginAttempts.delete(ip);
        }
    }

}, 60000);

cleanupTimer.unref();


// ===== 로그인 API =====

app.post(
    "/api/login",
    checkLoginAttempts,
    (req, res) => {

        const { username, password } = req.body || {};

        if (
            typeof username !== "string" ||
            typeof password !== "string" ||
            password.length > 256 ||
            !Object.hasOwn(users, username)
        ) {

            return res.status(401).json({

                success: false,

                message: "Invalid username or password"
            });
        }

        const user = users[username];

        const inputHash =
            hashPassword(password, user.salt);

        if (!crypto.timingSafeEqual(
            inputHash,
            user.passwordHash
        )) {

            return res.status(401).json({

                success: false,

                message: "Invalid username or password"
            });
        }

        req.session.regenerate(error => {

            if (error) {

                return res.status(500).json({

                    success: false,

                    message: "Session error"
                });
            }

            req.session.user = {

                username,

                role: user.role
            };

            req.session.save(error => {

                if (error) {

                    return res.status(500).json({

                        success: false,

                        message: "Session save failed"
                    });
                }

                loginAttempts.delete(req.ip);

                res.json({

                    success: true,

                    username,

                    role: user.role
                });
            });
        });
    }
);


// ===== 로그인 상태 확인 =====

app.get("/api/user", (req, res) => {

    res.set("Cache-Control", "no-store");

    res.json({

        loggedIn: Boolean(req.session.user),

        user: req.session.user || null
    });
});


// ===== 로그아웃 API =====

app.post("/api/logout", (req, res) => {

    req.session.destroy(error => {

        if (error) {

            return res.status(500).json({

                success: false,

                message: "Logout failed"
            });
        }

        res.clearCookie("connect.sid");

        res.json({

            success: true,

            message: "Logout successful"
        });
    });
});


// ===== 관리자 권한 확인 =====

function requireAdmin(req, res, next) {

    if (
        !req.session.user ||
        req.session.user.role !== "admin"
    ) {

        return res.status(403).json({

            success: false,

            message: "Admin access required"
        });
    }

    next();
}


// ===== 관리자 페이지 보호 =====

app.get(
    ["/admin", "/admin.html"],
    (req, res) => {

        res.set("Cache-Control", "no-store");

        if (!req.session.user) {

            return res.redirect("/login.html");
        }

        if (req.session.user.role !== "admin") {

            return res.status(403).send("Access denied");
        }

        res.sendFile(
            path.join(__dirname, "admin.html")
        );
    }
);


// ===== 서버 상태 확인 =====

app.get("/api/status", (req, res) => {

    res.json({

        success: true,

        message: "Travel Planner server is running!"
    });
});


// ===== 기본 여행지 데이터 =====

const destinations = [

    { city: "Da Nang", country: "Vietnam" },

    { city: "Bangkok", country: "Thailand" },

    { city: "Tokyo", country: "Japan" },

    { city: "Seoul", country: "South Korea" },

    { city: "Paris", country: "France" },

    { city: "Rome", country: "Italy" },

    { city: "London", country: "United Kingdom" },

    { city: "New York", country: "United States" },

    { city: "Sydney", country: "Australia" },

    { city: "Dubai", country: "UAE" },

    { city: "Ulaanbaatar", country: "Mongolia" },

    { city: "Phuket", country: "Thailand" },

    { city: "Shanghai", country: "China" },

    { city: "Hong Kong", country: "Hong Kong" }
];


// ===== 여행지 정보 API =====

app.get("/api/destinations", (req, res) => {

    res.json(destinations);
});


// ===== 관리자 정보 API =====

app.get("/api/admin", requireAdmin, (req, res) => {

    res.set("Cache-Control", "no-store");

    res.json({

        success: true,

        username: req.session.user.username,

        role: req.session.user.role,

        userCount: Object.keys(users).length,

        destinationCount: destinations.length,

        users: Object.keys(users).map(username => ({

            username,

            role: users[username].role
        })),

        destinations: destinations
    });
});


// ===== 환율 API =====

const supportedCurrencies = [

    "KRW", "USD", "MNT", "JPY",

    "CNY", "VND", "THB", "EUR"
];

const exchangeCache = {};

app.get("/api/exchange/:base", async (req, res) => {

    const base = req.params.base.toUpperCase();

    if (!supportedCurrencies.includes(base)) {

        return res.status(400).json({

            success: false,

            message: "Unsupported currency"
        });
    }

    try {

        const cached = exchangeCache[base];

        // 1시간 동안 저장된 환율 데이터 사용

        if (
            cached &&
            Date.now() - cached.savedAt < 3600000
        ) {

            return res.json(cached.data);
        }

        const response = await fetch(

            `https://open.er-api.com/v6/latest/${base}`,

            {
                signal: AbortSignal.timeout(10000)
            }
        );

        if (!response.ok) {

            throw new Error(
                "Exchange API request failed"
            );
        }

        const data = await response.json();

        if (data.result !== "success") {

            throw new Error("Exchange API error");
        }

        const rates = {};

        supportedCurrencies.forEach(currency => {

            const rate = data.rates[currency];

            if (!Number.isFinite(rate) || rate <= 0) {

                throw new Error("Invalid exchange rate");
            }

            rates[currency] = rate;
        });

        const result = {

            success: true,

            base: base,

            updated: data.time_last_update_utc,

            rates: rates
        };

        exchangeCache[base] = {

            savedAt: Date.now(),

            data: result
        };

        res.json(result);

    } catch (error) {

        console.error("Exchange rate error:", error);

        res.status(502).json({

            success: false,

            message: "Unable to load exchange rates"
        });
    }
});


// ===== 여행지 좌표 =====

const cityCoordinates = {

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


// ===== 날씨 캐시 =====

const weatherCache = new Map();


// ===== 날씨 API =====

app.get("/api/weather/:city", async (req, res) => {

    const city = req.params.city.toLowerCase();

    if (!Object.hasOwn(cityCoordinates, city)) {

        return res.status(404).json({

            success: false,

            message: "City not found"
        });
    }

    const coordinates = cityCoordinates[city];

    try {

        const cached = weatherCache.get(city);

        // 10분 동안 저장된 날씨 데이터 사용

        if (
            cached &&
            Date.now() - cached.savedAt < 600000
        ) {

            return res.json(cached.data);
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

            const errorBody = await response.text();

            console.error(
                "Open-Meteo HTTP status:",
                response.status
            );

            console.error(
                "Open-Meteo response:",
                errorBody
            );

            throw new Error(

                `Weather API request failed: ${response.status}`
            );
        }

        const data = await response.json();

        if (!data.current || !data.daily) {

            throw new Error("Invalid weather data");
        }

        const result = {

            success: true,

            city: city,

            timezone: data.timezone,

            current: data.current,

            daily: data.daily
        };

        weatherCache.set(city, {

            savedAt: Date.now(),

            data: result
        });

        res.json(result);

    } catch (error) {

        console.error("Weather API error:", error);

        res.status(502).json({

            success: false,

            message: "Unable to load weather data"
        });
    }
});


// ===== 메인 페이지 =====

app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "index.html")
    );
});


// ===== 이미지 파일 제공 =====

app.use(
    "/images",
    express.static(path.join(__dirname, "images"), {

        dotfiles: "deny",

        index: false
    })
);


// ===== 공개 웹사이트 파일 =====

const publicFiles = new Set([

    "index.html",

    "planner.html",

    "budget.html",

    "packing.html",

    "favorites.html",

    "detail.html",

    "destination.html",

    "login.html",

    "style.css",

    "script.js",

    "scripts.js",

    "planner.js",

    "budget.js",

    "packing.js",

    "favorites.js",

    "detail.js",

    "destination.js",

    "login.js",

    "admin.js",

    "auth.js",

    "favicon.ico"
]);


// ===== 정적 파일 보안 설정 =====

app.get("/:filename", (req, res, next) => {

    const filename = req.params.filename;

    if (!publicFiles.has(filename)) {

        return next();
    }

    res.sendFile(
        path.join(__dirname, filename)
    );
});


// ===== 404 오류 처리 =====

app.use((req, res) => {

    res.status(404).send("Page not found");
});


// ===== 서버 실행 =====

app.listen(PORT, () => {

    console.log(

        `Travel Planner server: http://localhost:${PORT}`
    );

    console.log("Default test user: test");

    if (!process.env.ADMIN_PASSWORD) {

        console.log(
            "Set ADMIN_PASSWORD to enable admin login."
        );
    }
});
