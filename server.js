
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// 웹사이트 파일 제공
app.use(express.static(__dirname));

// 서버 상태 확인
app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "Travel Planner server is running!"
    });
});

// 여행지 정보
app.get("/api/destinations", (req, res) => {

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

    res.json(destinations);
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

        if (
            cached &&
            Date.now() - cached.savedAt < 3600000
        ) {
            return res.json(cached.data);
        }

        const response = await fetch(
            `https://open.er-api.com/v6/latest/${base}`,
            { signal: AbortSignal.timeout(10000) }
        );

        if (!response.ok) {
            throw new Error("Exchange API request failed");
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

    console.error("Open-Meteo HTTP status:", response.status);
    console.error("Open-Meteo response:", errorBody);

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

// 메인 페이지
app.get("/", (req, res) => {

    res.sendFile(
        path.join(__dirname, "index.html")
    );
});

// 서버 실행
app.listen(PORT, () => {

    console.log(
        `Travel Planner server: http://localhost:${PORT}`
    );
});
