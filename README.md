<div align="center">

<img src="docs/assets/vistalite-logo.svg" alt="VistaLite" width="260">

### 무료 CCTV 관제 프로그램 · AI 화재·연기 감지

쓰고 있는 CCTV에 RTSP 주소만 등록하면 AI 화재 감지와 멀티뷰 관제를 바로 시작합니다.<br>
회원가입 없이 내려받아 기간 제한 없이 무료로 씁니다.

[**⬇ VistaLite 무료 다운로드 (Windows 11 / 10)**](https://www.aipro.ai/api/download?locale=ko)

한국어 | [English](README.en.md) | [웹사이트](https://aipro-ai.github.io/VistaLite/) | [상세 기능](https://www.aipro.ai/download/features)

</div>

<p align="center"><img src="docs/assets/dashboard-free-ko.jpg" alt="VistaLite Free 플랜 대시보드 화면" width="820"></p>

---

## VistaLite란?

VistaLite는 [AIPRO](https://www.aipro.ai)가 만든 Windows용 CCTV 관제 프로그램입니다.
RTSP를 지원하는 기존 IP 카메라·NVR을 그대로 연결해 한 화면에서 보고, AI가 불꽃과 연기를 감지합니다.
별도 서버나 클라우드 가입이 필요 없고, GPU 없이 내장 그래픽이 있는 일반 PC에서 돌아갑니다.

- 무료 · 기간 제한 없음
- 총 3채널 (AI 화재 감지 1 · 모니터링 2)
- 회원가입 없음
- 영상은 PC 안에서 분석 (클라우드 업로드 없음)
- GS인증 1등급 · TTA 화재 감지 정확도 98.95%

> VistaLite는 법정 소방설비를 보완하는 AI 영상분석 기반 보조알림수단이며, 소방설비를 대체하지 않습니다. 촬영 환경에 따라 오탐지·미탐지가 발생할 수 있습니다.

## 주요 기능

- **AI 화재·연기 감지**: 카메라마다 불꽃·연기 확률을 실시간으로 표시하고, 감지되면 화면 테두리와 경보 배지로 알립니다.
- **멀티뷰 라이브 뷰**: 등록한 카메라가 분할 화면에 자동으로 배치됩니다.
- **카메라 그룹·순서 지정**: 구역별로 묶고, 중요한 카메라를 첫 화면에 둡니다.
- **통계·감지 이력·PDF 리포트**: 날짜별 최고 확률·경보 횟수·추이를 보고 리포트를 내려받습니다.
- **RTSP · ONVIF 카메라 등록**: RTSP 주소를 붙여 넣거나 같은 네트워크의 카메라를 자동 검색합니다.
- **무료 업데이트**

## 플랜별 지원 범위

| 구분 | VistaLite Free | VistaLite Plus | VistaPro |
|---|---|---|---|
| 가격 | **무료 · 기간 제한 없음** | 유료 구독 | 별도 견적 |
| AI 화재 감지 채널 | **1채널** | 1~4채널 | 4채널 초과 |
| 모니터링 채널 | **2채널** | 최대 4채널 | 현장 협의 |
| 실시간 경보·알림 | - | 이메일 발송 | 이메일 발송 |
| 통계·감지 이력 | 자동 리포트 생성 | 자동 리포트 생성 | 자동 리포트 생성 |
| 화재 관제·지도 관제 | - | O | O |
| 추론 방식 | CPU | CPU | GPU · 추론 PC 여러 대 통합 |
| 폐쇄망(오프라인) 설치 | - | - | O |
| 현장 맞춤 모델·방문 설치 | - | - | O (대한민국 내 현장) |

Plus 가격과 구매는 [구매 옵션](https://www.aipro.ai/purchase)에서, VistaPro는 [도입 문의](https://www.aipro.ai/contact?inquiry=business_quote)로 확인하세요.

## 권장 사양

| 구분 | Free · Plus | VistaPro (GPU) |
|---|---|---|
| 운영체제 | Windows 11 / 10 (x64) | Windows 11 / 10 (x64) |
| CPU | Intel i5 7세대 이상 / 내장 그래픽 지원 | Intel 12세대 4코어 / 8스레드 이상 |
| 메모리 | 16GB 이상 | 16GB 이상 |
| 그래픽 | 내장 그래픽 (별도 GPU 불필요) | NVIDIA GeForce RTX 4060ti / RTX 5060 이상 |

- AMD CPU · 그래픽은 지원하지 않습니다.
- Free와 Plus는 업데이트·버전 관리를 위해 인터넷 연결이 필요합니다. 설치하는 동안에도 인터넷에 연결되어 있어야 합니다.
- 권장 카메라 설정: RTSP, FHD(1920×1080), 10 FPS, H.264

## 시작하기

1. [설치 파일](https://www.aipro.ai/api/download?locale=ko)을 내려받아 실행합니다. 설치 파일 하나가 실행 환경과 VistaLite를 차례로 설치합니다.
2. 설치가 끝나면 브라우저에 관제 화면이 자동으로 열립니다. 관제 비밀번호를 정합니다.
3. 카메라의 RTSP 주소를 붙여 넣거나, ONVIF로 같은 네트워크의 카메라를 찾아 등록합니다.
4. 카메라가 분할 화면에 자동 배치되고 AI 화재 감지가 시작됩니다.

관제 화면이 열리지 않으면 작업 표시줄 트레이의 VistaLite 아이콘을 확인하고, 브라우저 주소창에 `localhost`를 입력하세요.

## 자주 묻는 질문

**회원가입 없이 내려받을 수 있나요?**<br>
네. Free 플랜은 회원가입이나 로그인 없이 내려받아 기간 제한 없이 쓸 수 있습니다.

**GPU가 꼭 필요한가요?**<br>
아니요. Free와 Plus는 내장 그래픽이 있는 일반 PC에서 CPU로 동작합니다. GPU 추론은 VistaPro에서 지원합니다.

**기존 CCTV를 그대로 쓸 수 있나요?**<br>
RTSP를 지원하는 카메라라면 그대로 연결할 수 있습니다. AI 카메라를 새로 살 필요가 없습니다.

**인터넷이 없는 곳에서도 쓸 수 있나요?**<br>
Free와 Plus는 업데이트와 버전 관리를 위해 인터넷 연결이 필요합니다. 폐쇄망(오프라인) 환경은 VistaPro로만 지원합니다.

**영상이 외부로 전송되나요?**<br>
아니요. 실시간 영상은 설치된 PC 안에서만 분석하고 클라우드로 올리지 않습니다. Plus 이메일 경보에는 경보 순간의 캡처 이미지가 포함됩니다.

더 많은 질문은 [자주 묻는 질문 전체 보기](https://www.aipro.ai/download/faq)에서 확인하세요.

## 문의

- 홈페이지: <https://www.aipro.ai>
- 도입 문의: <https://www.aipro.ai/contact?inquiry=business_quote>
- 버그 제보·제안: [GitHub Issues](https://github.com/AIPro-ai/VistaLite/issues)

---

<sub>이 저장소는 VistaLite 소개와 다운로드 안내용이며, 프로그램 소스 코드는 포함되어 있지 않습니다. 사용 조건은 [이용약관](https://www.aipro.ai/terms-of-service)을 따릅니다. © AIPRO</sub>
