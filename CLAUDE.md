# gorong_gorong 프로젝트 규칙

공통 코드 스타일은 `~/.claude/CLAUDE.md`를 따르고, 이 파일에는 이 프로젝트가 실제로 쓰는 방식과 값을 적는다. 이 프로젝트의 기존 방식을 우선하고, 다른 프로젝트 방식으로 바꾸거나 기존 코드를 옮기지 않는다.

## 이 프로젝트가 쓰는 방식 (히어로 작업 전 커밋 `ebe07f0` 기준으로 확인)
- 단위: px 중심 (px 326곳, vh 21곳, vw 2곳, rem 0곳). 세로 영역 높이는 vh
- 미디어쿼리: 파일 맨 끝 `/* 미디어쿼리 */` 아래에 한꺼번에 모음. 형식은 `@media screen and (max-width: 650px)`
- 클래스 이름: BEM 안 씀. snake_case(`main_visual`, `text_wrap`, `item_inner`) + kebab-case(`section-02`, `depth-01`, `gnb-01`)
- JS 시작 방식: `index.html` `<head>` 인라인 스크립트 전체를 `window.onload = () => { ... }` 안에 작성 (jQuery는 그 안에서 `$(function(){})`로 일부만 사용)
- CSS 들여쓰기 4칸, 선택자는 HTML 계층 전체를 이어 쓰는 방식

## 폴더 구조
- `index.html` 한 페이지, 스크립트는 `<head>`에 인라인 (히어로 스크럽만 `js/hero-scrub.js`)
- `css/` : `main.css`(맨 위에서 `reset.css`, `common.css`를 @import), 폰트는 `font/memoment/`
- `img/` : 섹션 이미지(`main2-1.jpg`, `header-1.svg` 식), 히어로 프레임은 `img/duckbae/pc`, `img/duckbae/mobile`
- `lib/` : jquery 로컬 파일, `덕배/`·`참고/`·`스크린샷/` : 작업 자료 (사이트에서 쓰지 않음)

## 브레이크포인트 (max-width, 파일 끝에 모음)
1700 / 1200 / 900 / 760 / 650 / 550 / 500 / 380px
- 모바일 판단은 650px 이하 (히어로 JS도 같은 기준)

## 색상
- 글자 `#222222`, 배경 `#F2F2F2`, 테두리 포인트 `#FAE38C` (common.css `:root`에 변수로 정의)
- 로딩 배경 그라데이션 `#FFFAF5` → `#FFEEF3`, 히어로 배경 크림 `#FFF6E5`, 보조 회색 `#C9C9C9`, `#B7B2B2`

## 폰트
- 제목·강조: `MemomentKkukkukkR` (로컬 @font-face, weight normal)
- 본문: `Pretendard Variable`, weight 500

## 쓰는 라이브러리
- jQuery 3.7.1, Swiper 11, AOS 2.3.1, GSAP 3.12.2 + ScrollTrigger (전부 CDN)
