# Paper Trail

Node.js만으로 빌드하는 GitHub Pages 정적 블로그입니다. Ruby, Jekyll, 외부 npm 패키지가 필요하지 않습니다.

## 요구사항

- Node.js 20 이상 (권장: Node.js 22 LTS)

## 명령어

```powershell
# Markdown을 HTML·RSS·sitemap으로 생성
npm run build

# 빌드 후 로컬 미리보기 서버 실행
npm run dev
```

`npm run dev`는 `http://127.0.0.1:4173`에서 `dist/` 결과물을 제공합니다. 내용 변경 후에는 `npm run build`를 다시 실행합니다.

## 글 작성

글은 `content/posts/`에 `YYYY-MM-DD-slug.md` 이름으로 추가합니다. 각 파일은 다음 front matter를 가집니다.

```md
---
title: 새 글 제목
description: 목록과 검색 결과에 보일 짧은 설명
date: 2026-07-25 09:00:00 +09:00
category: development
tags: [GitHub Pages, CSS]
reading_time: 5
permalink: /posts/new-post/
---

여기부터 Markdown 본문입니다.
```

제목은 페이지 템플릿이 H1으로 출력하므로 본문에서는 `##`부터 사용합니다. 번호로 시작하는 소제목은 데스크톱의 오른쪽 목차와 모바일의 접이식 목차에 나타납니다. `{#section-id}`로 고정 링크를 지정할 수 있습니다.

## 배포

`.github/workflows/deploy-pages.yml`은 `main` 브랜치 push 시 `dist/`를 GitHub Pages에 배포합니다. 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 한 번만 설정하세요.

워크플로가 사용자/조직 사이트와 프로젝트 사이트의 base path를 자동으로 구분합니다. 커스텀 도메인을 사용한다면 workflow의 `SITE_URL` 값을 실제 도메인으로 바꾸세요.

## 디자인 시스템

[Microsoft Design 추출 캔버스](taste/microsoft-design/index.html)의 타이포그래피, 메뉴, 장식과 그리드를 적용했습니다. 세부 수치와 표지 제작 기록은 [DESIGN.md](DESIGN.md)에 있습니다.

- `scripts/templates.mjs`에서 홈과 하위 페이지를 생성합니다. 월간 표지의 종이 제비 또는 읽기 링크를 누르면 최신 브리프를 읽을 수 있습니다. AI 행사와 아카이브는 상단 메뉴에서 열 수 있습니다.
- `assets/css/m3/tokens.css`에 색상과 로컬 서체, `assets/css/styles.css`에 화면 배치와 컴포넌트 스타일을 정의합니다.
- `assets/js/main.js`에서 검색, 필터, 저장, 보기 방식, 목차와 모바일 메뉴를 관리합니다. 기본은 라이트 테마이며 선택한 테마와 보기 방식은 각각 `scm-theme`, `scm-layout` 키로 이 브라우저에 저장합니다.

### 콘텐츠 탐색

홈과 아카이브의 월별 필터로 브리프를 좁히고 최신순·오래된순으로 정렬할 수 있습니다. 그리드와 목록 보기 중 하나를 선택할 수 있습니다. 메뉴의 검색 버튼이나 `/` 키로 제목·요약·카테고리·태그를 검색합니다. 방향키로 결과를 이동하고 Enter로 읽거나 Escape로 닫습니다. 주제 탐색에서는 키워드로 태그를 좁힐 수 있습니다.

북마크 버튼으로 저장한 브리프는 `localStorage['scm-saved-briefs']`에 보관합니다. 저장 목록은 `?view=saved#briefs`로 바로 열 수 있으며 계정이나 서버 저장소를 사용하지 않습니다.

행사 화면은 `content/events/event.md`의 기존 월별 제목과 행사 정보를 목록으로 표시합니다. 월과 온라인·오프라인 형식을 조합해 필터링할 수 있으며 주최 측 원문을 새 창에서 엽니다. 행사 원문의 접수·일시를 그대로 제공하고 모집 상태는 임의로 추정하지 않습니다.

기존 글 주소, 주제·카테고리 주소, RSS, 사이트맵과 GitHub Pages의 `BASE_PATH` 구성을 유지합니다.

RSS 구독 버튼은 `/subscribe/`의 구독 안내로 연결됩니다. 피드 주소를 복사해 RSS 리더에 등록하거나, 안내 페이지의 최신 브리프 링크로 상세 내용을 읽을 수 있습니다. 기존 `/feed.xml`은 유지하며 각 글의 요약과 HTML 본문 전체를 함께 제공합니다. 모든 페이지의 RSS 자동 탐색 링크로도 구독할 수 있습니다.
