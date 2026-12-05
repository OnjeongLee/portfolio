# design.md — 이력서 사이트 디자인 명세 v2 (2단 · 상단 띠 · 노란 연락처 띠)

## 1. 색 (CSS 변수로 선언, 이 6개 외 사용 금지)
--bg:      #EDEDED   종이 배경(페이지 전체)
--bg-soft: #DCDCDC   프로필 원 뒤 받침 사각형
--ink:     #222222   상단 띠 · 이름 · 제목 · 타임라인 점
--ink-2:   #5F5F5F   본문 · 보조 글자
--line:    #BDBDBD   1px 구분선
--accent:  #F2C230   노란 연락처 띠 한 곳에만 (글자·링크·제목에는 쓰지 않는다 — 밝은 배경에서 안 읽힌다)

## 2. 글자
본문 폰트: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont,
           system-ui, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif
           (숫자·기간도 같은 폰트, font-variant-numeric: tabular-nums. 모노 폰트는 쓰지 않는다)
웹폰트 로드(이 한 줄만 허용):
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">

| 역할 | 크기(넓은 화면 / 좁은 화면) | 굵기 | 행간 | 자간 | 색 |
|---|---|---|---|---|---|
| 이름 1줄째(영문 이름, 대문자) | 48px / 34px | 300 | 1.1 | 0.02em | --ink |
| 이름 2줄째(한글 이름) = h1 | 48px / 34px | 800 | 1.1 | 0 | --ink |
| 직함(이름 아래) | 13px | 600 | 1.5 | 0.24em | --ink |
| h2 섹션 제목(영문 대문자) | 16px | 700 | 1.3 | 0.24em | --ink |
| h3 항목 제목 | 15px | 700 | 1.4 | 0 | --ink |
| 항목 둘째 줄(조직·역할·기간) | 14px | 500 | 1.5 | 0 | --ink |
| 본문·불릿 | 15px | 400 | 1.75 | 0 | --ink-2 |
| 캡션(시기·기술·수정일) | 13px | 400 | 1.5 | 0 | --ink-2 |
영문 이름이 없으면 이름은 한글 한 줄만. 영문 이름·섹션 제목은 text-transform: uppercase.
섹션 제목 글자: ABOUT ME / EXPERIENCE / PROJECTS / EDUCATION / SKILLS / AWARDS (내용은 한글)
직함: career.md 프로필에 있는 낱말로만 12자 안팎(예: 학과·학년 또는 직무). 없으면 생략.
한글 줄바꿈: word-break: keep-all; overflow-wrap: anywhere.
좁은 화면 = 폭 720px 이하(중단점은 이것 하나).

## 3. 배치·간격
간격 단위: 여백·간격(margin·padding·gap)은 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64px 만 사용
           (이 문서에 따로 적힌 폭·높이 값은 적힌 대로 쓴다)
종이: 가운데 정렬, max-width 960px, 좌우 여백 48px(좁은 화면 20px). body 배경도 --bg.
본문 2단 그리드: 왼쪽 사이드바 240px / 사이 간격 40px / 오른쪽 본문 나머지
  사이드바(위→아래): 프로필 원 · EDUCATION · SKILLS · AWARDS
  본문(위→아래):     ABOUT ME · EXPERIENCE · PROJECTS
좁은 화면: 1단. 순서는 헤더 → ABOUT ME → EXPERIENCE → PROJECTS → EDUCATION → SKILLS → AWARDS,
           프로필 원은 숨긴다.
섹션 사이 48px · 항목 사이 32px · 각 섹션에 id (about, experience, projects, education, skills, awards)
모서리 0 (원만 둥글게) · 그림자 없음 · 그라데이션 없음

