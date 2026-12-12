/* ══ 주인공 ══ 기본 능력치, 능력치 공식, 성장, 초상화 (숫자 배율은 balance.js) */
/* ══ 능력치 ══
   기본 능력치 6개 + 그로부터 계산되는 전투 능력치.
   전투를 만들 때 이 공식들을 그대로 쓴다. 숫자는 여기서만 고치면 된다. */
const BASE={hp:100,mp:10,str:9,dex:8,int:6,faith:4};
const NAMES={hp:'체력',mp:'마나',str:'힘',dex:'민첩',int:'지력',faith:'신앙심',pdef:'물리 방어력',patk:'물리 공격력',crit:'치명타율'};
const DERIVED=[ // [이름, 계산식, 단위, 설명]
 ['최대 체력', p=>p.hp+p.str*2, '', '체력 + 힘×2'],
 ['최대 마나', p=>p.mp+p.int*2, '', '마나 + 지력×2'],
 ['물리 공격력', p=>p.str*2+(p.patk||0), '', '힘×2 + 무기'],
 ['물리 방어력', p=>Math.floor(p.str*0.5)+(p.pdef||0), '', '힘×0.5 + 장비'],
 ['마법 공격력', p=>p.int*2, '', '지력×2'],
 ['신성력', p=>p.faith*2, '', '신앙심×2 · 치유량, 축복, 언데드·악마에게 주는 피해'],
 ['마법 저항', p=>Math.floor((p.int+p.faith)*0.5), '', '(지력+신앙심)×0.5'],
 ['회피율', p=>p.dex*1, '%', '민첩×1%'],
 ['치명타율', p=>5+Math.floor(p.dex*0.5)+(p.crit||0), '%', '5% + 민첩×0.5% + 무기'],
 ['행동 속도', p=>10+p.dex, '', '10 + 민첩 · 높을수록 먼저 행동'],
];
/* 능력치 설명창: 포인트 1당 오르는 전투 능력 */
const STAT_INFO={
 str:{about:'근력. 무기를 휘두르고 버티는 힘',up:['최대 체력 +2','물리 공격력 +2','물리 방어력 +0.5']},
 dex:{about:'몸놀림. 피하고 빈틈을 찌르는 재주',up:['회피율 +1%','치명타율 +0.5%','행동 속도 +1']},
 int:{about:'지혜. 마법을 다루는 머리',up:['최대 마나 +2','마법 공격력 +2','마법 저항 +0.5']},
 faith:{about:'믿음. 신의 힘을 빌리는 마음',up:['신성력 +2 (치유, 축복, 언데드·악마 피해)','마법 저항 +0.5']},
};
/* 레벨업 */
const UP_STATS=['str','dex','int','faith'];   // 포인트를 찍을 수 있는 능력치
const expNeed=lv=>{let n=EXP_BASE;for(let i=1;i<lv;i++)n=Math.round(n*EXP_GROW);return n};
/* 주인공: 이름과 초상화 (인물 설정 화면에서 정함) */
const PORTRAITS=['portraits/p1.jpg','portraits/p2.jpg','portraits/p3.jpg','portraits/p4.jpg','portraits/p5.jpg'];
