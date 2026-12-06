
# 🌴 Travel Planner

여행 일정 및 예산 관리 웹사이트

## 1. 프로젝트 소개 (Project Overview)

Travel Planner는 여행지 검색부터 여행 일정, 예산 및 준비물 관리까지 한 곳에서 이용할 수 있는 웹사이트입니다.

여행을 준비하는 사람들이 필요한 정보를 쉽게 확인하고 효율적으로 여행을 계획할 수 있도록 제작하였습니다.

실시간 날씨 정보, 환율 변환, 사용자 로그인 및 관리자 페이지 기능을 추가하여 더욱 편리하게 이용할 수 있도록 구현하였습니다.

## 2. 주요 기능 (Main Features)

- **여행지 검색:** 국가 및 도시 이름으로 여행지 검색
- **여행지 상세 정보:** 14개 도시의 여행 정보 제공
- **날씨 정보:** 현재 날씨 및 7일간의 날씨 예보 제공
- **여행 일정 관리:** 여행 기간 설정, 일정 추가, 수정 및 삭제
- **예산 관리:** 여행 경비 입력 및 총비용 자동 계산
- **예산 시각화:** 도넛 차트 및 항목별 지출 비율 표시
- **예산 초과 알림:** 설정한 예산에 따른 지출 상태 표시
- **통화 선택:** 8개 국가 및 지역의 통화 단위 지원
- **환율 변환:** 외부 환율 API를 활용한 여행 경비 변환
- **즐겨찾기:** 관심 있는 여행지 저장
- **준비물 체크리스트:** 여행 준비물 추가, 삭제 및 체크
- **D-Day:** 여행 시작일까지 남은 날짜 표시
- **다국어 지원:** 한국어, 영어, 몽골어 지원
- **데이터 저장:** 사용자 데이터 저장 및 불러오기
- **로그인 및 로그아웃:** 서버 기반 사용자 인증
- **사용자 권한 관리:** 일반 사용자와 관리자 권한 구분
- **관리자 대시보드:** 서버 상태, 사용자 정보 및 여행지 데이터 확인

## 3. 사용 기술 (Tech Stack)

| 구분 | 사용 기술 |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Authentication | express-session |
| Security | Node.js Crypto, Scrypt Password Hashing |
| Data Storage | LocalStorage, Server Memory |
| Weather API | Open-Meteo API |
| Exchange Rate API | ExchangeRate-API (Open Access) |
| Cloud Platform | Render |
| Development Tool | Visual Studio Code |
| Version Control | Git, GitHub |

## 4. 서버 구현 및 배포 (Server & Deployment)

Node.js와 Express를 사용하여 웹 서버를 구현하였으며, Render 클라우드 플랫폼을 통해 웹사이트를 배포하였습니다.

서버는 HTML, CSS, JavaScript 및 이미지 파일을 제공하며, API를 통해 여행지 정보, 날씨 정보, 환율 정보 및 사용자 인증 데이터를 처리합니다.

서버 초기 실행 시 14개의 기본 여행지 데이터와 일반 사용자 및 관리자 계정을 생성하도록 구현하였습니다.

### 4.1 API Endpoints

| Method | API | 설명 |
|---|---|---|
| GET | / | 메인 페이지 제공 |
| GET | /api/status | 서버 상태 확인 |
| GET | /api/destinations | 여행지 데이터 제공 |
| GET | /api/weather/:city | 현재 날씨 및 7일간의 날씨 예보 제공 |
| GET | /api/exchange/:base | 기준 통화별 환율 정보 제공 |
| POST | /api/login | 사용자 로그인 |
| GET | /api/user | 로그인 상태 및 사용자 정보 확인 |
| POST | /api/logout | 로그아웃 및 세션 삭제 |
| GET | /api/admin | 관리자 전용 데이터 제공 |
| GET | /admin | 관리자 페이지 제공 |

클라우드 서버를 통해 별도의 프로그램 설치 없이 웹사이트에 접속할 수 있도록 구현하였습니다.

### 4.2 외부 API 및 캐시 처리

- Open-Meteo API를 활용하여 현재 기온, 습도, 체감 온도, 풍속 및 7일간의 날씨 예보를 제공합니다.
- ExchangeRate-API를 활용하여 여행 경비를 다른 통화로 변환할 수 있도록 구현하였습니다.
- 날씨 데이터는 10분 동안 서버 메모리에 캐시합니다.
- 환율 데이터는 1시간 동안 서버 메모리에 캐시합니다.
- 캐시를 활용하여 불필요한 외부 API 요청을 줄였습니다.
- 외부 API 요청 실패 시 오류를 처리하도록 구현하였습니다.

