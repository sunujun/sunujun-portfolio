# 오성준 · 웹·모바일 프론트엔드 개발자 포트폴리오

[공개 웹사이트](https://sunujun-portfolio.vercel.app/) · [공개 이력서 PDF](https://sunujun-portfolio.vercel.app/seongjun-oh-resume.pdf) · [웹 프로젝트](https://sunujun-portfolio.vercel.app/#web) · [시간표 데모](https://sunujun-portfolio.vercel.app/#project-conference) · [모바일 프로젝트 예시](https://sunujun-portfolio.vercel.app/#project-works)

React와 TypeScript로 만든 개인 포트폴리오입니다. 회사별 경력에서 관련 프로젝트로 바로 이동할 수 있고, 웹 프로젝트 세 가지의 구현 과정과 결과를 확인할 수 있습니다.

- [Fold](https://sunujun-portfolio.vercel.app/#project-fold)는 칸반 보드를 공유하고 회의 노트를 함께 편집할 수 있는 협업 도구입니다. [GitHub에서 협업 화면과 소스 보기](https://github.com/sunujun/fold-workspace) · [작업 1,000개로 측정한 성능 개선 기록](https://github.com/sunujun/fold-workspace/blob/main/docs/debugging.md)
- [3D 스크롤 포트폴리오](https://sunujun-portfolio-3d.vercel.app/)에서 스크롤하면 Three.js로 만든 키보드 스위치가 분해되고 다시 조립됩니다. [3D 프로젝트 소스 보기](https://github.com/sunujun/sunujun-portfolio-3d)
- [컨퍼런스 세션 플래너](https://sunujun-portfolio.vercel.app/#project-conference)에서 발표를 고르고 캘린더 파일을 내려받을 수 있습니다. [컨퍼런스 클론 소스와 설계 보기](https://github.com/sunujun/oliveyoung-conf-2026-clone)

![공개 페이지에서 녹화한 타이포그래피 인트로](docs/screenshots/intro.gif)

홈에서는 약 4초 동안 “React로 웹을 만들고, React Native로 앱을 만듭니다.”라는 문장을 두 장면으로 보여 줍니다. 마지막에는 네 모서리가 기기 이미지에 맞춰 움직이며 [소개 화면](docs/screenshots/portfolio-live.jpg)이 드러납니다. 스크롤하거나 Esc 또는 ‘건너뛰기’를 누르면 즉시 본문을 볼 수 있습니다. 소개 화면 오른쪽 아래에서 다시 재생할 수 있습니다.

섹션이나 프로젝트 링크로 바로 들어오거나, 브라우저에서 뒤로 가기를 사용하거나, 기기에서 동작 줄이기를 켠 경우에는 인트로를 생략합니다. 자바스크립트를 끈 환경에서도 이력과 다운로드 링크는 그대로 보입니다.

본문은 빌드 시 HTML로 만들고, 클라이언트에서 모바일 메뉴와 상세 링크, 이메일 복사 같은 동작을 연결합니다.

## 수정할 곳

| 바꿀 내용 | 파일 |
| --- | --- |
| 이름, 총 경력, GitHub, Velog, 이메일, 회사, 프로젝트, 기술 | [src/profile.ts](src/profile.ts) |
| 첫 화면 문장, 학력, 섹션 구성, 내비게이션 | [src/App.tsx](src/App.tsx) |
| 인트로 문구, 장면별 시간, 화면 전환 | [src/Opening.tsx](src/Opening.tsx) · [src/openingMotion.ts](src/openingMotion.ts) · [src/opening.css](src/opening.css) |
| 원근감 있는 격자와 이동 속도 | [src/OpeningGrid.tsx](src/OpeningGrid.tsx) · [src/projection.ts](src/projection.ts) |
| 직접 체험하는 세션 선택 및 캘린더 생성 | [src/PlannerDemo.tsx](src/PlannerDemo.tsx) · [src/planner.ts](src/planner.ts) |
| 프로젝트별 일러스트 아이콘 | [src/ProjectIcon.tsx](src/ProjectIcon.tsx) |
| 색상, 타이포그래피, 반응형 규칙과 움직임 | [src/base.css](src/base.css) |
| A4 한 쪽 이력서 원고와 완성본 | [scripts/resume.py](scripts/resume.py) · [공개용 PDF](public/seongjun-oh-resume.pdf) |
| 페이지 제목, 공유 카드, 대표 주소 | [index.html](index.html) · [미리보기](public/web-mobile-preview.jpg) · [검색용 사이트맵](public/sitemap.xml) |

웹사이트와 PDF의 원고는 별도로 관리합니다. [연락처](docs/screenshots/contact.jpg)와 첫 화면, 공개 이력서에서 [GitHub](https://github.com/sunujun)와 [Velog](https://velog.io/@sunujun/posts)로 이동할 수 있습니다. 경력과 프로젝트는 2026년 12월 기준입니다.

공유한 프로젝트 링크는 각 항목의 `id`를 사용합니다. 제목을 바꿔도 기존 ID를 유지하면 예전 링크가 계속 작동합니다.

## 개발과 검증

Node.js 22.13 이상과 npm으로 실행합니다.

```sh
npm ci
npm run dev
```

```sh
npm run format:check
npm test
npm run build
npm run check:fonts
npm run preview
```

화면에 필요한 패키지만 설치하면 이미 생성된 PDF를 그대로 사용할 수 있습니다. 이력서 원고를 바꿨을 때만 Python 가상환경에 ReportLab을 설치하고 `python3 scripts/resume.py`를 실행한 뒤 PDF의 한글 표시와 줄바꿈을 확인하세요.

## 배포와 검증

`main`에 푸시하거나 풀 리퀘스트를 병합하면 Vercel이 [공개 포트폴리오](https://sunujun-portfolio.vercel.app/)를 자동으로 갱신합니다. 다른 브랜치에 푸시하면 변경 사항을 미리 볼 수 있는 별도 주소가 생성됩니다.

[Vercel 빌드 설정](vercel.json)에 따라 `npm ci`로 의존성을 설치하고 `npm run build`로 본문을 미리 렌더링합니다. 배포 대상은 공개 이력서 PDF가 포함된 `dist/`입니다. [GitHub Actions](.github/workflows/checks.yml)는 배포와 별도로 코드 형식과 테스트, 빌드, 글꼴 용량을 검사합니다.

- 320px, 390px, 768px, 1440px에서 가로 넘침을 점검했습니다. [모바일 첫 화면](docs/screenshots/mobile.jpg)과 [웹 프로젝트 데모](docs/screenshots/web-demo.jpg)를 확인할 수 있습니다.
- 이력 필수 정보, 회사와 프로젝트 연결, 직접 링크 판정, 앵커와 다운로드 링크를 테스트합니다. 글꼴 두 파일의 용량 상한은 550kB입니다.
- 브라우저와 스마트폰 일러스트는 생성형 이미지 도구로 만들었습니다. Fold에는 [원본 프로젝트](https://github.com/sunujun/fold-workspace)의 로고와 [보드 화면](public/fold-board.jpg)을 사용했습니다. 사용 패키지 고지는 [라이선스 폴더](public/licenses/)에 있습니다.