## 4. 부품 (이 9개만 만든다. 사진은 쓰지 않는다)
1) 상단 띠   — 화면 전체 폭, 높이 32px, --ink. 맨 위에 붙는다.
2) 헤더     — 상단 띠 아래 여백 40px. 왼쪽: 이름(2줄) + 직함. 오른쪽: 연락처 목록 + 노란 띠.
   연락처 목록: 이메일 · GitHub (career.md 에 포트폴리오 주소가 있으면 한 행 더). 전화·주소는 넣지 않는다.
               행 높이 40px, 글자 14px --ink 오른쪽 정렬, 행 사이 1px --ink 선. 글자는 링크(밑줄 없음, hover 밑줄).
   노란 띠:   연락처 목록 오른쪽에 붙은 폭 40px 세로 띠(--accent). 화면 맨 위(top 0, 상단 띠 위에 겹침)에서
               시작해 연락처 마지막 행 아래 8px까지 내려온다. 각 행 높이에 맞춰 아이콘 1개씩 가운데 정렬.
   아이콘:    인라인 SVG 16px, stroke --ink 1.5px, fill 없음. 봉투(이메일) · 사슬 고리(링크) 두 모양만.
   좁은 화면: 연락처 목록이 이름 아래로 내려가 왼쪽 정렬, 아이콘은 글자 왼쪽에 둔다.
               노란 띠는 오른쪽 위에 폭 32px · 높이 64px 꼬리표로만 남긴다(top 0, right 20px).
3) 프로필 원 — 사이드바 맨 위. 받침 사각형(--bg-soft, 폭 100%, 높이 136px) 위에 지름 152px 원(--ink)이
               가운데 정렬로 아래쪽 절반쯤 걸친다(원이 사각형 아래로 56px 내려옴).
               원 안에는 이름 이니셜(한글이면 성 한 글자) 48px · 굵기 300 · 색 --bg.
4) 섹션 제목 — h2 영문 대문자. 아래 8px에 전체 폭 1px --line 선, 그 선 왼쪽 끝 위에 폭 32px · 높이 3px --ink 막대.
5) 소개     — ABOUT ME. 왼쪽에 큰 따옴표 기호 "❞"(28px, --ink), 오른쪽에 한 줄 소개 본문.
6) 타임라인 항목 — EXPERIENCE · PROJECTS 에 사용.
   섹션 왼쪽에 1px --ink-2 세로선, 항목마다 제목 높이에 지름 8px --ink 점. 내용은 선에서 24px 들여쓴다.
   경력:    h3 역할 / 둘째 줄 "조직 | 기간" / 불릿 최대 3개 / 결과 한 줄(굵기 600, --ink)
   프로젝트: h3 이름 / 둘째 줄 "팀·내 역할 | 기간" / 불릿 최대 3개 / 결과 한 줄(굵기 600, --ink)
             / 쓴 기술 "Flask · SQLite"(캡션) / 링크 주소 글자 그대로(github.com/…, 캡션, 밑줄)
   불릿은 작은 둥근 점, 왼쪽 들여쓰기 16px. career.md 에 없는 줄은 만들지 않는다.
7) 사이드 항목 — EDUCATION · AWARDS 에 사용. h3 내용(학교·학과 / 상·자격 이름) / 보조 한 줄(캡션) / 시기(캡션)
8) 기술 목록 — SKILLS. 한 줄에 하나, 14px --ink-2, 행 높이 28px, 앞에 작은 둥근 점.
               숙련도 막대·퍼센트·별점은 그리지 않는다(이력서에 근거가 없는 수치).
9) 푸터     — 위 1px --line 선, "마지막 수정일 YYYY.MM.DD" 캡션 가운데 정렬(오늘 날짜. 이 날짜만 career.md 밖 내용 허용)

## 5. 상태·접근성
링크: 색은 주변 글자와 같게, hover 시 밑줄. :focus-visible 은 2px --ink 외곽선(offset 4px)
본문 대비 4.5:1 이상 · 제목 태그는 h1 한 번(한글 이름), h2→h3 순서 · 아이콘 SVG에는 aria-hidden="true"
움직임 없음(script.js 는 푸터 날짜 표시 등 최소한만, 없어도 화면이 온전해야 한다)

## 6. 인쇄 (@media print) — Ctrl+P 하면 A4 이력서 PDF가 되게
목표: A4 두 장 이내. @page 여백 12mm. 종이 좌우 여백 0. 본문 13px · 섹션 사이 24px · 항목 사이 16px · 이름 34px
배치: 2단 그리드를 그대로 유지(사이드바 200px, 간격 24px). 프로필 원은 지름 112px · 받침 높이 96px
색: body 배경은 흰색. 상단 띠·노란 띠·프로필 원·받침은 print-color-adjust: exact 로 색을 살린다
링크: 주소를 글자로 이미 보여 주므로 a::after 로 URL을 덧붙이지 않는다
쪽 나눔: 항목은 break-inside: avoid, 섹션 제목은 break-after: avoid(제목만 쪽 끝에 남지 않게)
