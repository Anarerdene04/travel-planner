# 🌴 Travel Planner

여행 일정 및 예산 관리 웹사이트

## 1. 프로젝트 소개 (Project Overview)

Travel Planner는 여행지 검색부터 여행 일정, 예산 및 준비물 관리까지 한 곳에서 이용할 수 있는 웹사이트입니다.

여행을 준비하는 사람들이 필요한 정보를 쉽게 확인하고 효율적으로 여행을 계획할 수 있도록 제작하였습니다.

## 2. 주요 기능 (Main Features)

- **여행지 검색:** 국가 및 도시 이름으로 여행지 검색
- **여행지 상세 정보:** 도시별 여행 정보 제공
- **여행 일정 관리:** 여행 기간 설정, 일정 추가, 수정 및 삭제
- **예산 관리:** 여행 경비 입력 및 총비용 자동 계산
- **통화 선택:** 다양한 국가의 통화 단위 지원
- **즐겨찾기:** 관심 있는 여행지 저장
- **준비물 체크리스트:** 여행 준비물 추가, 삭제 및 체크
- **D-Day:** 여행 시작일까지 남은 날짜 표시
- **다국어 지원:** 한국어, 영어, 몽골어 지원
- **데이터 저장:** 사용자 데이터 저장 및 불러오기

## 3. 사용 기술 (Tech Stack)

| 구분 | 사용 기술 |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express |
| Data Storage | LocalStorage |
| Cloud Platform | Render |
| Development Tool | Visual Studio Code |
| Version Control | GitHub |

## 4. 서버 구현 및 배포 (Server & Deployment)

Node.js와 Express를 사용하여 웹 서버를 구현하였으며, Render 클라우드 플랫폼을 통해 웹사이트를 배포하였습니다.

서버는 HTML, CSS, JavaScript 및 이미지 파일을 제공하며, API를 통해 여행지 정보를 JSON 형식으로 반환합니다.

| API | 설명 |
|---|---|
| GET / | 메인 페이지 제공 |
| GET /api/status | 서버 상태 확인 |
| GET /api/destinations | 여행지 데이터 제공 |

클라우드 서버를 통해 별도의 프로그램 설치 없이 웹사이트에 접속할 수 있도록 구현하였습니다.

## 5. 데이터 처리 및 저장 (Data Storage)

여행 일정, 예산, 즐겨찾기 및 준비물 등의 사용자 데이터는 LocalStorage를 활용하여 브라우저에 저장합니다.

페이지를 새로고침하거나 동일한 브라우저에서 다시 접속해도 저장된 데이터를 확인할 수 있습니다.

## 6. 디자인 (UI/UX Design)

Colorful Summer를 디자인 콘셉트로 선정하였습니다.

코랄, 피치, 민트 계열의 색상을 사용하여 밝고 따뜻한 여행 분위기를 표현하였습니다.

또한 여행지 이미지와 카드형 레이아웃을 활용하여 시각적인 요소를 강화하고, 사용자가 각 기능을 편리하게 이용할 수 있도록 화면을 구성하였습니다.

## 7. 웹사이트 접속 (Website)

Render를 통해 배포된 웹사이트로, 아래 링크를 통해 바로 이용할 수 있습니다.

- **Website:** [https://travel-planner-sgb9.onrender.com]
- **GitHub Repository:** [https://github.com/Anarerdene04/travel-planner]

## 8. 프로젝트 정보 (Project Information)

- 프로젝트명: Travel Planner
- 과목명: 웹프로그래밍
- 개발 형태: 개인 프로젝트
- 개발 인원: 1명
- 개발 연도: 2026년
