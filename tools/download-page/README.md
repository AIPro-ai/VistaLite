# 다운로드 페이지 빌드

github.io 페이지는 aipro.ai의 VistaLite 페이지를 공식 웹 코드(`2024AIProWeb`)에서 그대로 번들해 만든 사본입니다.
손으로 고치지 말고 이 도구로 다시 빌드하세요.

| github.io | 공식 페이지 |
|---|---|
| `/`, `/en/` | `/download` 무료 다운로드 |
| `/features/`, `/en/features/` | `/download/features` 상세 기능 소개 |
| (링크만) | `/download/faq` FAQ, `/plans` 플랜 확인 등 → aipro.ai로 이동 |

## 다시 빌드하기

공식 다운로드 페이지의 화면·문구, FAQ, 가격이 바뀌면 다시 빌드해서 커밋합니다.
설치 파일(exe)은 다운로드 버튼이 공식 `/api/download`로 연결되어 있어 다시 빌드하지 않아도 늘 최신 파일을 받습니다.

```bash
cd tools/download-page
npm install
AIPRO_WEB=C:/2024AIProWeb/frontend npm run build   # 기본값이 이 경로라 생략 가능
```

결과물: `docs/app/`(JS·CSS 번들)과 위 표의 페이지 4개(`index.html`)

## 어떻게 동작하나

- **화면 코드**: 공식 `Header` · `FireFocusDownload` · `FireFocusFeatures` · `Footer`를 그대로 씁니다. Next 전용 모듈
  (`next-intl`, `next/dynamic`, `next/image`, `next/link`, `next/navigation`, `@/i18n/navigation`)만 `shims/`로 바꿔 끼웁니다.
- **링크**: 위 표의 경로는 github.io 페이지로, 그 밖의 경로는 `https://www.aipro.ai`로 연결합니다 (`shims/site.js`의 `LOCAL_ROUTES`).
- **헤더**: 공식 헤더에서 로그인 메뉴와 문의하기 버튼을 빼고, 메뉴는 "VistaLite 다운로드"의 하위 항목
  (무료 다운로드 · 상세 기능 소개 · FAQ)만 펼쳐서 오른쪽에 둡니다. '플랜 확인'은 무료 다운로드 페이지에 플랜 비교가 있어 뺐습니다.
  공식 코드는 고치지 않고 번들할 때만 덜어 냅니다 (`build.mjs`의 `PATCHES`).
  공식 코드가 바뀌어 덜어 낼 곳을 찾지 못하면 빌드가 멈추고 이유를 알려 줍니다.
- **서버 값 스냅숏**: 빌드할 때 aipro.ai에서 받아 번들에 넣습니다. 다시 빌드해야 최신 값이 됩니다.
  - FAQ 상위 5개: 공식 다운로드 페이지 HTML에서 읽습니다.
  - 릴리스 버전·용량은 넣지 않습니다. 화면 글자는 다시 빌드해야 바뀌어 실제 설치 파일과 어긋날 수 있기 때문입니다.
  - 가격(`/api/pricing`, `/api/pricing/starting`): aipro.ai API는 다른 도메인 호출(CORS)을 막아 두어
    브라우저에서 직접 부를 수 없습니다. 빌드 때 받은 응답을 `shims/fetch.js`가 돌려줍니다.
    가격은 접속 국가 통화로 나오므로 한국어판에만 넣고, 영문판은 가격 줄을 표시하지 않습니다.
  - 로그인 상태(`/api/auth/me`)는 항상 비로그인으로 처리합니다.
- **미디어**: 영상·이미지는 저장소에 넣지 않고 `https://www.aipro.ai/...` 원본을 불러옵니다 (`ASSET_BASE`로 변경 가능).
- **환경 변수**: 번들에는 `build.mjs`의 `PUBLIC_ENV`(공개 값 3개)만 들어갑니다. `.env` 파일은 읽지 않습니다.
- **검색**: 각 페이지의 canonical은 대응하는 aipro.ai 공식 페이지입니다. 검색 점수는 공식 사이트로 모입니다.

## 공식 사이트와 다른 점

- 푸터 아래쪽(회사 정보 · 저작권 · 약관 링크)은 뺐습니다. 위쪽(로고 · 소셜 · 자료 · 연락처)은 그대로입니다.
- 공지 바, 플로팅 문의 버튼, 쿠키 동의 배너, 방문 통계(GA 등)는 넣지 않았습니다.
- 다운로드 버튼은 공식 `/api/download?locale=…`로 연결되어 실제 설치 파일을 받습니다.
