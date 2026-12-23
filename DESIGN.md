# SCM2 AI News 디자인 가이드

[참고 영상](https://www.threads.com/@faizanless/post/DhQIdGVDhYH)의 여행 대시보드에서 둥근 색상 카드, 숫자 표시판, 흰 재단선이 있는 스티커를 가져와 월간 뉴스에 맞게 구성했습니다.

## 스티커와 색상

- [SVG 스티커](assets/art)는 짙은 남색 윤곽선과 흰 테두리를 사용합니다. 그림자는 [스타일시트](assets/css/styles.css)의 .sticker에서 조정합니다. 같은 링크 안의 글자가 기능을 설명하므로 장식 이미지의 alt는 비웁니다.
- 홈의 파란 파도 위에는 AI 모자를 쓴 아기 물범 기자가 서핑합니다. 발행월, 제목, 소개, 삽화가 하나의 최신 호 링크입니다. 노란 달력은 행사, 분홍색 바탕의 돋보기는 주제 탐색, 폴더는 아카이브로 연결됩니다.
- [템플릿](scripts/templates.mjs)의 issueArt는 1월부터 12월까지 목록과 기사 제목에 쓰이는 스티커 이름입니다. 기사 제목 아래에는 대형 표지 없이 목차와 본문을 배치합니다.
- 본문과 제목은 Pretendard를 사용합니다. 다크 모드에서도 밝은 색상 카드 위에는 짙은 글자를 놓습니다. Motion이 꺼져 있거나 운영체제에서 동작 줄이기를 요청하면 스티커는 움직이지 않습니다.

## 화면 구성

- 콘텐츠 최대 폭은 1240px입니다. 960px 이하에서는 메뉴가 접히고 바로가기가 표지 아래로 이동합니다. 740px 이하에서는 아카이브가 한 줄 전체를 차지합니다.
- 브리프 그리드는 961px 이상 3열, 621~960px 2열, 620px 이하 1열입니다. 모바일 목록 보기에서는 월 표기와 겹치지 않도록 썸네일에 스티커만 표시합니다.

## 이전 타자기 삽화 제작 기록

내장 이미지 생성 도구로 시안 17번을 참고해 [타자기 삽화](assets/art/typewriter.webp)를 제작했습니다. 투명 배경을 유지한 1536 × 1024 WebP입니다.

> Create one high resolution landscape 3:2 editorial hero illustration with true transparent background, a faithful full-sized new version of ONLY choice 17, the BOTTOM LEFT illustration of the supplied contact sheet. The reference sheet is for the visual style, composition, and materials of panel 17 only. Output a single isolated artwork of the orange typewriter and the fan of paper from 17. NO grid, NO number, no annotations, no text, no logos.
Recreate that delightful design in a refined tactile photorealistic miniature still life with a subtle vintage print grain. On the lower LEFT sits a substantial tangerine orange retro mechanical typewriter, gorgeous midcentury enamel metal body with rounded corners, fine silver levers, black platen, deep black key bed with staggered rows of small round ivory keys. Three-quarter front view, slightly from above, angled a little to the right with the keyboard projecting toward the bottom right, like the reference. Exquisite convincing details. The typewriter occupies about 58 percent of total image width. A thick stack of blank warm cream paper feeds from the platen, rises upward in an elegant arched curl, twisting and fanning outward into a spectacular rainbow of individual broad paper strips across the upper RIGHT. Exactly the gestural shape of the reference: one tight sweeping curved fold that opens out into a generous flared fan of separate curling paper pages, each bending up or down with a crisp cut tip, spaced with air between them, suspended in midair. Bright saffron yellow, fresh green, turquoise, rich azure blue, violet, pink, orange, coral and ivory in order from top to bottom. Visible cut edges, paper fibers, satisfying shadows between the layers and a flowing rhythm. Keep the rainbow pages as prominent and vibrant as the typewriter. Crisp, sophisticated editorial art direction. Soft directional studio light, subtle feathered contact shadow right underneath the machine. A unified and dramatic lower-left to upper-right diagonal composition. Fill the landscape frame as much as possible with the complete silhouette while allowing a small safe margin on all sides, nothing cropped. No other objects or decoration, no added shapes. All open space around subject and gaps between pages completely transparent.

## 이전 월별 표지 프롬프트

각 월의 문장 뒤에 아래 공통 문장을 덧붙였습니다.

> A premium conceptual editorial cover illustration for a design-led technology magazine. A gorgeous, tactile, photorealistic art directed 3D render, real materials, cinematic lighting, high design, subtle richness of detail, no clutter. Landscape widescreen 16:9 composition, full bleed. Keep the focal subject large and centered and allow breathing space at top and bottom for a 16:9 crop. No typography, letters, numerals, logos, captions, borders, overlays or watermarks.

### [11월호 · 공공의료와 AI](assets/art/issue-11.webp)

> Medicine and human-centered AI. A stunning monumental realistic anatomical human heart cast in transparent cherry red, rose and luminous salmon glass, with delicate flowing blood vessels and a few finely detailed small white cosmos blossoms and fresh green stems growing from the openings at its top. A tiny petal drifting. Poetic, optimistic, clean and sculptural, no gore. The heart floats tilted diagonally in a bright pale powder-blue sky backdrop with a soft cloudy gradient. Clear warm sunlight from top left, lovely refracted colors. Keep the whole heart with its flowers inside the frame, dominant central subject.

### [10월호 · 자동차 산업의 피지컬 AI](assets/art/issue-10.webp)

> Physical AI in car manufacturing. A miniature tangerine-orange industrial robot arm with intricately articulated circular metal joints and black cables reaching from left, delicately fitting a tiny silver wheel onto a pastel ivory vintage futuristic concept car model, side view, car facing right. Tangible studio diorama. Entire subjects readable as a composition with a strong industrial design silhouette. Luminous golden yellow-orange seamless environment and warm orange floor, long shadows cast to the right, afternoon sunshine. Simple and beautifully engineered.

### [9월호 · 유체의 움직임과 수학](assets/art/issue-9.webp)

> The mathematics of fluid motion. An immense crystal-clear ocean-blue water wave curling into the silhouette of the number-like golden spiral inside a transparent perfectly cut cubic glass aquarium with no frame, standing alone on a reflective deep midnight blue floor. The crest of the vivid turquoise wave splashes slightly out of the top of the cube, white spray frozen in midair. Three quarter angle showing front and right face, stunning shafts of light and brilliant caustics. A rich indigo to deep blue seamless studio background. One iconic cube, centered, almost filling the frame vertically.

### [8월호 · 휴머노이드](assets/art/issue-8.webp)

> Humanoid robotics. Closely framed 3/4 portrait of an original beautifully engineered research humanoid robot looking up and toward the right in profile. Glossy warm white ceramic plates with exquisite tiny silver mechanical details and dark articulated neck, a sleek black glass visor with a single gentle cyan optical light, no mouth. Elegant and intelligent, industrial precision with a characterful face. Soft sage and mint-green studio background with diagonal strokes of light. A crisp rim light. Head fully visible with shoulders cropped by the lower edge. No other subjects.

### [7월호 · 에이전트 제어 장치](assets/art/issue-7.webp)

> Physical interfaces for controlling AI agents. Macro low angle still life of an irresistible small retro-futurist industrial design controller, a single large translucent cherry red keycap bearing a raised white triangular PLAY icon on top, a polished silver knurled rotary dial beside it and two small cream keys, a coiled vermilion cable trailing to the left. Off-white rounded rectangular aluminum case. Tilt the device diagonally across the composition. A blush coral-pink seamless studio background, dramatic soft-edged shadows and rich reflections, exquisite tactile realism.

### [6월호 · AI 인프라와 서울](assets/art/issue-6.webp)

> An AI data center for a city. A miniature futuristic Seoul skyline rises from the surface of one enormous square blue-violet central processor like a detailed architectural scale model. Gleaming silver and frosted lavender glass towers with one slender needle tower and violet server blocks amid them, with a few miniature trees. Silver metal chip with intricate gold contacts on a pastel lilac circuit board that covers the whole background. Three-quarter isometric close up, long diagonal morning shadows and soft mist in the distance, warm sun on tower edges. Beautifully composed technological cityscape.

### [5월호 · 오픈소스 모델](assets/art/issue-5.webp)

> Open source intelligence. A single huge open padlock with a clear thick aquamarine translucent glass lock body, a traditional keyhole cutout, an elegant brushed chrome open shackle pointing to the upper right. A delicate bright orange monarch butterfly is landing on the open end of the shackle, vivid wings opened. A quiet moment captured in sunlight on a seamless pale warm butter yellow studio floor and background. Beautiful caustics, shadows and glass refraction. Strong unmistakable silhouette in three-quarter view with a slight lean.