## 5. 로그인 및 관리자 기능 (Authentication & Admin)

### 5.1 기본 사용자 계정

서버 실행 시 일반 사용자와 관리자 계정을 기본 데이터로 생성합니다.

| 사용자 구분 | ID | Password | 권한 |
|---|---|---|---|
| 일반 사용자 | test | test1234 | 일반 사용자 |
| 관리자 | admin | 환경 변수로 설정 | 관리자 |

일반 사용자는 로그인 후 메인 페이지로 이동하며, 관리자는 로그인 후 관리자 대시보드로 이동합니다.

관리자 비밀번호는 보안을 위해 소스 코드에 직접 저장하지 않고 환경 변수를 통해 설정합니다.

### 5.2 로그인 및 로그아웃

- 서버에서 사용자 아이디 및 비밀번호 확인
- 로그인 성공 시 사용자 세션 생성
- 로그인 상태에 따라 메뉴 자동 변경
- 사용자 이름 및 권한 표시
- 로그아웃 시 서버 세션 삭제
- 잘못된 로그인 정보 입력 시 오류 메시지 표시

### 5.3 관리자 대시보드

관리자 계정으로 로그인한 경우에만 관리자 페이지에 접근할 수 있습니다.

관리자 페이지에서 확인할 수 있는 정보는 다음과 같습니다.

- 서버 작동 상태
- 전체 사용자 수
- 전체 여행지 수
- 사용자 아이디 및 권한
- 도시 및 국가별 여행지 목록

관리자 대시보드의 데이터는 서버 API를 통해 불러오며, 일반 사용자의 접근은 제한됩니다.

## 6. 데이터 처리 및 저장 (Data Storage)

### 6.1 LocalStorage

여행 일정, 예산, 즐겨찾기, 준비물 및 언어 설정 등의 데이터는 LocalStorage를 활용하여 브라우저에 저장합니다.

페이지를 새로고침하거나 동일한 브라우저에서 다시 접속해도 저장된 데이터를 확인할 수 있습니다.

### 6.2 서버 데이터

서버에서는 다음과 같은 데이터를 처리합니다.

- 기본 여행지 데이터
- 도시별 위도 및 경도 정보
- 기본 사용자 계정 및 권한
- 비밀번호 해시 및 Salt
- 사용자 로그인 세션
- 날씨 및 환율 캐시 데이터

사용자 인증 정보는 서버에서 관리하며, 비밀번호는 LocalStorage에 저장하지 않습니다.

현재 여행 일정 및 예산 등의 데이터는 계정별 서버 데이터베이스가 아닌 브라우저의 LocalStorage에 저장됩니다.

세션 및 캐시 데이터는 서버 메모리에 저장되므로 서버가 재시작되면 초기화됩니다.

## 7. 보안 기능 (Security)

사용자 인증 및 서버 보안을 위해 다음과 같은 기능을 구현하였습니다.

- **Password Hashing:** Scrypt와 Salt를 사용한 비밀번호 해시 처리
- **Session Authentication:** express-session을 활용한 로그인 상태 관리
- **Role-Based Access Control:** 일반 사용자와 관리자 권한 구분
- **HttpOnly Cookie:** JavaScript를 통한 세션 쿠키 접근 제한
- **Secure Cookie:** 운영 환경에서 HTTPS 연결을 통한 쿠키 전송
- **Login Attempt Limit:** IP 기준 5분 동안 최대 10회의 로그인 시도 제한
- **Environment Variables:** 관리자 비밀번호 및 세션 비밀키 관리
- **Public File Allowlist:** 공개 가능한 웹사이트 파일만 제공
- **Security Headers:** 기본적인 웹 보안 응답 헤더 설정

## 8. 디자인 (UI/UX Design)

Colorful Summer를 디자인 콘셉트로 선정하였습니다.

코랄, 피치, 민트 계열의 색상을 사용하여 밝고 따뜻한 여행 분위기를 표현하였습니다.

또한 여행지 이미지와 카드형 레이아웃을 활용하여 시각적인 요소를 강화하고, 사용자가 각 기능을 편리하게 이용할 수 있도록 화면을 구성하였습니다.

로그인 페이지와 관리자 대시보드에도 동일한 디자인 콘셉트를 적용하여 웹사이트 전체의 디자인 일관성을 유지하였습니다.

반응형 디자인을 적용하여 PC 및 모바일 환경에서 이용할 수 있도록 구현하였습니다.

