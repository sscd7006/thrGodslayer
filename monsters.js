/* ══ 몬스터 ══ 새 몬스터는 ENEMIES에 한 항목 추가 (초상화는 portraits/에, 그림이 없으면 MONSTER_SVG에 대체 그림)
   대본에서는 fight:'키'로 부른다. 이기면 reward가 자동으로 지급된다 (대본 win에는 이야기 문장과 그 장면만의 보상만 쓴다)

   name 이름   lv 레벨   img 초상화   def 방어력   eva 회피율(%)   spd 행동 속도   hit 맞았을 때 문구
   count  몇 마리가 차례로 나오는지 (보상은 전투 한 번에 한 번)
   passive  FOE_SKILLS 키 목록
   spar  결투: 져도 죽지 않고 대본의 lose로 이어짐
   scale(p)  싸움이 시작될 때 내 상태 p에 맞춰 hp·atk(·def)를 정하는 함수
   reward  이겼을 때 보상 (전체 배율은 balance.js의 BALANCE)
     exp 경험치   gold [최소, 최대] 골드
     drops [{item:'아이템', chance:확률%}]  item 대신 mat:'iron'|'coal' = 재료
       각 줄은 따로 굴린다. item·mat에 배열을 주면 그중 하나가 무작위로 나온다 */
const ENEMIES={
 /* scale: 튜토리얼용. 싸움이 시작될 때 내 공격력·방어력·현재 체력에 맞춰 체력과 공격력이 정해진다
    (이기면 체력이 3분의 1쯤 남도록 맞춘 값) */
 dog:{name:'굶주린 들개',lv:3,img:'portraits/dog.jpg',def:3,eva:10,spd:16,hit:'에게 물려',
  reward:{exp:8,gold:[35,35],drops:[{item:'빨간 물약',chance:100}]},
  scale:p=>({hp:Math.round((DERIVED[2][1](p)-3)*3.4),atk:Math.round(DERIVED[3][1](p)+p.curHp*0.6/2.6)})},
 /* 고블린: 들개와 같은 능력치 (싸움이 시작될 때 내 상태에 맞춰 정해짐) */
 goblin:{name:'고블린',lv:3,img:'portraits/goblin.jpg',def:3,eva:10,spd:16,hit:'의 녹슨 칼에 베여',passive:['cunning'],
  reward:{exp:10},
  scale:p=>ENEMIES.dog.scale(p)},
 /* 숲 요정: 들개의 3분의 1 (체력·공격력·방어력). 두 마리 */
 fairy:{name:'숲 요정',lv:1,img:'portraits/fairy.jpg',count:2,def:1,eva:10,spd:16,hit:'의 손톱에 할퀴어',
  reward:{exp:6},
  scale:p=>{const d=ENEMIES.dog.scale(p);return{hp:Math.round(d.hp/3),atk:Math.round(d.atk/3)}}},
 /* 전사: 들개의 1.5배. 결투 상대라 보상 없음 (투구는 대본에서 건네준다) */
 warrior:{name:'흉터투성이 전사',lv:5,img:'portraits/warrior.jpg',def:5,eva:10,spd:16,hit:'의 양손검에 맞아',spar:true,
  scale:p=>{const d=ENEMIES.dog.scale(p);return{hp:Math.round(d.hp*1.5),atk:Math.round(d.atk*1.5)}}},

 /* ── 장면 8 · 성황국 국경 ── */
 /* 밀수꾼 두목: 체력은 들개의 1.2배, 공격력 1.1배. 신발을 반드시 떨군다 (마차를 빼앗든 결투로 제압하든) */
 smuggler:{name:'밀수꾼 두목',lv:6,portrait:'smuggler',def:5,eva:12,spd:17,hit:'의 단검에 찔려',
  reward:{exp:20,gold:[40,60],drops:[{item:'밀수꾼의 신발',chance:100}]},
  scale:p=>{const d=ENEMIES.dog.scale(p);return{hp:Math.round(d.hp*1.2),atk:Math.round(d.atk*1.1)}}},
 /* 성황국 경비병: 두 마리가 차례로. 한 명은 들개의 0.9배 */
 guard:{name:'성황국 경비병',lv:6,portrait:'guard',count:2,def:6,eva:8,spd:15,hit:'의 장검에 베여',
  reward:{exp:24,gold:[30,50],drops:[{item:'빨간 물약',chance:30}]},
  scale:p=>{const d=ENEMIES.dog.scale(p);return{hp:Math.round(d.hp*0.9),atk:Math.round(d.atk*0.9)}}},

 /* ── 탄광 몬스터 ── 들개 공식을 최대 체력 기준으로 쓰되 MINE.hpK·atkK(balance.js)로 줄인다 */
 /* 궤도 쥐: 들개의 1.3배 · 두 마리 */
 rat:{name:'궤도 쥐',lv:4,img:'portraits/rat.jpg',count:2,def:4,eva:10,spd:17,hit:'에게 물려',passive:['bleed'],
  reward:{exp:10,gold:[20,30],drops:[{mat:['iron','coal'],chance:10}]},
  scale:p=>mineRef(p,1.3)},
 /* 탄화귀: 쥐의 1.2배 · 방어력이 아주 높다 */
 lurker:{name:'탄화귀',lv:5,img:'portraits/lurker.jpg',def:0,eva:5,spd:12,hit:'의 석탄 주먹에 맞아',passive:['burn','hard'],
  reward:{exp:14,gold:[30,35],drops:[{mat:['iron','coal'],chance:10}]},
  scale:p=>{const a=DERIVED[2][1](p),d=Math.round(a*0.5);return{def:d,hp:Math.round((a-d)*3.4*1.56*MINE.hpK),atk:mineRef(p,1.56).atk}}},
 /* 가스 거미: 쥐의 1.3배 · 죽을 때 폭발 */
 spider:{name:'가스 거미',lv:5,img:'portraits/spider.jpg',def:4,eva:15,spd:18,hit:'의 독니에 물려',passive:['blast'],
  reward:{exp:14,gold:[30,35],drops:[{mat:['iron','coal'],chance:10}]},
  scale:p=>mineRef(p,1.69)},
};
/* 탄광 몬스터 공통 공식: mult = 들개 대비 배수 */
const mineRef=(p,mult)=>({hp:Math.round((DERIVED[2][1](p)-3)*3.4*mult*MINE.hpK),atk:Math.round(DERIVED[3][1](p)+p.maxHp*0.6/2.6*mult*MINE.atkK)});

