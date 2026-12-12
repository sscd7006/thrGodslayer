# THE GODSLAYER

어둡고 잔혹한 중세 판타지 텍스트 RPG. 브라우저에서 `index.html` 하나로 돌아간다.

## 실행
- GitHub Pages: 저장소 Settings → Pages → Branch `main` / `/ (root)` 저장 후 나오는 주소로 접속
- 내 컴퓨터: 폴더에서 `python3 -m http.server` 실행 후 http://localhost:8000 접속
  (index.html을 더블클릭해 바로 열면 영상·음악이 막힐 수 있다)

## 구성
| 경로 | 내용 |
| --- | --- |
| `index.html` | 게임 전체 (대본 `STORY`, 능력치, 아이템, 적, 전투, 미니게임, 관리자 메뉴) |
| `cover3.jpg`, `intro.mp4`, `intro.jpg`, `story.jpg` | 표지, 오프닝 영상, 이야기 화면 틀 |
| `portraits/` | 주인공 초상화 5종, 적 초상화 |
| `illust/` | 장면 삽화, 삽화 가장자리 마스크 |
| `audio/bgm.mp3` | 배경음악 |
| `sfx/` | 전투 효과음 |
| `fonts/` | 본문 글꼴 |

## 사용한 외부 자료
- 효과음: [Kenney RPG Audio](https://kenney.nl/assets/rpg-audio) — CC0 (`sfx/LICENSE-kenney.txt`)
- 글꼴: LevelUp (Hada Type) — SIL Open Font License (`fonts/LICENSE.txt`)
- 배경음악: Elyvilon, "The Lady of Greene Sleeves" — 사용 허락 확인 필요
