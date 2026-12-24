# 올드포뮬러 사진 기록

사진은 모두 Codex의 내장 이미지 생성과 이미지 편집으로 만들었습니다. 나오는 손은 실제로 없는 성인의 손이고 제품도 실제 상품이 아닙니다. 파일은 `public/sample/`에 있습니다.

| 종류 | 크기 | 비율 | 쓰는 곳 |
| --- | --- | --- | --- |
| `pack-{상품 id}` | 키 1000 이하 | 병마다 다름 | 바탕을 지운 병. 선반, 목록, 성분, 상세 |
| `{상품 id}` | 750×1000 | 3:4 | 같은 벽과 선반 앞에 병을 합친 사진. 장바구니, 주문, 공유 미리보기 |
| `wall-wide` | 1920×1080 | 16:9 | PC 첫 화면의 빈 선반 |
| `wall-tall` | 1080×1620 | 2:3 | 휴대폰 첫 화면. 같은 벽을 세로로 다시 편집 |
| `wall-cell` | 1080×1440 | 3:4 | 목록 한 칸과 상세 |
| `raw-*`, `texture-*` | 1000×1000 | 1:1 | 원료와 질감 |
| `scene-*` | 1120×1400 | 4:5 | 홈 진열, 상세 |

## 새 사진을 만들 때

- 병은 네 개씩 한 장에 나란히 만들면 빛과 각도가 똑같습니다. 유리병은 순백 바탕, 알루미늄은 초록 바탕에 놓고 지웁니다. 첫 장(`pack-a`)을 다음 장에 참고로 붙입니다.
- 바깥에서 이어진 흰 바탕만 지웁니다. 라벨은 누르스름해서 남습니다. 자른 병은 가장자리에 딱 맞아야 선반에 뜨지 않습니다.
- 선반 사진은 비워 두고, 선반 윗면이 위에서 몇 %인지 재서 `line`에 적습니다. 좌우를 뒤집어 이어도 타일 줄이 맞게 줄눈에서 자르고, 선반이 기울면 폅니다.
- 글자가 얹히는 벽은 줄눈을 옅게 했습니다.

## 여러 번 쓰는 문장

