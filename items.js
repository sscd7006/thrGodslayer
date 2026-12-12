/* ══ 아이템 ══ 새 아이템은 ITEMS에 한 항목 추가 (아이콘은 index.html의 ICONS) */
/* 아이템: slot = 장착 부위 (right 오른손 주무기, left 왼손 보조무기, head 머리, chest 가슴, feet 발, null = 장착 불가)
   bonus = 장착했을 때 오르는 능력치 */
const ITEMS={
 '대검':{slot:'right',icon:'sword',desc:'아버지가 남긴 녹슨 대검',bonus:{str:10}},
 '가보: 영혼의 구슬':{slot:null,icon:'orb',desc:'죽었을 때 1회 부활',nodrop:true},   // nodrop: 버릴 수 없는 중요한 물건
 '빨간 물약':{slot:null,icon:'potion',desc:'마시면 체력 30 회복',use:{hp:30}},   // use: 사용하면 생기는 효과
 '낡은 철제 투구':{slot:'head',icon:'helm',desc:'전사가 건넨 찌그러진 투구',bonus:{hp:30,pdef:2}},   // pdef: 물리 방어력
 '빵':{slot:null,icon:'bread',desc:'먹으면 체력 20 회복',use:{hp:20},price:10},     // price: 상점 가격
 '맥주':{slot:null,icon:'beer',desc:'마시면 마나 20 회복',use:{mp:20},price:10},
 /* 대장간. patk = 물리 공격력, crit = 치명타율(%), rare = 희귀 등급, lock = 그 퀘스트를 끝내야 살 수 있음 */
 '무딘 철단검':{slot:'right',icon:'dagger',desc:'날이 무딘 싸구려 철단검',bonus:{patk:5,crit:3},price:40},
 '징 박힌 가죽 갑옷':{slot:'chest',icon:'armor',desc:'쇠징을 박아 덧댄 가죽 갑옷',bonus:{pdef:4,hp:15},price:60},
 '숫돌':{slot:null,icon:'whet',desc:'사용하면 다음 3번의 전투 동안 물리 공격력 +3',use:{whet:3},price:15},
 '녹슨 곡괭이':{slot:null,icon:'pick',desc:'바르토가 내준 낡은 곡괭이 · 탄광에서 채굴할 때 쓴다',nodrop:true},
 /* 희귀 원석: 채굴 대성공 때 하나. 바르토에게 가져가면 보상 (다음 장면에서 연결) */
 '미스릴':{slot:null,icon:'mithril',desc:'푸르스름하게 빛나는 희귀 원석 · 바르토에게 가져가 보자',rare:true},
 '오팔':{slot:null,icon:'opal',desc:'무지갯빛이 일렁이는 희귀 원석 · 바르토에게 가져가 보자',rare:true},
 '다이아몬드':{slot:null,icon:'diamond',desc:'어둠 속에서도 반짝이는 희귀 원석 · 바르토에게 가져가 보자',rare:true},
 '어둠의 단검':{slot:'right',icon:'dark',desc:'빛을 빨아들이는 검은 칼날',bonus:{patk:20,crit:5},price:400,rare:true,lock:'iron'},
 /* 장면 8 · 성황국 국경 */
 '밀수꾼의 신발':{slot:'feet',icon:'boots',desc:'밀수꾼 두목이 신던 질긴 가죽 신발',bonus:{dex:3,pdef:3}},
 '성황국 교단 통행증 (위조)':{slot:null,icon:'pass',desc:'성황국 교단의 인장을 흉내 낸 위조 통행증',nodrop:true},
 '치료용 약초':{slot:null,icon:'herb',desc:'먹으면 체력 50 회복',use:{hp:50}},
};
const SLOTS={head:'머리',right:'오른손',chest:'가슴',left:'왼손',feet:'발'};
const stacks=name=>!!ITEMS[name]?.use;