## 9. 프로젝트 파일 구성 (Project Structure)

    travel-planner/
    ├── images/
    ├── index.html
    ├── planner.html
    ├── budget.html
    ├── packing.html
    ├── login.html
    ├── admin.html
    ├── style.css
    ├── scripts.js
    ├── planner.js
    ├── budget.js
    ├── packing.js
    ├── login.js
    ├── admin.js
    ├── auth.js
    ├── server.js
    ├── package.json
    ├── .gitignore
    └── README.md

| 파일 | 설명 |
|---|---|
| index.html | 메인 페이지 |
| planner.html | 여행 일정 관리 페이지 |
| budget.html | 여행 예산 관리 페이지 |
| packing.html | 여행 준비물 관리 페이지 |
| login.html | 사용자 로그인 페이지 |
| admin.html | 관리자 대시보드 |
| style.css | 웹사이트 전체 디자인 |
| scripts.js | 메인 페이지 및 여행지 관련 기능 |
| planner.js | 여행 일정 및 D-Day 관리 |
| budget.js | 예산 계산, 차트 및 환율 변환 |
| packing.js | 준비물 체크리스트 관리 |
| login.js | 로그인 요청 및 다국어 처리 |
| admin.js | 관리자 데이터 조회 및 화면 표시 |
| auth.js | 로그인 상태 확인 및 메뉴 관리 |
| server.js | 웹 서버, API 및 사용자 인증 처리 |
| package.json | 프로젝트 모듈 및 실행 설정 |

## 10. 실행 방법 (Getting Started)

### 10.1 프로젝트 다운로드

    git clone https://github.com/Anarerdene04/travel-planner.git
    cd travel-planner

### 10.2 필요한 모듈 설치

    npm install

### 10.3 환경 변수 설정 (Windows PowerShell)

    $env:ADMIN_PASSWORD="YOUR_ADMIN_PASSWORD"
    $env:TEST_PASSWORD="test1234"
    $env:SESSION_SECRET = (node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")

### 10.4 서버 실행

    node server.js

### 10.5 웹사이트 접속

    http://localhost:3000

### 10.6 Render 환경 변수

| Key | 설명 |
|---|---|
| ADMIN_PASSWORD | 관리자 계정 비밀번호 |
| TEST_PASSWORD | 일반 사용자 계정 비밀번호 |
| SESSION_SECRET | 세션 서명에 사용되는 비밀키 |
| NODE_ENV | production |

실제 관리자 비밀번호 및 세션 비밀키는 GitHub 저장소에 공개하지 않습니다.

## 11. AI 활용 (AI Usage)

본 프로젝트는 AI를 보조 도구로 활용하여 개발하였습니다.

### 본인이 수행한 내용

- 프로젝트 주제 선정 및 기획
- 웹사이트 메뉴 및 페이지 구성 설계
- HTML 기본 구조 작성
- 여행지 및 콘텐츠 선정
- 디자인 콘셉트 선정
- 기능별 실행 및 오류 확인
- 코드 적용 및 수정
- GitHub 저장소 관리
- Render 클라우드 서버 배포
- 최종 웹사이트 기능 테스트

### AI를 활용한 내용

- CSS 디자인 및 반응형 레이아웃 구현 보조
- JavaScript 기능 구현 및 코드 수정
- 다국어 번역 데이터 작성 보조
- Node.js 및 Express 서버 코드 구현 보조
- 날씨 및 환율 API 연동
- 로그인 및 로그아웃 기능 구현
- 사용자 세션 및 관리자 권한 처리
- 관리자 대시보드 구현
- 서버 보안 기능 구현
- 오류 원인 분석 및 해결 방법 제안

AI를 통해 제공받은 코드를 프로젝트에 적용하고 직접 실행 및 테스트하여 최종 결과물을 완성하였습니다.

## 12. 향후 개선 사항 (Future Improvements)

- 회원가입 및 개인 계정 관리 기능
- 데이터베이스를 활용한 사용자별 여행 데이터 저장
- 여러 기기 간 여행 데이터 동기화
- 관리자 페이지에서 여행지 추가, 수정 및 삭제
- 여행 일정 공유 기능
- 지도 API 연동
- 영구적인 세션 저장소 적용

## 13. 웹사이트 접속 (Website)

Render를 통해 배포된 웹사이트로, 아래 링크를 통해 바로 이용할 수 있습니다.

- **Website:** [Travel Planner](https://travel-planner-sgb9.onrender.com/)
- **GitHub Repository:** [GitHub](https://github.com/Anarerdene04/travel-planner)

## 14. 프로젝트 정보 (Project Information)

- 프로젝트명: Travel Planner
- 과목명: 웹프로그래밍
- 개발 형태: 개인 프로젝트
- 개발 인원: 1명
- 개발 연도: 2026년
