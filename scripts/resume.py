"""Rebuild the public A4 résumé after npm ci and pip install reportlab."""

from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "node_modules/pretendard/dist/public/static/alternative"
OUT = ROOT / "public/seongjun-oh-resume.pdf"
W, H = A4
LEFT, BODY, RIGHT = 39, 164, W - 39
INK, TEXT, MUTED = "#151C1B", "#303A38", "#546360"
ACCENT, LIME, BORDER = "#29733F", "#A6E357", "#D5DEDA"

for name in ("Regular", "Bold"):
    pdfmetrics.registerFont(TTFont(name, str(FONTS / f"Pretendard-{name}.ttf")))

pdf = Canvas(
    str(OUT), pagesize=A4, pageCompression=1,
    initialFontName="Regular", initialFontSize=10, lang="ko-KR",
)
pdf.setAuthor("오성준")
pdf.setTitle("오성준 | 모바일 앱 개발자 이력서")
pdf.setSubject("React Native · iOS · Android · Swift · Kotlin · TypeScript · React")
pdf.setCreator("Seongjun Oh")


def text(x, y, value, size=10.4, color=TEXT, bold=False, end=RIGHT):
    face = "Bold" if bold else "Regular"
    width = pdfmetrics.stringWidth(value, face, size)
    if x + width > end + 0.1:
        raise ValueError(f"Text exceeds the column by {x + width - end:.1f} pt: {value}")
    pdf.setFillColor(HexColor(color))
    pdf.setFont(face, size)
    pdf.drawString(x, H - y, value)
    return x + width


def rule(y, x=LEFT, end=RIGHT, width=0.6, color=BORDER):
    pdf.setStrokeColor(HexColor(color))
    pdf.setLineWidth(width)
    pdf.line(x, H - y, end, H - y)


def contact(y, label, value, url):
    text(395, y, label, 9.7, MUTED, True, end=436)
    end = text(438, y, value, 10.2, INK)
    rule(y + 2, 438, end, 0.45, "#93ABA1")
    pdf.linkURL(url, (437, H - y - 4, end + 1, H - y + 10), relative=0, thickness=0)


def role(y, dates, company, title):
    text(LEFT, y, dates, 10.25, MUTED, True, end=BODY - 5)
    end = text(BODY, y, company, 13.3, INK, True)
    text(end + 9, y, title, 10.2, MUTED, True)


def project(y, dates, name, line1, line2):
    text(LEFT, y, dates, 9.4, MUTED, end=BODY - 5)
    text(BODY, y, name, 11.35, ACCENT, True)
    text(BODY, y + 15.5, line1)
    text(BODY, y + 30.2, line2)


def web_project(y, title, kind, action, url, *lines):
    action_width = pdfmetrics.stringWidth(action, "Bold", 9.6)
    start = RIGHT - action_width - 12
    end = text(BODY, y, title, 11.8, INK, True)
    text(end + 8, y, kind, 9.8, MUTED, end=start - 5)
    text(start, y, action, 9.6, ACCENT, True)
    pdf.setStrokeColor(HexColor(ACCENT))
    pdf.setLineWidth(1)
    pdf.line(RIGHT - 7, H - y + 1, RIGHT - 1, H - y + 7)
    pdf.line(RIGHT - 6, H - y + 7, RIGHT - 1, H - y + 7)
    pdf.line(RIGHT - 1, H - y + 7, RIGHT - 1, H - y + 2)
    pdf.linkURL(url, (BODY, H - y - 4, RIGHT, H - y + 12), relative=0, thickness=0)
    for i, line in enumerate(lines, 1):
        text(BODY, y + 15.5 * i, line)


rule(27, width=1.2, color=INK)
rule(27, end=LEFT + 56, width=3.5, color=LIME)
end = text(LEFT, 70, "오성준", 33, INK, True)
text(end + 15, 69, "모바일 앱 개발자", 14.9, ACCENT, True, end=388)
contact(45, "Email", "tiger8708@gmail.com", "mailto:tiger8708@gmail.com")
contact(61, "GitHub", "github.com/sunujun", "https://github.com/sunujun")
contact(77, "Velog", "velog.io/@sunujun", "https://velog.io/@sunujun/posts")

text(LEFT, 96, "React Native로 iOS와 Android 앱을 만들고, Swift와 Kotlin으로 네이티브 모듈을 개발합니다.", 12, INK, True)
text(LEFT, 114, "기획 검토부터 양대 스토어 출시와 운영까지 맡았습니다. 채팅 화면의 평균 렌더링 시간을 60% 줄였습니다.", 11.2)
rule(131)

