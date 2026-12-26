'use strict';
// Heuristic composition profiles. These are qualitative, build-dependent tags,
// not live patch statistics, counter win rates or guarantees.
const draftTraitGroups={
front:'Akai|Alice|Arlott|Atlas|Balmond|Barats|Baxia|Belerick|Carmilla|Edith|Esmeralda|Fredrinn|Gatotkaca|Gloo|Grock|Hilda|Hylos|Johnson|Kalea|Khufra|Lapu-Lapu|Leomord|Lolita|Lukas|Martis|Masha|Minotaur|Minsitthar|Phoveus|Ruby|Terizla|Thamuz|Tigreal|Uranus|Yu Zhong',
init:'Akai|Arlott|Atlas|Badang|Barats|Carmilla|Chip|Chou|Edith|Franco|Fredrinn|Gatotkaca|Grock|Guinevere|Hylos|Jawhead|Johnson|Kadita|Kaja|Kalea|Khufra|Lapu-Lapu|Lolita|Minotaur|Minsitthar|Ruby|Terizla|Tigreal|Yu Zhong',
control:'Akai|Arlott|Atlas|Aurora|Badang|Barats|Belerick|Carmilla|Chip|Chou|Dori|Edith|Eudora|Franco|Fredrinn|Gatotkaca|Gloo|Grock|Guinevere|Jawhead|Johnson|Kadita|Kaja|Kalea|Khufra|Lolita|Luo Yi|Martis|Minotaur|Minsitthar|Moskov|Nana|Ruby|Saber|Selena|Silvanna|Terizla|Tigreal|Vale|Valir|Vexana|Xavier|Yin|Zhuxin',
peel:'Akai|Angela|Aurora|Belerick|Diggie|Dori|Estes|Faramis|Floryn|Franco|Grock|Kalea|Khufra|Lolita|Mathilda|Minotaur|Minsitthar|Nana|Rafaela|Ruby|Tigreal|Valir|Zhuxin',
sustain:'Alice|Alpha|Angela|Balmond|Bane|Carmilla|Cici|Esmeralda|Estes|Faramis|Floryn|Fredrinn|Hilda|Hylos|Kalea|Lapu-Lapu|Lukas|Minotaur|Rafaela|Ruby|Thamuz|Uranus|X.Borg|Yu Zhong',
dps:'Alpha|Argus|Aulus|Beatrix|Belerick|Brody|Bruno|Cici|Claude|Clint|Cyclops|Freya|Granger|Hanabi|Harith|Irithel|Ixia|Karrie|Kimmy|Layla|Masha|Melissa|Miya|Moskov|Natan|Obsidia|Popol and Kupa|Roger|Sun|Thamuz|Wanwan|Yi Sun-shin|Zhask|Zilong',
magic:'Aamon|Alice|Angela|Aurora|Baxia|Belerick|Carmilla|Cecilion|Chang\'e|Cyclops|Diggie|Dori|Edith|Esmeralda|Eudora|Faramis|Floryn|Gatotkaca|Gloo|Gord|Guinevere|Gusion|Harith|Harley|Hylos|Johnson|Joy|Julian|Kadita|Kagura|Kaja|Karina|Kimmy|Lunox|Luo Yi|Lylia|Mathilda|Nana|Natan|Novaria|Odette|Pharsa|Phoveus|Rafaela|Selena|Silvanna|Valentina|Vale|Valir|Vexana|Xavier|Yve|Zetian|Zhask|Zhuxin',
physical:'Akai|Aldous|Alpha|Alucard|Argus|Arlott|Atlas|Aulus|Badang|Balmond|Bane|Barats|Beatrix|Benedetta|Brody|Bruno|Chou|Cici|Claude|Clint|Dyrroth|Fanny|Franco|Fredrinn|Freya|Granger|Grock|Hanabi|Hanzo|Hayabusa|Helcurt|Hilda|Irithel|Ixia|Jawhead|Karrie|Khaleed|Khufra|Lancelot|Lapu-Lapu|Layla|Leomord|Lesley|Ling|Lolita|Lukas|Martis|Masha|Melissa|Minotaur|Minsitthar|Miya|Moskov|Natalia|Nolan|Obsidia|Paquito|Popol and Kupa|Roger|Ruby|Saber|Sora|Hirara|Sun|Suyou|Terizla|Thamuz|Tigreal|Wanwan|X.Borg|Yi Sun-shin|Yin|Yu Zhong|Zilong',
poke:'Beatrix|Brody|Cecilion|Chang\'e|Clint|Granger|Gord|Ixia|Kagura|Layla|Lesley|Lylia|Nana|Novaria|Pharsa|Selena|Xavier|Yve|Zetian',
dive:'Aamon|Aldous|Alucard|Argus|Arlott|Benedetta|Chou|Dyrroth|Fanny|Freya|Gatotkaca|Guinevere|Gusion|Harley|Hayabusa|Helcurt|Hirara|Jawhead|Joy|Julian|Kadita|Karina|Khaleed|Lancelot|Lapu-Lapu|Leomord|Ling|Martis|Natalia|Nolan|Paquito|Phoveus|Roger|Saber|Suyou|Yin|Yu Zhong|Zilong',
antiDive:'Akai|Belerick|Franco|Kaja|Khufra|Melissa|Minsitthar|Phoveus|Valir',
antiTank:'Alpha|Cici|Dyrroth|Gord|Karrie|Lesley|Lunox|Thamuz|X.Borg',
wave:'Bane|Cecilion|Chang\'e|Claude|Clint|Gord|Granger|Harith|Ixia|Kagura|Luo Yi|Lylia|Nana|Natan|Novaria|Pharsa|Terizla|Vale|Valir|Vexana|Xavier|Yve|Zhask|Zhuxin',
early:'Akai|Baxia|Brody|Chou|Clint|Dyrroth|Franco|Grock|Hilda|Hylos|Jawhead|Khaleed|Lylia|Martis|Paquito|Selena|Terizla|Valir',
late:'Aldous|Argus|Aulus|Cecilion|Claude|Hanabi|Irithel|Ixia|Layla|Lesley|Ling|Miya|Moskov|Natan|Sun|Wanwan|Xavier',
split:'Aldous|Argus|Benedetta|Fanny|Hayabusa|Ling|Masha|Moskov|Sun|Zilong'
};
const draftTraitSets=Object.fromEntries(Object.entries(draftTraitGroups).map(([k,v])=>[k,new Set(v.split('|'))]));
const draftKnown=new Set([...Object.values(draftTraitSets).flatMap(s=>[...s])]);
const draftMetricLabels={front:'Frontline',init:'Initiation',control:'Hard control',peel:'Carry protection',dps:'Sustained damage',wave:'Wave clear'};
const draftLaneGroups={
EXP:'Arlott|Alpha|Benedetta|Cici|Dyrroth|Esmeralda|Gatotkaca|Guinevere|Hilda|Khaleed|Lapu-Lapu|Lukas|Minsitthar|Phoveus|Ruby|Terizla|Thamuz|Uranus|X.Borg|Yu Zhong|Sun|Argus|Masha',
Jungle:'Aamon|Akai|Alpha|Balmond|Barats|Baxia|Fanny|Fredrinn|Gusion|Hayabusa|Helcurt|Hirara|Joy|Julian|Karina|Lancelot|Ling|Martis|Nolan|Roger|Suyou|Yi Sun-shin|Aulus|Granger|Harley|Leomord',
Mid:"Aurora|Cecilion|Chang'e|Cyclops|Dori|Eudora|Faramis|Gord|Harith|Kadita|Kagura|Lunox|Luo Yi|Lylia|Nana|Novaria|Odette|Pharsa|Vale|Valentina|Valir|Vexana|Xavier|Yve|Zetian|Zhask|Zhuxin",
Gold:'Beatrix|Brody|Bruno|Claude|Clint|Granger|Hanabi|Harith|Irithel|Ixia|Karrie|Kimmy|Layla|Lesley|Melissa|Miya|Moskov|Natan|Obsidia|Popol and Kupa|Roger|Wanwan',
Roam:'Akai|Angela|Atlas|Baxia|Belerick|Carmilla|Chip|Chou|Diggie|Estes|Faramis|Floryn|Franco|Gatotkaca|Grock|Hilda|Hylos|Jawhead|Johnson|Kaja|Kalea|Khufra|Lolita|Mathilda|Minotaur|Rafaela|Ruby|Tigreal|Valir'
};
const draftLaneSets=Object.fromEntries(Object.entries(draftLaneGroups).map(([k,v])=>[k,new Set(v.split('|'))]));
function readDraftTraits(names){
 const picked=names.filter(Boolean),counts={},members={};
 for(const [k,set] of Object.entries(draftTraitSets)){members[k]=picked.filter(n=>set.has(n));counts[k]=members[k].length}
 // Damage balance excludes utility-first heroes; tank/control damage is not a carry.
 const utility=new Set(['Akai','Angela','Atlas','Baxia','Belerick','Carmilla','Chip','Diggie','Estes','Floryn','Franco','Gatotkaca','Gloo','Grock','Hylos','Johnson','Kaja','Kalea','Khufra','Lolita','Mathilda','Minotaur','Rafaela','Tigreal']);
 for(const k of ['magic','physical']){members[k]=members[k].filter(n=>!utility.has(n));counts[k]=members[k].length}
 return {picked,count:picked.length,unknown:picked.filter(n=>!draftKnown.has(n)),counts,members};
}

