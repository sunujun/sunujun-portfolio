# 오성준 · 모바일·웹 프론트엔드 개발자 포트폴리오

[포트폴리오](https://sunujun-portfolio.vercel.app/) · [이력서 PDF](https://sunujun-portfolio.vercel.app/seongjun-oh-resume.pdf) · [경력](https://sunujun-portfolio.vercel.app/#experience) · [앱 개발 실무](https://sunujun-portfolio.vercel.app/#projects) · [웹 프로젝트](https://sunujun-portfolio.vercel.app/#web)

React Native로 iOS와 Android 앱을, React와 TypeScript로 웹 서비스를 만듭니다. 4년 2개월 동안 앱 설계부터 네이티브 모듈 개발, 스토어 출시와 운영까지 맡았습니다.

![모바일·웹 개발자 소개 화면과 타이포그래피 인트로](docs/screenshots/intro.gif)

## 앱 개발 실무

- [DoubleUWorks](https://sunujun-portfolio.vercel.app/#project-works)에서 전자결재·근태·메일·인사와 실시간 채팅을 개발했습니다. Android 14 에뮬레이터에서 가상 메시지 100개에 텍스트 1개를 추가할 때 채팅 목록의 평균 렌더링 시간이 27.16ms에서 17.31ms로 줄었습니다. 두 버전을 60회씩 실행해 입력별 React Profiler `actualDuration` 합계를 비교했습니다.
- [자동 근태 관리 앱](https://sunujun-portfolio.vercel.app/#project-beacon)에서 지오펜싱과 BLE 비콘으로 사무실 출입을 판별했습니다. 비콘 감지 후 로그 전송 요청을 만들다 중단되는 문제를 고쳤습니다. 지오펜스 처리에 로그인 여부와 진입·이탈을 조합한 회귀 테스트 4건을 추가했습니다.
- [헤임달](https://sunujun-portfolio.vercel.app/#project-haimdall)에서 음성 인식과 PDF 처리를 위한 네이티브 모듈을 개발하고 두 운영체제의 빌드 6종을 관리했습니다.

## 웹 프로젝트

- [Framepick](https://sunujun-portfolio.vercel.app/#project-framepick)은 개발할 때 모아 둔 스크린샷을 검색하고 웹페이지의 수정 전후를 비교하는 Mac용 도구입니다. 8B가 필요한 화면만 모아서 재검토해 최대 메모리를 39.6% 줄였습니다. [세 방식의 측정값 보기](public/framepick-benchmark.csv)
- [Proofrun](https://github.com/sunujun/proofrun)은 코딩 에이전트의 수정 전후에 실패하거나 사라진 테스트를 찾습니다. [Fold의 수정 전후와 통합 검사](https://sunujun-portfolio.vercel.app/#project-proofrun)를 선택해 그때의 Qwen3 추천을 확인할 수 있습니다.
- [Fold](https://sunujun-portfolio.vercel.app/#project-fold)는 칸반 보드를 공유하고 회의 노트를 함께 편집할 수 있는 협업 도구입니다. [GitHub에서 협업 화면과 소스 보기](https://github.com/sunujun/fold-workspace) · [검색·동기화·모바일 성능 검증](https://github.com/sunujun/fold-workspace/blob/main/docs/mobile-and-sync.md)
- [3D 스크롤 포트폴리오](https://sunujun-portfolio-3d.vercel.app/)에서 스크롤하면 Three.js로 만든 키보드 스위치가 분해되고 다시 조립됩니다. [3D 프로젝트 소스 보기](https://github.com/sunujun/sunujun-portfolio-3d)
- [컨퍼런스 세션 플래너](https://sunujun-portfolio.vercel.app/#project-conference)에서 발표를 고르고 캘린더 파일을 내려받을 수 있습니다. [컨퍼런스 클론 소스와 설계 보기](https://github.com/sunujun/oliveyoung-conf-2026-clone)

## Framepick에서 8B 모델을 한 번만 불러오는 방법

[Framepick](https://sunujun-portfolio.vercel.app/#project-framepick)은 개발할 때 모아 둔 스크린샷을 문구나 화면 유형으로 찾고 웹페이지의 수정 전후를 비교하는 Mac용 도구입니다. 스크린샷의 대표 유형을 Qwen3-VL 4B로 분류하고, 유형 이름의 첫 토큰에 매긴 점수가 0.999 미만이거나 점수를 읽지 못했을 때만 8B가 같은 화면을 다시 읽습니다.

새 웹사이트 50곳에서 8B가 필요했던 화면은 15장이었습니다. 나머지 35장을 처리할 때도 8B가 메모리에 남아 있어, 두 모델을 불러오고 종료하는 순서를 바꿔 봤습니다. 같은 이미지와 질문을 같은 순서로 각 방식에서 한 번씩 실행하고 MLflow에 기록했습니다.

| 모델 실행 방식 | 최종 정답 | 8B 시작 | 최대 물리 메모리 | 초기 준비 포함 50장 처리 |
| --- | ---: | ---: | ---: | ---: |
| 두 모델을 함께 준비 | 44/50 | 1회 | 11.37GiB | 170.98초 |
| 필요할 때마다 모델 교체 | 44/50 | 15회 | 6.85GiB | 227.22초 |
| 4B로 모두 분류한 뒤 모아서 재검토 | 44/50 | 1회 | 6.87GiB | 166.30초 |

세 방식에서 화면별 최종 판정까지 같았습니다. 4B가 42장을 맞혔고, 8B가 오답 4장을 바로잡으면서 정답 2장을 오답으로 바꿨습니다. 재검토할 화면을 모으면 두 모델을 함께 준비했을 때보다 **최대 메모리가 39.6% 줄었습니다**. 대신 재검토 대상 15장은 4B 판정 후 다른 화면을 처리하는 동안 평균 76.44초 기다렸습니다. 여러 장을 한꺼번에 정리할 때는 이 방식을 쓰고, 한 장의 답이 바로 필요할 때는 그 자리에서 모델을 교체합니다.

Apple M2 Pro 32GiB에서 약 25ms마다 실행 중인 모델 서버의 물리 메모리 점유량을 합산해 최댓값을 구했습니다. 전체 처리 시간에는 모델 시작과 종료가 포함됩니다. 사이트별로 한 장씩 선별했고, 추론 전에 두 에이전트가 독립적으로 정한 기준 유형을 사용했습니다. 별도의 사람 검수는 거치지 않았습니다. 한 차례의 로컬 측정이므로 작은 속도 차이는 반복 실행 시 달라질 수 있습니다.

[로컬 측정 기록 CSV](public/framepick-benchmark.csv) · [비교 화면 열기](https://sunujun-portfolio.vercel.app/#project-framepick)

CSV의 `cascade`, `lazy`, `queued`는 표의 순서대로 동시 로드, 즉시 교체, 일괄 교체입니다. 세 방식에서 `sample` 번호가 같으면 같은 화면입니다. 방식별로 `correct`를 합산하고, `peak_mib`의 최댓값을 1,024로 나누면 GiB 단위로 비교할 수 있습니다. `prepare_ms`와 `batch_wall_ms`는 각 방식의 첫 행에만 기록한 초기 준비 시간과 전체 소요 시간입니다. `wait_ms`는 재검토를 기다린 시간으로, 전체 시간에 다시 더하지 않습니다. 원본 이미지와 사이트 주소는 제외했습니다.

이번 실행 방식 비교는 로컬 개발 버전으로 진행했습니다. [공개 소스](https://github.com/sunujun/framepick)와 [기존 개발 기록](https://github.com/sunujun/framepick/blob/main/docs/decisions.md)에는 Playwright로 수집한 조작 정보와 SigLIP을 사용한 이전 실험이 담겨 있습니다. [공개 버전의 v6.2·v8·v8.1 평가](https://github.com/sunujun/framepick/tree/main/evaluation)는 대상 사이트와 분류 방식이 달라 위 표와 직접 비교할 수 없습니다.

## Proofrun으로 에이전트 작업과 AI 추천 검증하기

[Proofrun](https://github.com/sunujun/proofrun)의 Flow에 Orca 워크트리를 연결해 파일 중복과 검사 결과를 추적했습니다. Fold의 검색·목록·동기화 변경을 임시로 합쳤을 때 155개가 통과했습니다. 그 뒤 별도 복제본에서 창 활성화와 네트워크 복구가 겹치는 테스트를 추가했습니다. 동기화 수정 전에는 142개 중 5개가 실패했고, 수정 후에는 142개 모두 통과했습니다. 검색과 목록까지 합친 결과는 156개 통과였습니다.

포트폴리오에서 단계를 선택하면 Lab에 저장한 Qwen3 추천과 해당 실행의 분류 시간이 표시됩니다. 브라우저에서 모델을 호출하지 않습니다. 검사 판정은 Python이 담당합니다. [Fold 재현 방법](https://github.com/sunujun/proofrun/blob/main/docs/fold-workflow.md) · [실행별 권고와 시간](https://github.com/sunujun/proofrun/blob/main/docs/measurements/fold-recommendations.csv)

별도로 합성 예제 100건 중 12건을 살펴보고 Qwen3에 전달하는 입력을 바꿨습니다. Python에서 경고 기준과 우선순위를 먼저 계산하자 나머지 88건에서 기대한 조치와 일치한 추천이 23건에서 88건으로 늘었습니다. 합성 예제의 기준을 따르는지 비교한 실험입니다. [변경 전후 예측 100건](https://github.com/sunujun/proofrun/blob/main/docs/measurements/synthetic-priority.csv)

[Proofrun 공개 버전](https://github.com/sunujun/proofrun/commit/c12f842ee841b51162a84e874fa664455da39ef1) 자체도 Python 테스트 285개와 브라우저 검사 16개, Lab·Orca 전용 화면 검사로 검증했습니다. 실제 사용 중 파일 이름을 바꾸면 원래 경로의 중복 작업을 놓치는 문제와, 검증 도중 코드가 달라져도 승인 대기로 표시되던 문제를 수정했습니다.

## Fold에서 두 코딩 에이전트와 작업한 과정

[Fold 개발 사례](https://sunujun-portfolio.vercel.app/#project-fold)에서 Orca로 검색과 목록 작업을 두 Codex 에이전트에 나눠 맡기고, 직접 수정한 동기화 코드와 함께 Proofrun으로 검증한 과정을 소개합니다. 조회 응답을 420ms 늦춘 상태에서 작업을 여섯 번 바꿨을 때 상대 화면이 마지막 제목을 받는지 확인했습니다.

Fold의 모바일 첫 화면은 화면 폭에 맞춘 배경을 미리 불러오도록 바꿨습니다. 로컬 Chromium에서 4Mbps로 제한하고 각 버전을 7회씩 실행한 결과 LCP 중앙값은 1,192ms에서 316ms로 줄고 FCP는 272ms에서 280ms로 늘었습니다. [테스트 조건과 실행별 측정값](https://github.com/sunujun/fold-workspace/blob/main/docs/mobile-and-sync.md)에서 실제 휴대폰에서 확인한 스크롤과 한글 검색 결과도 볼 수 있습니다.

## 포트폴리오 구현

React와 TypeScript로 만들었습니다. 약 4초 동안 “React Native로 앱을 만들고, React로 웹도 만듭니다.”라는 문장이 두 장면에 걸쳐 나타납니다. 마지막에는 네 모서리가 기기 이미지에 맞춰 움직이며 [소개 화면](docs/screenshots/portfolio-live.jpg)이 드러납니다. 스크롤하거나 Esc 또는 ‘건너뛰기’를 누르면 즉시 본문을 볼 수 있습니다. 소개 화면 오른쪽 아래에서 다시 재생할 수 있습니다.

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
| 이력서 다운로드 (A4 두 쪽) | [공개용 PDF](public/seongjun-oh-resume.pdf) |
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

이력서를 갱신할 때는 이 저장소와 [3D 포트폴리오](https://github.com/sunujun/sunujun-portfolio-3d)의 `public/seongjun-oh-resume.pdf`를 같은 공개용 PDF로 교체합니다. [이전 한 쪽 이력서 생성 스크립트](scripts/resume.py)는 비교용 파일을 `artifacts/`에만 저장합니다.

## 배포와 검증

`main`에 푸시하거나 풀 리퀘스트를 병합하면 Vercel이 [공개 포트폴리오](https://sunujun-portfolio.vercel.app/)를 자동으로 갱신합니다. 다른 브랜치에 푸시하면 변경 사항을 미리 볼 수 있는 별도 주소가 생성됩니다.

[Vercel 빌드 설정](vercel.json)에 따라 `npm ci`로 의존성을 설치하고 `npm run build`로 본문을 미리 렌더링합니다. 배포 대상은 공개 이력서 PDF가 포함된 `dist/`입니다. [GitHub Actions](.github/workflows/checks.yml)는 배포와 별도로 코드 형식과 테스트, 빌드, 글꼴 용량을 검사합니다.

- 320px, 390px, 768px, 1440px에서 가로 넘침을 점검했습니다. [모바일 첫 화면](docs/screenshots/mobile.jpg)과 [웹 프로젝트 데모](docs/screenshots/web-demo.jpg)를 확인할 수 있습니다.
- 이력 필수 정보, 회사와 프로젝트 연결, 직접 링크 판정, 앵커와 다운로드 링크를 테스트합니다. 글꼴 두 파일의 용량 상한은 550kB입니다.
- 브라우저와 스마트폰 일러스트는 생성형 이미지 도구로 만들었습니다. Fold에는 [원본 프로젝트](https://github.com/sunujun/fold-workspace)의 로고와 [보드 화면](public/fold-board.jpg)을 사용했습니다. 사용 패키지 고지는 [라이선스 폴더](public/licenses/)에 있습니다.
