# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트

THE GODSLAYER: 어둡고 잔혹한 중세 판타지 텍스트 RPG. 빌드·린트·테스트 없이 정적 파일만으로 돌아가며, 게임은 `index.html`(대본·화면·전투 진행, `<script>` 한 덩어리)과 데이터 파일 4개로 이루어진다. 문서와 대본은 한국어이므로 주석·커밋 메시지도 한국어 스타일을 따른다.

## 실행

- `python3 -m http.server` 후 http://localhost:8000 접속. `index.html`을 더블클릭(file://)하면 영상·음악이 막힐 수 있다.
- 배포는 GitHub Pages (`main` / 루트). 별도 빌드 단계 없음.
- 테스트 프레임워크가 없으므로 변경 확인은 브라우저에서 직접 한다. 로컬에서는 관리자 메뉴(`openAdmin`, 페이지 이동은 `adminJump`)가 켜져 있어 원하는 페이지로 바로 갈 수 있다.

## 아키텍처 (index.html의 `<script>`)

- **`STORY` 배열이 게임 전체 대본**이다. 항목 하나가 한 페이지이며 종류는 다음과 같다.
  - 문자열: 일반 페이지. `\n` 한 번은 줄바꿈, `\n\n`은 문단 띄우기.
  - `{chapter:'…'}`: 장 제목(페이지가 아님).
  - `{q, choices:[…]}`: 선택지. 각 선택지는 `text`, `eff`(효과), `item`, `gain`(결과 문구)과 함께 `fight`(전투), `check:{stat,dc}`(판정, `ok`/`fail` 분기), `luck`(확률 분기)을 가질 수 있다. 전투는 `win`/`lose` 결과를 가진다.
  - `{stats:true}`: 능력치 페이지. `{id:'x'}`로 선택지에 이름을 붙이면 `{when:['x', 번호]}` 페이지가 그 선택지에서 해당 번호를 골랐을 때만 나온다. `cond`는 임의 조건 함수, `FLAG_FN`은 그 순간 상태를 기록하는 플래그.
- 문자열 안의 연출 문법(`[느리게] [피] [흔들림] [암전] [크게]`, `‹붉은 글씨›`, `<장면 제목>`, `[삽화:이름]`)은 `parse()`와 `html()`이 해석한다. 대본 맨 위 주석에 전체 목록이 있다.
- **`flow()`가 실제 진행 순서를 만든다.** `STORY`를 그대로 보여 주지 않고, 저장된 `G.picks[idx]`(그 페이지에서 고른 선택지, 판정 결과, 전투 결과, 휴식 결과)를 읽어 선택 결과·전투·휴식·능력치 페이지를 끼워 넣은 평탄한 페이지 목록을 돌려준다. 새 분기나 전투 흐름을 추가하려면 `STORY` 항목과 `flow()` 양쪽을 함께 본다. `choose()`가 선택 시 `G.picks[idx]`를 기록하고 되돌리기용 스냅샷(`rec.snap`)을 남긴다.
- **`G`는 플레이어 진행 상태 전부**(레벨, 골드, 인벤토리 `inv`/`eq`, 단서, 평판, 재료, `picks` 등). `resetGrowth()`가 초기화하고 `player()`가 능력치·장비 보너스를 합산한 파생 값을 만든다. 새 상태 필드를 추가하면 `resetGrowth()`에도 넣어야 한다.
- **데이터 파일** (index.html보다 먼저 `<script src>`로 불러옴, 순서 중요):
  - `balance.js`: `BALANCE`(몬스터 보상 경험치·골드·드랍 확률 전체 배율), 성장 상수(`START_GOLD`, `EXP_BASE` 등), `BAG_SIZE`, `STACK_MAX`, `FORGE`, `MINE`(탄광 설정과 구역별 몬스터 출현 가중치).
  - `hero.js`: `BASE`, `NAMES`, `DERIVED`(파생 능력치 공식), `STAT_INFO`, `UP_STATS`, `expNeed`, `PORTRAITS`.
  - `items.js`: `ITEMS`, `SLOTS`, `stacks`.
  - `monsters.js`: `ENEMIES`, `mineRef`, `FOE_SKILLS`, `MONSTER_SVG`(대체 초상화, index의 `PORTRAIT`에 합쳐짐). 파일 맨 위 주석에 항목 설명이 있다.
  - 이 파일들은 최상위 `const`라서 index.html의 `{ }` 블록 안에서 그대로 보인다. 반대로 블록 안의 값(`G`, `player()` 등)은 데이터 파일에서 보이지 않으므로, 데이터 파일끼리만 서로의 값을 쓸 수 있다. 데이터 파일과 index.html에 같은 이름을 다시 선언하면 안 된다.
- **전투 보상은 몬스터 데이터가 정한다.** `ENEMIES[k].reward`(`exp`, `gold:[최소,최대]`, `drops:[{item|mat, chance}]`)를 이겼을 때 `rollLoot()`가 굴려 `rec.loot`에 기록하고 `winReward()`가 지급한다. 대본의 `win`에는 이야기 문장과 그 장면만의 보상(단서, 전사의 투구 등)만 쓴다. 승리 문구는 `winGain(rec,br)`이 몬스터 보상 + 대본 `gain`을 합쳐 만든다. 탄광 전투도 같은 경로를 쓴다.
- 그 밖의 데이터 테이블(index.html): `SKILL_DB`, `QUESTS`, `CLUES`, `MINIGAMES`, `ICONS`. 적 초상화는 `ENEMIES[*].img`, 삽화는 `ILLUST`(이름 → 이미지 경로 또는 canvas 그리는 함수)에 연결한다.
- 화면 렌더링은 `page()` → `pageRaw()`가 `flow()`의 현재 항목 종류(선택지, 전투 `fightUI`, 휴식 `restUI`, 탄광 `mineUI`, 마을 `hubUI`/`shopUI` 등)에 따라 분기한다. `page()`는 매번 `saveGame()`을 호출해 localStorage(`godslayer_save`)에 자동 저장하므로, 저장 형식(`v:1`, `G.picks` 필요)을 깨는 변경은 기존 세이브를 무효화한다.
- 화면 단위(cover, intro, create, prologue)는 `ORDER`와 `BGM_ON`에 함께 등록해야 배경음이 맞게 재생된다.

## 관리자 메뉴

- `DEV`는 `*.github.io`가 아닌 곳(로컬, Claude 미리보기)에서 항상 켜지고, GitHub 주소에서는 `?dev=비밀문구`로 한 번 들어간 브라우저에서만 켜진다. 코드에는 문구가 아니라 SHA-256 지문(`DEV_HASH`)만 있다. `?dev=off`로 끈다.
- GitHub 버전에서는 관리자 버튼과 ◀ 이전 버튼이 모두 숨겨진다(`devUI()`). 플레이어에게 보이면 안 되는 제작용 UI는 `DEV` 조건 안에 넣는다.

## 에셋과 라이선스

- 경로: `portraits/`(주인공 `p1~p5`, 적 초상화), `illust/`(장면 삽화), `sfx/`(Kenney CC0), `audio/bgm.mp3`, `fonts/`(LevelUp, OFL).
- 배경음악(Elyvilon, "The Lady of Greene Sleeves")은 사용 허락 확인이 필요한 상태다(README 참고). 공개 배포 전에 확인할 것.
- 새 장면 삽화는 `illust/`에 넣고 `ILLUST`에 등록한다. 등록하지 않은 이름은 "삽화 자리" 자리표시자로 나온다.