end = text(LEFT, 155, "경력", 15.5, INK, True)
text(end + 10, 154, "4년 2개월", 11, ACCENT, True)

role(179, "2025.01 - 2026.06", "더블티", "모바일 개발자 · 연구원")
project(
    201, "2025.12 - 2026.03", "DoubleUWorks  ·  실시간 채팅",
    "Zustand 구독 범위를 좁혀 새 메시지가 올 때 기존 말풍선을 다시 그리지 않도록 했습니다.",
    "같은 기기와 데이터로 측정한 평균 렌더링 시간이 20ms에서 8ms로 60% 줄었습니다.",
)
project(
    250, "2025.01 - 2025.06", "자동 근태 관리  ·  BLE 비콘과 지오펜싱",
    "지오펜싱으로 건물 출입을 감지하고 BLE 비콘으로 실내 위치를 판별해 출퇴근을 기록했습니다.",
    "약 20명의 1년간 출퇴근 기록을 실제 내역과 대조한 결과 누락과 오탐은 0건이었습니다.",
)
project(
    299, "2025.07 - 2025.11", "헤임달  ·  외국인 근로자 안전교육",
    "텍스트와 음성, 카메라로 입력한 내용을 15개 언어로 번역하는 기능을 개발했습니다.",
    "Swift와 Kotlin으로 음성 인식·PDF 모듈을 만들고 두 플랫폼의 빌드 6종을 관리했습니다.",
)
project(
    348, "2026.02 - 2026.06", "JikguRound  ·  B2B 직거래",
    "구매자의 요청과 공급자의 제안을 같은 앱에서 채팅과 견적 매칭으로 연결했습니다.",
    "디자인 시스템과 인증 흐름을 설계하고 공급사별로 묶어 결제하는 장바구니를 구현했습니다.",
)
project(
    397, "2025.08 - 2026.06", "AI 코딩 에이전트  ·  개발 프로세스 개선",
    "Claude Code에 팀의 개발 규칙을 반영하고 테스트와 코드 리뷰를 자동화했습니다.",
    "팀원 8명이 이 방식을 도입한 뒤 코드 리뷰에서 코딩 규칙 위반 지적이 한 건도 없었습니다.",
)

rule(441)
role(461, "2024.08 - 2024.12", "더블유쓰리컴퍼니", "Moji")
text(BODY, 478, "사용자 필터와 매칭 기능을 개발하고 채팅 오류를 수정했습니다.")
text(BODY, 493, "팀에 코드 리뷰를 도입하고 App Store와 Google Play 배포를 맡았습니다.")

rule(507, x=BODY)
role(527, "2022.01 - 2022.03", "콩랩스", "MeCute")
text(BODY, 544, "MeCute의 다국어 지원과 빌드 자동화에 참여하고 양대 스토어에 앱을 출시했습니다.")

rule(558, x=BODY)
role(578, "2020.01 - 2022.01", "콩스튜디오코리아", "MeCute")
text(BODY, 595, "초기 기획부터 참여해 화면 구조와 탐색 동선을 설계하고 프로필 스와이프를 구현했습니다.")

rule(612)
text(LEFT, 636, "웹 프로젝트", 15.5, INK, True)
web_project(
    635, "Fold", "실시간 협업 도구  ·  Next.js, SSE, Yjs",
    "개발 사례 보기", "https://sunujun-portfolio.vercel.app/#project-fold",
    "가상 스크롤을 적용해 로컬 테스트에서 처음 그리는 카드를 1,000개에서 35개로 줄였습니다.",
)
web_project(
    672, "컨퍼런스 세션 플래너", "React  ·  시간 중복 확인과 캘린더 저장",
    "데모 체험하기", "https://sunujun-portfolio.vercel.app/#project-conference",
)
web_project(
    692, "3D 스크롤 포트폴리오", "Three.js  ·  키보드 스위치 분해와 조립",
    "사이트 보기", "https://sunujun-portfolio-3d.vercel.app/",
)
rule(710)
text(LEFT, 730, "기술", 15, INK, True)
text(BODY, 729, "React Native, Swift, Kotlin, TypeScript, React, JavaScript", 10.8, INK, True)
text(BODY, 745, "Zustand, React Query, Firebase, Jest, GitLab, Jenkins", 10.6)
rule(761)
text(LEFT, 788, "학력", 15, INK, True)
end = text(BODY, 787, "건국대학교", 11.5, INK, True)
end = text(end + 9, 787, "컴퓨터공학부 학사", 10.6)
text(end + 16, 787, "2017.03 - 2024.08", 10.1, MUTED)
pdf.showPage()
pdf.save()
