# SCM2 AI News 디자인 가이드

[Microsoft Design 추출 캔버스](taste/microsoft-design/index.html)의 Header, Mobile, Article을 기준으로 구성했습니다. 첫 화면은 밝은 바탕과 세리프 활자를 살려 SCM2만의 월간 표지로 만들었습니다. 원본 사진이나 문구는 사이트에 넣지 않았습니다.

## 첫 화면

- [제호](assets/brand-mark.svg)는 접힌 종이를 나타내는 단색 기호와 Lora로 조판한 SCM2 AI News로 구성합니다. [파비콘](assets/favicon.svg)과 [홈 화면 아이콘](assets/brand-mark.png)에도 같은 기호를 씁니다.
- **AI in Review**는 최근 발행월과 이번 호의 질문을 왼쪽에, 주황색 타자기에서 색색의 종이가 펼쳐지는 삽화를 오른쪽에 배치합니다. 모바일은 발행월, 제호, 삽화, 질문, 읽기 링크 순서입니다.
- 타자기 삽화나 읽기 링크를 누르면 최신 호로 이동합니다. [홈 템플릿](scripts/templates.mjs)의 `hero()`는 2026년 11월호에 별도의 질문을 표시합니다. 다른 호가 발행되면 해당 글의 설명을 사용합니다.
- 타자기 위에 포인터를 올리면 삽화가 살짝 확대됩니다. Motion을 끄거나 운영체제의 동작 줄이기를 설정하면 확대 효과가 사라집니다.
- 한글 기사와 인터페이스에는 Pretendard와 시스템 한글 글꼴을 사용합니다. 영문은 Lora와 Open Sans를 [로컬](assets/font)에서 제공합니다.

## 배치와 간격

| 요소 | 기준 |
| --- | --- |
| 색 | 라이트 배경 #fafafa, 글자 #2e2e2e, 요약 #666666. 다크 모드에서는 배경과 글자 색을 바꾸고 요약에는 #b3b3b3을 사용합니다. |
| 공통 헤더 | 로고 기호 16px, 제호 17/20px, 메뉴 글자 14/20px. 데스크톱에서는 로고, 메뉴, 도구 버튼의 클릭 영역을 높이 40px로 맞추고 한 줄에 가운데 정렬합니다. |
| 데스크톱 헤더 | 1440px 기준 좌우 여백 약 48px, 높이 108px, 가운데 메뉴 폭 432px입니다. |
| 모바일 헤더 | 960px 이하에서는 높이 53px입니다. 제호는 가운데에 두고 오른쪽에서 메뉴를 엽니다. |
| 월간 표지 | 741px 이상에서 본문과 삽화를 45대55로 나눕니다. 740px 이하에서는 한 열로 구성합니다. |
| 월간 브리프 | 961px 이상 3열, 621~960px 2열, 620px 이하 1열입니다. 큰 화면의 열 간격은 화면 폭의 3.33%, 줄 간격은 96px입니다. |
| 표지 | 16대9, 반경 5px. 표지와 제목 사이 24px, 요약 앞 8px, 메타데이터 앞 24px입니다. |

[토큰 파일](assets/css/m3/tokens.css)과 [스타일시트](assets/css/styles.css)에서 조정합니다.

## 히어로 삽화

내장 이미지 생성 도구로 시안 17번을 참고해 [타자기 삽화](assets/art/typewriter.webp)를 제작했습니다. 투명 배경을 유지한 1536 × 1024 WebP입니다.

> Create one high resolution landscape 3:2 editorial hero illustration with true transparent background, a faithful full-sized new version of ONLY choice 17, the BOTTOM LEFT illustration of the supplied contact sheet. The reference sheet is for the visual style, composition, and materials of panel 17 only. Output a single isolated artwork of the orange typewriter and the fan of paper from 17. NO grid, NO number, no annotations, no text, no logos.
Recreate that delightful design in a refined tactile photorealistic miniature still life with a subtle vintage print grain. On the lower LEFT sits a substantial tangerine orange retro mechanical typewriter, gorgeous midcentury enamel metal body with rounded corners, fine silver levers, black platen, deep black key bed with staggered rows of small round ivory keys. Three-quarter front view, slightly from above, angled a little to the right with the keyboard projecting toward the bottom right, like the reference. Exquisite convincing details. The typewriter occupies about 58 percent of total image width. A thick stack of blank warm cream paper feeds from the platen, rises upward in an elegant arched curl, twisting and fanning outward into a spectacular rainbow of individual broad paper strips across the upper RIGHT. Exactly the gestural shape of the reference: one tight sweeping curved fold that opens out into a generous flared fan of separate curling paper pages, each bending up or down with a crisp cut tip, spaced with air between them, suspended in midair. Bright saffron yellow, fresh green, turquoise, rich azure blue, violet, pink, orange, coral and ivory in order from top to bottom. Visible cut edges, paper fibers, satisfying shadows between the layers and a flowing rhythm. Keep the rainbow pages as prominent and vibrant as the typewriter. Crisp, sophisticated editorial art direction. Soft directional studio light, subtle feathered contact shadow right underneath the machine. A unified and dramatic lower-left to upper-right diagonal composition. Fill the landscape frame as much as possible with the complete silhouette while allowing a small safe margin on all sides, nothing cropped. No other objects or decoration, no added shapes. All open space around subject and gaps between pages completely transparent.

## 월별 표지

내장 이미지 생성 도구로 제작한 [월호 표지](assets/art)는 1672 × 941 WebP입니다. 새 호를 발행할 때는 [템플릿](scripts/templates.mjs)의 `issueCovers`에 발행 연월과 이미지 이름을 추가합니다.

## 월별 표지 프롬프트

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
