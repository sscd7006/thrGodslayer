/* ══ 밸런스 ══ 게임 전체 숫자를 한곳에서 조정 */

/* 전체 배율: 1 = 기본. 예) drop:2 → 모든 몬스터 드랍 확률 2배 (100%를 넘지 않음) */
const BALANCE={
 exp:1,    // 몬스터를 잡았을 때 경험치
 gold:1,   // 몬스터를 잡았을 때 골드
 drop:1,   // 몬스터 드랍 확률 (monsters.js의 drops)
};

/* 성장: 레벨, 경험치, 골드, 레벨업 포인트 */
const START_GOLD=500, EXP_BASE=10, EXP_GROW=1.5, POINTS_PER_LEVEL=3;
/* 소지품 */
const BAG_SIZE=50;   // 소지품 칸 수 (예전 저장은 불러올 때 이만큼 늘어난다)
const STACK_MAX=20;   // 소모품(use가 있는 아이템)은 한 칸에 이만큼까지 겹쳐 담긴다
/* 강화: 무기(오른손)는 물리 공격력, 방어구(머리·가슴·발)는 물리 방어력. 철과 골드가 단계마다 늘어난다 */
const FORGE={weapon:{add:4,iron:3},armor:{add:2,iron:2},gold:20};
/* ══ 탄광 ══ time: 한 번 채굴하는 시간(ms), great/ok: 대성공·성공 확률(%) (나머지는 실패 → 기습 전투)
   탄광 몬스터는 들개 공식을 최대 체력 기준으로 쓰되, 그대로면 너무 세서 hpK·atkK로 줄인다 */
const MINE={time:10000,great:5,ok:65,digs:10,hpK:0.45,atkK:0.3,
 area:{right:{name:'어두운 우측 선로',hint:'궤도 쥐가 자주 나온다',w:{rat:60,lurker:20,spider:20}},
       deep:{name:'유황 냄새 나는 깊은 갱도',hint:'탄화귀가 자주 나온다',w:{rat:20,lurker:60,spider:20}}},
 gems:['미스릴','오팔','다이아몬드']};