- **[LOOK]** Photorealistic high-end product photograph shot on a large format camera with a long lens. Even, soft, frontal overcast light with only very faint short shadows. Restrained palette: grey-white, black, amber brown glass and warm cream paper only. Quiet, precise, expensive, never a 3D render look, never rustic or vintage-dirty. No text, no letters, no numbers, no logo, no watermark, no border.
- **[PACK]** One brand line: thick real amber brown glass, clearly translucent with deep brown edges and warmer lighter brown centre, matte black caps, pumps and droppers, and ONE completely blank warm cream uncoated paper label (#efe7d6) wrapped flat on the front of each container, with crisp straight edges, horizontally centred. The label is large and totally empty: no text, no lines, no letters.
- **[LINEUP]** Landscape 3:2 photograph, orthographic straight-on elevation at eye level with no perspective, no tilt and no top view. Containers stand side by side in ONE row on the same invisible baseline at 92 percent of the image height, with wide empty gaps between them so that nothing touches or overlaps. The background is a completely flat uniform colour to every edge, with NO shadow, NO reflection, NO floor line and NO gradient, as if every container were already cut out.
- **[TILE]** A wall of small square glazed ceramic tiles, about 10 cm each, slightly uneven handmade glaze in cool grey-white (#e9ebe8), thin pale grey grout lines perfectly horizontal and vertical. One single thick plain white-painted shelf board runs straight across the whole width from the left edge to the right edge, perfectly horizontal, seen exactly straight-on at eye level so only its front edge and no top surface is visible, with a very soft thin shadow directly below it. The shelf and the wall are completely EMPTY: no objects, no brackets, no hooks.

## pack-a

- **pack-a**: [LINEUP] Background: PURE WHITE (#ffffff). Exactly four containers from left to right: (1) a tall slim straight round toner bottle with a short neck and a black screw cap, the tallest, 88 percent of the image height; (2) a classic round-shouldered bottle with a black screw cap, wide body, 66 percent of the image height; (3) a slim round bottle with a black fine-mist spray head and no overcap, 72 percent of the image height; (4) a big wide round bottle with a black lotion pump with its nozzle pointing left, 84 percent of the image height. [PACK] [LOOK]

## wall

- **wall-wide**: Landscape 16:9 photograph, full bleed. [TILE] The top edge of the shelf board is at exactly 76 percent of the image height from the top and the board is 4 percent of the image height thick. Below the shelf the same tiles continue to the bottom edge. Light is perfectly even from left to right with no vignette. [LOOK]

## pack-b

- **pack-b**: [LINEUP] Background: PURE WHITE (#ffffff). Exactly four NEW containers of the same brand line as the attached photo, from left to right: (1) a tall slender rounded-square bottle with a slim black pump, nozzle pointing left, 88 percent of the image height; (2) a medium round bottle with soft shoulders and a black pump, nozzle pointing left, 72 percent of the image height; (3) a small slim dropper bottle with a black rubber dropper cap, 52 percent of the image height; (4) a small squat wide round dropper bottle with a black rubber dropper cap, 48 percent of the image height. [PACK] [LOOK]

## pack-c

- **pack-c**: [LINEUP] Background: PURE WHITE (#ffffff). Exactly two NEW containers of the same brand line as the attached photo, large in the frame, from left to right: (1) a wide-mouth round amber glass cream jar with straight sides and a tall flat matte black screw lid, 62 percent of the image height, almost as wide as tall; (2) a low wide amber glass jar with a flat matte black screw lid, 40 percent of the image height, clearly wider than tall. [PACK] [LOOK]

## pack-d

- **pack-d**: [LINEUP] Background: completely flat uniform bright chroma GREEN (#00b140), with no green light spilling on the objects. Exactly four objects of the same brand line as the attached photo but made of plain brushed raw aluminium instead of glass, from left to right: (1) a tall slim soft aluminium tube standing upright on its small black cap, flat folded crimp at the top, slightly creased, 86 percent of the image height; (2) a shorter wider aluminium tube standing upright on its black cap, flat folded crimp at the top, 66 percent of the image height; (3) a small round flat aluminium screw tin standing upright on its edge so its round lid faces the camera as a perfect circle, 30 percent of the image height; (4) the same kind of tin but bigger, lid facing the camera as a perfect circle, 46 percent of the image height. Each tube carries one blank warm cream rectangular paper label on the front, each tin carries one blank warm cream round paper label centred on the lid with a narrow aluminium rim visible. Labels are totally empty. [LOOK]

## wall-tall

- **wall-tall**: Portrait 2:3 photograph, full bleed, the same place as in the attached photo, reframed for a phone: identical tiles, glaze, grout, shelf board, light and colour, tiles about twice as large in the frame. [TILE] The top edge of the shelf board is at exactly 78 percent of the image height from the top and the board is 3 percent of the image height thick. [LOOK]
- **wall-cell**: Portrait 3:4 photograph, full bleed, the same place as in the attached photo, closer: identical tiles, glaze, grout, shelf board, light and colour, about six tiles across. [TILE] The top edge of the shelf board is at exactly 84 percent of the image height from the top and the board is 5 percent of the image height thick. [LOOK]

## raw

- **panthenol**: Square 1:1 still life photograph, seen straight-on at a slight 20 degree downward angle, on a plain grey-white glazed ceramic surface against a plain grey-white background (#e9ebe8), one single calm subject centred and filling 55 percent of the frame: a small clear laboratory-plain glass dish holding one thick, perfectly clear, very viscous syrup dome with a glossy highlight and a thin thread of it still settling. Soft frontal daylight, faint short shadow. [LOOK]
- **niacinamide**: Square 1:1 still life photograph, seen straight-on at a slight 20 degree downward angle, on a plain grey-white glazed ceramic surface against a plain grey-white background (#e9ebe8), one single calm subject centred and filling 55 percent of the frame: a neat small conical heap of very fine pure white crystalline powder. Soft frontal daylight, faint short shadow. [LOOK]
- **centella**: Square 1:1 still life photograph, seen straight-on at a slight 20 degree downward angle, on a plain grey-white glazed ceramic surface against a plain grey-white background (#e9ebe8), one single calm subject centred and filling 55 percent of the frame: a small loose bunch of fresh centella asiatica: round kidney-shaped scalloped green leaves on thin stems, muted natural green, a few water drops. Soft frontal daylight, faint short shadow. [LOOK]
- **squalane**: Square 1:1 still life photograph, seen straight-on at a slight 20 degree downward angle, on a plain grey-white glazed ceramic surface against a plain grey-white background (#e9ebe8), one single calm subject centred and filling 55 percent of the frame: three dull green olives beside a small shallow clear glass dish of clear, almost colourless light oil. Soft frontal daylight, faint short shadow. [LOOK]
- **ceramide**: Square 1:1 still life photograph, seen straight-on at a slight 20 degree downward angle, on a plain grey-white glazed ceramic surface against a plain grey-white background (#e9ebe8), one single calm subject centred and filling 55 percent of the frame: a small pile of thin off-white waxy flakes with soft translucent edges. Soft frontal daylight, faint short shadow. [LOOK]
- **glycerin**: Square 1:1 still life photograph, seen straight-on at a slight 20 degree downward angle, on a plain grey-white glazed ceramic surface against a plain grey-white background (#e9ebe8), one single calm subject centred and filling 55 percent of the frame: a plain clear glass rod resting across a small clear glass beaker, a clear heavy colourless liquid stretching down from the rod in one smooth thread. Soft frontal daylight, faint short shadow. [LOOK]

## texture

- **gel**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: one wide confident swipe of perfectly clear gel with tiny trapped air bubbles and glassy edges. No container, no hands, no tools. [LOOK]
- **oil**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: three overlapping round pools of clear pale golden-brown oil with smooth glossy rims. No container, no hands, no tools. [LOOK]
- **water**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: scattered round droplets and one thin puddle of clear watery liquid with sharp highlights. No container, no hands, no tools. [LOOK]
- **serum**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: a row of five thick viscous translucent serum drops, each with one bright highlight. No container, no hands, no tools. [LOOK]
- **milk**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: a thin pour of milky white fluid lotion spreading into one smooth rounded shape. No container, no hands, no tools. [LOOK]
- **cream**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: a thick smooth swirl of rich off-white cream made with one spatula motion, crisp ridges. No container, no hands, no tools. [LOOK]
- **foam**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: a soft mound of dense fine white cleansing foam with tiny even bubbles. No container, no hands, no tools. [LOOK]
- **balm**: Square 1:1 macro photograph from directly above on a plain glossy grey-white glazed ceramic plate surface (#e9ebe8) without tile lines, filling most of the frame, soft frontal daylight with fine highlights: a scraped curl of semi-solid pale yellowish-cream balm, waxy with smooth edges, slightly melting at the rim. No container, no hands, no tools. [LOOK]

## scene

- **wash**: Portrait 4:5 photograph. Two adult hands (five correct fingers each, short natural nails) under a thin stream of water at a plain white ceramic basin in front of the same grey-white square tiles, one hand holding clear gel lather; the big amber pump bottle from the first attached photo stands on the basin edge, blank cream label facing the camera. No face. [PACK] [LOOK]
- **night**: Portrait 4:5 photograph. An adult woman's bare forearm and hand (five correct fingers, short natural nails) rubbing thick white cream over the back of the other hand, close up, resting on folded plain white linen, grey-white tiles softly out of focus behind, one amber glass cream jar with a black lid open beside it. No face. Real skin texture. [PACK] [LOOK]
- **cabinet**: Portrait 4:5 photograph, straight-on. An open tall white-painted wall cabinet with three plain shelves against the same grey-white square tiles, sparsely filled with eight amber glass bottles and jars of the brand line, neatly spaced in rows with much empty space, a folded white linen towel on the lowest shelf. [PACK] [LOOK]