// Qualitative composition rubric, kept separate from live ranked data.
const tacticalGroups={
 aoe:"Atlas|Aurora|Badang|Carmilla|Claude|Dori|Gatotkaca|Gord|Guinevere|Ixia|Johnson|Kadita|Luo Yi|Lylia|Minotaur|Odette|Pharsa|Terizla|Tigreal|Vale|Vexana|Xavier|Yu Zhong|Yve|Zhuxin",
 lock:"Chou|Eudora|Franco|Jawhead|Kaja|Saber|Selena|Yin",
 mobility:"Aamon|Benedetta|Chou|Claude|Fanny|Guinevere|Gusion|Harith|Harley|Hayabusa|Hirara|Joy|Julian|Lancelot|Ling|Nolan|Paquito|Suyou|Wanwan",
 fragile:"Cecilion|Chang'e|Eudora|Gord|Hanabi|Ixia|Layla|Lesley|Miya|Nana|Odette|Pharsa|Vexana|Xavier|Yve",
 objective:"Alpha|Argus|Aulus|Bane|Barats|Bruno|Claude|Fredrinn|Freya|Granger|Hanabi|Harith|Irithel|Karrie|Masha|Melissa|Miya|Moskov|Natan|Popol and Kupa|Roger|Sun|Thamuz|Yi Sun-shin|Zilong",
 teamHeal:"Angela|Estes|Floryn|Kalea|Minotaur|Rafaela",
 bigSet:"Atlas|Carmilla|Gatotkaca|Khufra|Minotaur|Tigreal|Terizla",
 antiCC:"Diggie",
 projectile:"Bruno|Clint|Hanabi|Irithel|Layla|Miya|Moskov|Natan|Popol and Kupa",
 antiMobility:"Khufra|Minsitthar",
 suppression:"Franco|Kaja"
};
for(const [key,group] of Object.entries(tacticalGroups))draftTraitSets[key]=new Set(group.split('|'));
const AXES=[
 ['front','Frontline','Space and durability'],['fight','Fight setup','Engage and follow-up'],
 ['protect','Protection','Peel and disengage'],['damage','Damage balance','Meaningful physical and magic sources'],
 ['objective','Objective pressure','Sustained damage and secure potential'],['wave','Wave / siege','Clear and ranged pressure'],
 ['early','Early pressure','Early rotation and contest tools'],['late','Scaling','Late damage and protection']
];
const STYLES={
 'Early aggression':{early:2,objective:1.5,fight:1.5},
 'Protect gold lane':{protect:2,late:1.5,front:1.5},
 'Pick-off':{fight:2,early:1.5,wave:1.15},
 'Teamfight':{fight:2,front:1.35,protect:1.3},
 'Split push':{wave:1.5,objective:1.5,early:1.1},
 Other:{}
};
const scaleLabel=['Missing','Limited','Ready','Strong'];
function cap(n){return Math.max(0,Math.min(3,n))}
function profile(names){
 const p=readDraftTraits(names),c=p.counts;
 // Objective potential depends on the assigned jungler and reliable sustained damage.
 const jungler=names[1],junglerFit=Boolean(jungler&&draftLaneSets.Jungle.has(jungler));
 const d=c.magic+c.physical;
 const axes={
 front:cap(c.front===0?0:c.front===1?2:3),
 fight:cap((c.init?1:0)+(c.control?1:0)+(c.aoe||c.lock>=2?1:0)),
 protect:cap((c.peel?2:0)+(c.peel>=2||c.antiDive?1:0)),
 damage:cap(c.magic&&c.physical?(d>=3?3:2):d>=2?1:0),
 objective:cap((junglerFit?1:0)+(c.objective?1:0)+(c.dps>=2||c.objective>=2?1:0)),
 wave:cap((c.wave?2:0)+(c.wave>=2||c.wave&&c.poke?1:0)),
 early:cap(c.early>=2?3:c.early===1?2:0),
 late:cap((c.late?1:0)+(c.dps?1:0)+(c.dps&&c.peel?1:0))
 };
 return {...p,axes,junglerFit,unknown:p.unknown,roles:names.map((n,i)=>({name:n,role:draftRoles[i],fit:!n?null:!draftKnown.has(n)||!Object.values(draftLaneSets).some(s=>s.has(n))?null:draftLaneSets[draftRoles[i]]?.has(n)??false}))};
}
function tacticalNotes(a,e,style){
 const c=a.counts,b=e.counts,risks=[],strengths=[],combos=[],match=[];
 const item=(list,title,detail,trait,priority=1)=>list.push({title,detail,trait,priority});
 const note=(t,d,tr,p)=>item(risks,t,d,tr,p),good=(t,d)=>item(strengths,t,d,'',0),vs=(t,d,tr,p)=>item(match,t,d,tr,p);
 if(c.front)good('Space to fight',a.members.front.join(', ')+' can contest space ahead of the damage dealers.');
 if(c.magic&&c.physical)good('Mixed damage','Meaningful physical and magic threats make defensive itemization less simple.');
 if(c.peel&&c.dps)good('Protected carry','Protection plus sustained damage supports front-to-back fights.');
 if(c.poke&&c.wave)good('Siege tools','Poke and lane clear can force opponents away before you commit.');
 if(c.early>=2)good('Early pressure','Multiple early-game tools can contest rotations with lane priority.');
 if(c.late&&c.dps)good('Scaling threat','Keep damage dealers farming and protect their item timing.');
 if(c.bigSet&&c.aoe&&a.members.aoe.some(n=>!a.members.bigSet.includes(n)))combos.push({title:'Set → area damage',detail:a.members.bigSet.join(', ')+' set up '+a.members.aoe.filter(n=>!a.members.bigSet.includes(n)).join(', ')+'. Let the engage land before spending follow-up.'});
 if(c.lock&&c.dive&&a.members.dive.some(n=>!a.members.lock.includes(n)))combos.push({title:'Lockdown → burst',detail:a.members.lock.join(', ')+' create a pick window for '+a.members.dive.filter(n=>!a.members.lock.includes(n)).join(', ')+'. Convert a pick into an objective.'});
 if(c.teamHeal&&c.front)combos.push({title:'Sustain the frontline',detail:a.members.teamHeal.join(', ')+' can extend fights for '+a.members.front.join(', ')+'. Avoid taking unnecessary poke first.'});
 if(c.split&&c.wave)combos.push({title:'Side-lane pressure',detail:a.members.split.join(', ')+' can threaten a side lane while the other four maintain wave control.'});
 if(a.count>=2){
 if(!c.front)note('Frontline gap','Add durability or deliberately use a ranged disengage plan.','front',3);
 if(!c.init&&!c.lock&&style!=='Split push')note('No clear fight starter','Add a reliable initiator or agree to counter-engage.','init',2);
 if(!c.control&&!c.lock)note('Limited lockdown','A reliable control pick helps stop divers and secure picks.','control',3);
 if(!c.dps)note('Low sustained damage','Add sustained damage for objectives and extended fights.','dps',3);
 if(c.physical>=2&&!c.magic)note('Physical-heavy damage','Add a magic damage threat to diversify damage.','magic',2);
 if(c.magic>=2&&!c.physical)note('Magic-heavy damage','Add a physical damage threat to diversify damage.','physical',2);
 if(!c.peel&&(c.fragile||c.dps))note('Carry protection gap','Keep at least one defensive tool for vulnerable damage dealers.','peel',3);
 if(!c.wave&&a.count>=3)note('Wave clear gap','Mid priority and defending towers may be harder.','wave',2);
 if(c.late>=2&&!c.early)note('Slow start','Avoid forcing early contests while scaling picks farm.','early',2);
 if(style==='Split push'&&!c.split)note('No tagged side-lane threat','Pick a mobile or strong side-lane hero if you intend to split.','split',2);
 if(style==='Protect gold lane'&&!c.peel)note('Style lacks protection','A protect-the-carry plan needs a dedicated peel tool.','peel',3);
 }
 if(a.unknown.length)note('Incomplete hero profiles',a.unknown.join(', ')+': review these kits manually before relying on the rubric.','',1);
 a.roles.filter(r=>r.fit===false).forEach(r=>note('Review '+r.role+' assignment',r.name+' is outside the curated common roles. Flex picks can work if practiced.','',1));
 if(e.count&&a.count){
 if(b.dive>=2){if(c.peel<1)vs('Backline under threat',e.members.dive.join(', ')+' threaten your carries. Reserve a defensive cooldown.','peel',3);
 if(!c.antiDive)vs('Repeated dive pressure','Consider anti-dive control or fight beside your protection.','antiDive',2);else vs('Counter-engage available',a.members.antiDive.join(', ')+' can disrupt entries; hold tools until the dive begins.','',1)}
 if(b.front>=2&&!c.antiTank)vs('Durable opposition',e.members.front.join(', ')+' may absorb your damage. Consider tank-busting or bypassing the frontline.','antiTank',3);
 if(b.antiMobility&&c.mobility>=2)vs('Mobility restriction',e.members.antiMobility.join(', ')+' can restrict movement. Bait their control before committing dashes.','',3);
 if(b.antiCC&&c.bigSet)vs('Engage reset', 'Enemy Diggie can neutralize crowd-control setups. Track his ultimate; stagger engages.','',3);
 if(c.antiCC&&b.bigSet)vs('Anti-control response','Your Diggie can help counter the enemy set; time the defensive ultimate.','',1);
 if(b.suppression&&c.fragile)vs('Single-target lockdown',e.members.suppression.join(', ')+' threaten isolated carries. Keep vision and play behind the frontline.','peel',3);
 if(e.picked.includes('Lolita')&&c.projectile>=2)vs('Projectile denial','Enemy Lolita can disrupt projectile-based attacks. Avoid firing key projectiles into her shield.','',2);
 if(b.poke>=2&&!c.init)vs('Enemy siege pressure','Avoid extended poke exchanges; find flanks or sustain through the pressure.','init',2);
 if(b.teamHeal>=1)vs('Enemy healing','Plan healing reduction and coordinated focus, rather than splitting damage.','',2);
 if(b.early>=2&&c.late>=2)vs('Early pressure vs scaling','Trade objectives rather than forcing a contest without lane priority.','early',3);
 if(b.aoe>=2&&c.fragile>=2)vs('Area-damage risk','Spread your formation; avoid stacking at narrow entrances.','',2);
 }
 return {strengths,risks:risks.sort((x,y)=>y.priority-x.priority),combos,match:match.sort((x,y)=>y.priority-x.priority)};
}
function draftUtility(a,e,style){
 const weights=STYLES[style]||{},c=a.counts,b=e.counts;
 let value=AXES.reduce((sum,[key])=>sum+a.axes[key]*(weights[key]||1),0);
 if(style==='Pick-off')value+=Math.min(c.lock+c.dive,3)*.8;
 if(style==='Split push')value+=Math.min(c.split,2)*1.4;
 if(style==='Teamfight')value+=Math.min(c.bigSet,1)*1.4+Math.min(c.aoe,2)*.5;
 if(b.dive>=2)value+=c.peel?1.5:0,value+=c.antiDive?1:0;
 if(b.front>=2)value+=c.antiTank?2:0;
 if(b.bigSet)value+=c.antiCC?2:0;
 if(b.antiCC&&c.bigSet>=1)value-=.8;
 if(b.antiMobility&&c.mobility>=2)value-=1;
 if(e.picked.includes('Lolita')&&c.projectile>=2)value-=1;
 if(b.poke>=2)value+=c.init?1:0;
 return value;
}
function availableOptions(work, a,e){
 const occupied=new Set([...work.ally,...work.enemy,...work.allyBan,...work.enemyBan].filter(Boolean));
 const style=work.style,base=draftUtility(a,e,style);
 const emptyIndices=work.ally.map((n,i)=>n?null:i).filter(i=>i!==null),slots=emptyIndices.length?emptyIndices:[0,1,2,3,4];
 const inventory=(window.VEXTOR_HEROES||[]).map(h=>h.name), result=[];
 for(const i of slots){
 const role=draftRoles[i],comfort=new Set(rosterRoleHeroNames(role).map(n=>n.toLowerCase()));
 const old=work.ally[i],oldComfort=old&&comfort.has(old.toLowerCase());
 const pool=inventory.filter(n=>!occupied.has(n)&&draftLaneSets[role]?.has(n)&&draftKnown.has(n));
 let entries=pool.map(n=>{
 const next=work.ally.slice();next[i]=n;const p=profile(next),delta=draftUtility(p,e,style)-base,com=comfort.has(n.toLowerCase());
 const gained=AXES.filter(([k])=>p.axes[k]>a.axes[k]).map(([,label])=>label);
 const traits=[];if(e.counts.dive>=2&&p.counts.antiDive>a.counts.antiDive)traits.push('anti-dive');
 if(e.counts.front>=2&&p.counts.antiTank>a.counts.antiTank)traits.push('tank-busting');
 if(e.counts.bigSet&&p.counts.antiCC>a.counts.antiCC)traits.push('anti-control');
 if(style==='Split push'&&p.counts.split>a.counts.split)traits.push('side-lane pressure');
 const lost=AXES.filter(([k])=>p.axes[k]<a.axes[k]).map(([,label])=>label);
 return {n,i,role,old,com,delta,rank:delta+(com?1.4:0)-(oldComfort?1.4:0),gained,traits,lost};
 }).filter(x=>!old||x.delta>0.4||(x.com&&!oldComfort&&x.delta>=0)).sort((x,y)=>y.rank-x.rank||y.delta-x.delta||x.n.localeCompare(y.n)).slice(0,3);
 if(entries.length)result.push({role,options:entries});
 }
 return result;
}
function banOptions(work,a){
 const c=a.counts,occupied=new Set([...work.ally,...work.enemy,...work.allyBan,...work.enemyBan].filter(Boolean));if(work.allyBan.every(Boolean)||a.count<2)return [];
 let options=[];
 function offer(names,why,weight){for(const n of names)if(!occupied.has(n)&&(window.VEXTOR_HEROES||[]).some(h=>h.name===n))options.push({n,why,weight})}
 if(c.bigSet)offer(['Diggie'],'Can disrupt crowd-control setups',4);
 if(c.mobility>=2)offer(['Khufra','Minsitthar'],'Can restrict dash-reliant entries',4);
 if(c.projectile>=2)offer(['Lolita'],'Can deny projectile pressure',4);
 if(c.front>=2)offer(['Karrie','Lunox','Cici'],'Threatens durable frontlines',3);
 if(c.fragile>=2&&!c.peel)offer(['Hayabusa','Ling','Saber'],'Threatens exposed backline',3);
 return options.sort((a,b)=>b.weight-a.weight).filter((x,i,all)=>all.findIndex(y=>y.n===x.n)===i).slice(0,3);
}
function gamePlan(a,e,style){
 const c=a.counts,b=e.counts,plan=[];
 let identity=(STYLES[style]?style:'Flexible')||'Flexible';
 if(style==='Other'){identity=c.bigSet&&c.aoe?'Teamfight':c.lock&&c.dive?'Pick-off':c.split&&c.wave?'Split push':c.peel&&c.dps?'Protect gold lane':c.early>=2?'Early aggression':'Flexible'}
 let opening=c.early>=2?'Use early priority to rotate together; contest the first neutral objective only when nearby lanes can move.':c.late>=2?'Secure farm and clear safely. Trade neutral objectives if the enemy has priority.':'Play for mid and jungle coordination; check lane priority before contesting.';
 let mid=identity==='Split push'?'Keep four players ready to clear and disengage while the side-laner creates pressure.':identity==='Pick-off'?'Create a numbers advantage with vision and lockdown, then convert it into towers or objectives.':identity==='Protect gold lane'?'Rotate around your main damage dealer; reserve protection for the enemy’s first entry.':identity==='Early aggression'?'Turn strong rotations into towers and objective control; avoid chasing after the fight is won.':'Group around objective entrances, establish vision and coordinate the first engage with follow-up damage.';
 let late=c.dps&&c.peel?'Fight front-to-back around your protected damage dealer. Secure waves before starting Lord.':'Clear waves first, avoid blind face-checks and look for a safe numbers advantage before Lord.';
 if(b.dive>=2)late+=' Keep peel available for enemy divers.';
 if(b.antiCC&&c.bigSet)mid+=' Track the enemy anti-control ultimate before using your set.';
 plan.push(['Early · lane priority',opening],['Mid · rotations',mid],['Late · Lord and high ground',late]);
 return {identity,plan};
}
function draftAnalysisCard(){
 const work=draftWork,a=profile(work.ally),e=profile(work.enemy),isOpen=document.querySelector('.draft-analysis')?.open??true;
 const reason=a.count+' / 5 Vextor picks · '+e.count+' / 5 opponent picks'+(a.unknown.length||e.unknown.length?' · incomplete hero coverage':'');
 const {strengths,risks,combos,match}=tacticalNotes(a,e,work.style);
 const status=a.count===5&&a.unknown.length===0?'Full lineup':'Provisional';
 const chips=(list)=>list.map(x=>'<div class="da-item"><b>'+esc(x.title)+'</b><p>'+esc(x.detail)+'</p></div>').join('');
 const notes=(list,empty)=>list.length?chips(list):'<p class="sub">'+esc(empty)+'</p>';
 const meter=(n,enemy=false)=>'<div class="da-meter2 '+(enemy?'opponent':'')+'" title="'+esc(scaleLabel[n])+'">'+[1,2,3].map(i=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')+'</div>';
 const comparison='<div class="da-compare"><div class="da-compare-head"><span>Capability</span><b>Vextor</b><b>Opponent</b></div>'+AXES.map(([k,l,h])=>'<div class="da-axis"><span title="'+esc(h)+'">'+esc(l)+'</span><div>'+meter(a.axes[k])+'<small>'+esc(scaleLabel[a.axes[k]])+'</small></div><div>'+ (e.count?meter(e.axes[k],true)+'<small>'+esc(scaleLabel[e.axes[k]])+'</small>':'<small>—</small>')+'</div></div>').join('')+'</div>';
 const gp=gamePlan(a,e,work.style),recommend=availableOptions(work,a,e),bans=banOptions(work,a);
 const top=recommend.map(r=>r.options[0]).sort((x,y)=>y.rank-x.rank).slice(0,3);
 const quickHTML=a.count<4&&top.length?'<section class="da-quick"><h3>Top next picks</h3><div class="da-rec-options">'+top.map(o=>'<button type="button" class="da-rec" data-da-pick="'+esc(o.n)+'" data-da-index="'+o.i+'">'+portrait(o.n)+'<span><b>'+esc(o.n)+(o.com?' <span class="da-star">★</span>':'')+'</b><small>'+esc(o.role+' · '+([...o.traits,...o.gained].slice(0,2).join(' · ')||'Role fit'))+'</small></span></button>').join('')+'</div></section>':'';
 const recommendHTML=recommend.length?'<details class="da-expand" '+(a.count>=4?'open':'')+'><summary>Best '+(a.count===5?'possible swaps':'next picks')+' by role</summary><p class="sub">Ranked by coverage, matchup fit, playstyle and that role’s comfort pool. Click to try an option.</p>'+recommend.map(r=>'<div class="da-rec-row"><b>'+esc(r.role)+'</b><div class="da-rec-options">'+r.options.map(o=>'<button type="button" class="da-rec" data-da-pick="'+esc(o.n)+'" data-da-index="'+o.i+'" title="'+esc(o.old?'Try replacing '+o.old:'Try picking '+o.n)+'">'+portrait(o.n)+'<span><b>'+esc(o.n)+(o.com?' <span class="da-star" title="Comfort hero for '+esc(o.role)+'">★</span>':'')+'</b><small>'+esc([...o.traits,...o.gained].slice(0,3).join(' · ')||'Role fit')+'</small>'+(o.lost.length?'<small class="da-tradeoff">Trade-off: '+esc(o.lost.join(', '))+'</small>':'')+'</span></button>').join('')+'</div></div>').join('')+'</details>':'<p class="sub">No clear improving swaps in the curated pool.</p>';
 const banHTML=bans.length?'<details class="da-expand"><summary>Situational ban targets</summary><p class="sub">Based on your current draft, not global ban rates. Check current tournament rules.</p><div class="da-rec-options">'+bans.map(o=>'<button type="button" class="da-rec" data-da-ban="'+esc(o.n)+'" title="Add '+esc(o.n)+' to first ally ban slot">'+portrait(o.n)+'<span><b>'+esc(o.n)+'</b><small>'+esc(o.why)+'</small></span></button>').join('')+'</div></details>':'';
 const priority=[...risks,...match].filter(x=>x.priority===3).slice(0,3);
 return '<details class="draft-analysis da-v2" '+(isOpen?'open':'')+'><summary><span><strong>Draft analysis</strong><small>'+esc(reason)+'</small></span><span class="da-live">LIVE</span></summary>'+(!a.count?'<p class="da-disclaimer">Add Vextor picks to reveal matchup analysis and recommendations.</p>':'<div class="da-strategy"><div><span class="sub">Selected game plan</span><h3>'+esc(gp.identity)+'</h3></div><span class="da-status">'+esc(status)+'</span></div>'+(priority.length?'<section class="da-priority"><h3>Fix first</h3>'+chips(priority)+'</section>':'')+comparison+quickHTML+recommendHTML+banHTML+'<details class="da-expand"><summary>Win condition & objective plan</summary>'+gp.plan.map(([t,d])=>'<div class="da-item"><b>'+esc(t)+'</b><p>'+esc(d)+'</p></div>').join('')+'</details><details class="da-expand"><summary>Strengths, weaknesses & combos</summary><div class="da-columns"><section><h3 class="da-good">Strengths</h3>'+notes(strengths,'No clear tagged strengths yet.')+'</section><section><h3 class="da-risk">'+(a.count<5?'Open gaps':'Weaknesses')+'</h3>'+notes(risks,'No major gaps flagged by the rubric.')+'</section></div>'+(combos.length?'<section class="da-match"><h3>Hero synergy</h3>'+chips(combos)+'</section>':'')+'</details>'+(e.count?'<details class="da-expand" open><summary>Opponent matchup</summary>'+notes(match,'No specific kit interactions flagged yet.')+'</details>':'')+'<p class="da-disclaimer">Qualitative kit-based rubric; not live patch stats, lane-win odds or win prediction. Missing on a partial draft means not yet covered. Untagged heroes and unconventional builds need manual review. <a href="https://www.mobilelegends.com/hero/list" target="_blank" rel="noopener noreferrer">Official hero reference</a></p>')+'</details>';
}
document.addEventListener('click',e=>{
 const pick=e.target.closest('[data-da-pick]'),ban=e.target.closest('[data-da-ban]');if(!draftWork||(!pick&&!ban))return;
 if(pick){const n=pick.dataset.daPick,i=Number(pick.dataset.daIndex),old=draftWork.ally[i];if(i<0||i>4||!Number.isInteger(i)||heroAt(n))return;if(old&&!confirm('Try '+n+' instead of '+old+' in '+draftRoles[i]+'?'))return;placeHero(n,'ally:'+i)}
 if(ban){const n=ban.dataset.daBan,i=draftWork.allyBan.findIndex(x=>!x);if(i>=0&&!heroAt(n))placeHero(n,'allyBan:'+i)}
});