/* 적의 패시브 스킬: 적 정보창(초상화에 마우스를 올리거나 누르면)에 이름과 설명이 보인다 */
const FOE_SKILLS={
 cunning:{name:'영악함',desc:'공격이 적중할 때마다 민첩 +2 (회피율 +2%, 행동 속도 +2). 전투마다 2번까지'},
 bleed:{name:'출혈',desc:'물리면 20% 확률로 출혈 · 3턴 동안 턴마다 5 피해',chance:20,dmg:5,turns:3},
 burn:{name:'화상',desc:'맞을 때마다 화상 · 2턴 동안 턴마다 3 피해',dmg:3,turns:2},
 hard:{name:'석탄 갑각',desc:'물리 방어력이 아주 높다 · 강타처럼 추가 피해를 주는 기술이 잘 통한다'},
 blast:{name:'가스 폭발',desc:'쓰러질 때 배가 터지며 폭발 · 10 피해'},
};

/* 초상화 그림이 없을 때 쓰는 SVG */
const MONSTER_SVG={
 rat:'<svg viewBox="0 0 70 60"><path d="M6 40c2-10 12-16 24-16 8 0 14 3 18 8l10-2 6 6-6 3-4 6H14c-5 0-8-2-8-5z" fill="#1e1a18"/><path d="M12 30l4-6 4 5M22 25l4-7 4 6" fill="#2e2622"/><circle cx="52" cy="35" r="1.8" fill="#e74c3c"/><path d="M58 39l2 3 2-3" fill="#ece4d4"/><path d="M6 42C0 44-2 50 2 54" stroke="#3a2a22" stroke-width="2" fill="none"/></svg>',
 lurker:'<svg viewBox="0 0 60 70"><path d="M30 8c10 0 15 8 14 16l8 8c4 6 3 14 2 22v12H6V54c-1-8-2-16 2-22l8-8C15 16 20 8 30 8z" fill="#1a1716"/><path d="M14 30l6 4M40 22l6 6M20 50l8-3M34 44l8 4" stroke="#4a3a2a" stroke-width="2"/><circle cx="25" cy="24" r="2" fill="#ff7a2a"/><circle cx="35" cy="24" r="2" fill="#ff7a2a"/><path d="M24 32c3 2 9 2 12 0" stroke="#ff7a2a" stroke-width="1.2" fill="none" opacity=".8"/></svg>',
 spider:'<svg viewBox="0 0 70 60"><g stroke="#2a2420" stroke-width="2.5" fill="none"><path d="M30 30L10 14 4 24M30 32L6 30 2 42M40 30l20-16 6 10M40 32l24-2 4 12M32 36L18 50M38 36l14 14"/></g><ellipse cx="35" cy="22" rx="7" ry="6" fill="#2a2420"/><ellipse cx="35" cy="38" rx="12" ry="11" fill="#c8b060" opacity=".85" stroke="#2a2420" stroke-width="1.5"/><circle cx="32" cy="20" r="1.3" fill="#ffe07a"/><circle cx="38" cy="20" r="1.3" fill="#ffe07a"/></svg>',
 warrior:'<svg viewBox="0 0 60 70"><path d="M30 8c8 0 12 6 12 13 0 5-2 8-4 10l10 5c5 3 8 9 8 17v13H4V53c0-8 3-14 8-17l10-5c-2-2-4-5-4-10 0-7 4-13 12-13z" fill="#3a2a22"/><path d="M24 18l4 6M33 16l-2 7" stroke="#c0392b" stroke-width="1.4" opacity=".8"/><path d="M52 4l3 2-8 40h-3z" fill="#9a9488"/><path d="M42 46h12v3H42z" fill="#6b4a2a"/></svg>',
 goblin:'<svg viewBox="0 0 60 70"><path d="M30 14c8 0 13 5 13 12l12-6-6 12c-1 4-4 7-8 8l8 6c4 3 5 8 5 14v10H6V60c0-6 1-11 5-14l8-6c-4-1-7-4-8-8L5 20l12 6c0-7 5-12 13-12z" fill="#2f3a22"/><circle cx="25" cy="28" r="2" fill="#e8c840"/><circle cx="35" cy="28" r="2" fill="#e8c840"/><path d="M24 35l3 2 3-2 3 2 3-2" stroke="#ece4d4" stroke-width="1.4" fill="none"/><path d="M50 40l7-12 2 1-6 13z" fill="#7a6a56"/></svg>',
 fairy:'<svg viewBox="0 0 60 70"><g fill="rgb(140 180 150 / .55)" stroke="#3d5a48" stroke-width="1"><path d="M30 34C18 14 4 16 8 30c3 9 14 10 22 6z"/><path d="M30 34C42 14 56 16 52 30c-3 9-14 10-22 6z"/><path d="M30 38c-8 4-16 14-10 20 5 4 9-6 10-14zM30 38c8 4 16 14 10 20-5 4-9-6-10-14z"/></g><circle cx="30" cy="26" r="5" fill="#2e2a24"/><path d="M27 32h6l2 18h-10z" fill="#2e2a24"/><circle cx="28.3" cy="25.5" r=".9" fill="#e74c3c"/><circle cx="31.7" cy="25.5" r=".9" fill="#e74c3c"/></svg>',
 smuggler:'<svg viewBox="0 0 60 70"><path d="M30 10c8 0 12 6 12 13 0 5-2 8-4 10l10 5c5 3 8 9 8 17v13H4V55c0-8 3-14 8-17l10-5c-2-2-4-5-4-10 0-7 4-13 12-13z" fill="#2e2620"/><path d="M15 14c4-7 26-7 30 0l3 4H12z" fill="#4a3424"/><path d="M24 22l3 5M35 20l-3 6" stroke="#c0392b" stroke-width="1.3" opacity=".8"/><path d="M47 40l9-12 2 2-8 12z" fill="#b8b0a2"/></svg>',
 guard:'<svg viewBox="0 0 60 70"><path d="M30 10c8 0 12 6 12 13 0 5-2 8-4 10l10 5c5 3 8 9 8 17v13H4V55c0-8 3-14 8-17l10-5c-2-2-4-5-4-10 0-7 4-13 12-13z" fill="#3a2e22"/><path d="M17 20c0-9 6-13 13-13s13 4 13 13z" fill="#8a8a8a" stroke="#2a2420"/><path d="M28 40h4v20h-4zM22 46h16v4H22z" fill="#d9a514"/><path d="M52 6l2 2-6 40h-3z" fill="#b8b0a2"/></svg>',
 dog:'<svg viewBox="0 0 70 60"><path d="M8 34c2-8 10-12 18-12h14l6-8 4 2-1 7 6 3c5 2 9 6 9 10l-6 2-8-1-3 4v13h-5l-1-10-14 1-2 9h-5l1-11c-6-1-11-4-13-9z" fill="#2e2620"/><path d="M53 27l5 2" stroke="#c0392b" stroke-width="2"/><circle cx="51" cy="25" r="1.6" fill="#e74c3c"/><path d="M60 34l3 2-2 1" fill="#ece4d4"/><path d="M8 34c-4-2-6-6-5-10 2 3 4 5 7 6" fill="#2e2620"/></svg>',
};
