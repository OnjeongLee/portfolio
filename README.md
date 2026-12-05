# 이온정 — Product Manager 포트폴리오

문제를 드러내고 기회로 바꾸는 전략가, AI 기획자 이온정의 이력서·포트폴리오 사이트입니다.

## 무엇을 만들었나
이력서·포트폴리오 PDF의 내용을 한 페이지 웹 이력서로 옮겼습니다. MES·또기요·BizQ·Stagecue 네 건을 문제 → 접근 → 결정 근거 → 결과 → 배운 점 순서의 케이스 스터디로 정리하고, 역기획 산출물과 경력·교육을 담았습니다.

## 파일
- `index.html` — 페이지 구조와 내용 (근거: `knowledge/career.md`)
- `style.css` — 화면·모바일·인쇄 스타일 (명세: `docs/design.md`)
- `script.js` — 산출물 이미지 확대 보기, 푸터 수정일 표시
- `assets/` — 포트폴리오 PDF의 산출물 페이지 이미지

## 로컬에서 여는 법
```bash
python3 -m http.server 8000
```
브라우저에서 http://localhost:8000 을 엽니다.

## 라이브 URL
https://onjeong-portfolio.vercel.app
