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
// Patch 2.2.38 review and alternate lanes seen in MSC 2026.
const laneExtras={
 EXP:'Aldous|Alice|Badang|Bane|Edith|Freya|Gloo|Paquito|Silvanna|Sora|Yin|Zilong|Barats|Belerick|Chou|Balmond',
 Jungle:'Alucard|Bane|Hanzo|Saber|Yin|Guinevere|Paquito|Sun|Dyrroth|Freya',
 Mid:'Selena',Gold:'Paquito',Roam:'Marcel|Natalia|Saber|Selena|Edith'
};
for(const [role,names] of Object.entries(laneExtras))for(const n of names.split('|'))draftLaneSets[role].add(n);
const flexCases=new Set(['Gold:Paquito','EXP:Belerick','EXP:Barats','Jungle:Guinevere']);
for(const [key,names] of Object.entries({
 control:'Marcel|Edith|Alpha|Sora|Bane|Lukas|Lapu-Lapu|Zilong|Freya',
 front:'Sora|Khaleed', wave:'Masha|Paquito|Sora|Ruby|X.Borg|Alice|Benedetta|Lapu-Lapu|Eudora|Lunox|Brody|Balmond|Alpha|Valentina',
 peel:'Marcel', projectile:"Chang'e|Selena|Cyclops|Granger|Kimmy",dive:'Sora|Hanzo',
 init:'Alpha|Sora',dps:'Lunox|Lylia|Chang\'e|Gord|Alice',objective:'Lunox|Alucard|Hanzo',
 burst:'Aamon|Aurora|Eudora|Gusion|Harley|Hayabusa|Hirara|Kadita|Lancelot|Nolan|Paquito|Saber|Vale|Pharsa|Brody'
})){
 for(const n of names.split('|')){(draftTraitSets[key]??=new Set()).add(n);draftKnown.add(n)}
}
draftTraitSets.dps.delete('Belerick');
draftTraitSets.early.delete('Dyrroth');
draftTraitSets.wave.delete('Eudora');
const kitPairs=[
 ['Khufra',['Fanny'],'Save Bouncing Ball for the cable path.','Wait for Bouncing Ball to end before using cables.'],
 ['Lolita',["Chang'e",'Selena'],'Face the incoming projectiles and save the shield for the key volley.','Change the firing angle or wait out the shield.'],
 ['Diggie',['Atlas','Tigreal','Minotaur'],'Save Time Journey for the group engage.','Force Time Journey first, then stagger your next engage.'],
 ['Minsitthar',['Harith','Lancelot','Benedetta','Wanwan'],'Place the ultimate across the entry route.','Fight outside the restriction zone and delay the dash.']
];
function kitAnswers(team,opponent){
 return kitPairs.flatMap(([hero,targets,call,reply])=>{
  const hit=targets.filter(n=>opponent.picked.includes(n));
  return team.picked.includes(hero)&&hit.length?[{hero,hit,call,reply}]:[];
 });
}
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
 fight:cap((c.init?1:0)+(c.control?1:0)+(c.aoe&&c.init&&p.members.aoe.some(n=>p.members.init.some(m=>m!==n))||c.lock>=2?1:0)),
 protect:cap((c.peel?2:0)+(c.peel>=2||c.antiDive?1:0)),
 damage:cap(c.magic&&c.physical?(d>=3?3:2):d>=2?1:0),
 objective:cap((junglerFit?1:0)+(c.objective?1:0)+(c.dps>=2||c.objective>=2?1:0)),
 wave:cap((c.wave?2:0)+(c.wave>=2?1:0)),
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
 if(c.teamHeal&&c.front&&a.members.teamHeal.some(n=>a.members.front.some(m=>m!==n)))combos.push({title:'Sustain the frontline',detail:a.members.teamHeal.join(', ')+' can extend fights for '+a.members.front.join(', ')+'. Avoid taking unnecessary poke first.'});
 if(c.split&&c.wave&&a.members.split.some(n=>a.members.wave.some(m=>m!==n)))combos.push({title:'Side-lane pressure',detail:a.members.split.join(', ')+' can threaten a side lane while the other four maintain wave control.'});
 if(a.count>=2){
 if(!c.front)note('Frontline gap','Add durability or deliberately use a ranged disengage plan.','front',3);
 if(!c.init&&!c.lock&&style!=='Split push')note('No clear fight starter','Add a reliable initiator or agree to counter-engage.','init',2);
 if(!c.control&&!c.lock)note('Limited lockdown','A reliable control pick helps stop divers and secure picks.','control',3);
 if(!c.dps)note('Low sustained damage',a.count===5?'Look for a pick before Lord. Avoid a long damage race.':'Add sustained damage for objectives and extended fights.','dps',3);
 if(c.physical>=2&&!c.magic)note('Physical-heavy damage','Add a magic damage threat to diversify damage.','magic',2);
 if(c.magic>=2&&!c.physical)note('Magic-heavy damage','Add a physical damage threat to diversify damage.','physical',2);
 if(!c.peel&&(c.fragile||c.dps)&&b.dive<2)note('Carry protection gap','Keep at least one defensive tool for vulnerable damage dealers.','peel',3);
 if(!c.wave&&a.count>=3)note('Wave clear gap','Mid priority and defending towers may be harder.','wave',2);
 if(c.late>=2&&!c.early)note('Slow start','Avoid forcing early contests while scaling picks farm.','early',2);
 if(style==='Split push'&&!c.split)note('No tagged side-lane threat','Pick a mobile or strong side-lane hero if you intend to split.','split',2);
 if(style==='Protect gold lane'&&!c.peel)note('Style lacks protection','A protect-the-carry plan needs a dedicated peel tool.','peel',3);
 }
 if(a.unknown.length)note('Incomplete hero profiles',a.unknown.join(', ')+': review these kits manually before relying on the rubric.','',1);
 a.roles.filter(r=>r.fit===false).forEach(r=>note('Review '+r.role+' assignment',r.name+' is outside the curated common roles. Flex picks can work if practiced.','',1));
 if(e.count){
 for(const x of kitAnswers(e,a))vs(x.hero+' threatens '+x.hit.join(' / '),x.reply,'',4);
 for(const x of kitAnswers(a,e))vs(x.hero+' into '+x.hit.join(' / '),x.call,'',1);
 if(c.burst&&c.lock&&b.fragile&&!b.peel&&e.count>=4)vs('Catch opportunity','Look for '+e.members.fragile.join(' or ')+' away from cover. Check for help before committing.','',1);
 if(b.dive>=2){if(c.peel<1)vs('Backline under threat',e.members.dive.join(', ')+' threaten your carries. Reserve a defensive cooldown.','peel',3);
 if(!c.antiDive)vs('Repeated dive pressure','Consider anti-dive control or fight beside your protection.','antiDive',2);else vs('Counter-engage available',a.members.antiDive.join(', ')+' can disrupt entries; hold tools until the dive begins.','',1)}
 if(b.front>=2&&!c.antiTank)vs('Durable opposition',e.members.front.join(', ')+' may absorb your damage. Consider tank-busting or bypassing the frontline.','antiTank',3);
 if(b.antiMobility&&c.mobility>=2)vs('Mobility restriction',e.members.antiMobility.join(', ')+' can restrict movement. Bait their control before committing dashes.','',3);
 if(b.antiCC&&c.bigSet&&!kitAnswers(e,a).length)vs('Engage reset', 'Enemy Diggie can neutralize crowd-control setups. Track his ultimate; stagger engages.','',3);
 if(c.antiCC&&b.bigSet&&!kitAnswers(a,e).length)vs('Anti-control response','Your Diggie can help counter the enemy set; time the defensive ultimate.','',1);
 if(b.suppression&&c.fragile)vs('Single-target lockdown',e.members.suppression.join(', ')+' threaten isolated carries. Keep vision and play behind the frontline.','peel',3);
 if(e.picked.includes('Lolita')&&c.projectile>=2&&!kitAnswers(e,a).some(x=>x.hero==='Lolita'))vs('Projectile denial','Enemy Lolita can disrupt projectile-based attacks. Avoid firing key projectiles into her shield.','',2);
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
 if(b.dive>=2)value+=(c.peel?1.5:0)+(c.antiDive?1:0);
 if(b.front>=2)value+=c.antiTank?2:0;
 if(b.bigSet)value+=c.antiCC?2:0;
 if(b.antiCC&&c.bigSet>=1)value-=.8;
 if(b.antiMobility&&c.mobility>=2)value-=1;
 if(e.picked.includes('Lolita')&&c.projectile>=2)value-=1;
 if(b.poke>=2)value+=c.init?1:0;
 value+=kitAnswers(a,e).length*3-kitAnswers(e,a).length*2.5;
 if(c.burst&&c.lock)value+=1;
 if(a.count>=4&&!c.dps)value-=2;
 if(a.count>=4&&!c.front)value-=2;
 if(a.count>=4&&!c.wave)value-=2;
 return value;
}
function availableOptions(work, a,e){
 const occupied=new Set([...work.ally,...work.enemy,...work.allyBan,...work.enemyBan].map(n=>n.toLowerCase()));
 const style=work.style,base=draftUtility(a,e,style);
 const emptyIndices=work.ally.map((n,i)=>n?null:i).filter(i=>i!==null),slots=emptyIndices.length?emptyIndices:[0,1,2,3,4];
 const inventory=(window.VEXTOR_HEROES||[]).map(h=>h.name), result=[];
 for(const i of slots){
 const role=draftRoles[i],comfort=new Set(rosterRoleHeroNames(role).map(n=>n.toLowerCase()));
 const old=work.ally[i],oldComfort=old&&comfort.has(old.toLowerCase());
 const pool=inventory.filter(n=>!occupied.has(n.toLowerCase())&&draftLaneSets[role]?.has(n)&&draftKnown.has(n));
 let entries=pool.map(n=>{
 const next=work.ally.slice();next[i]=n;const p=profile(next),delta=draftUtility(p,e,style)-base,com=comfort.has(n.toLowerCase());
 const gained=AXES.filter(([k])=>p.axes[k]>a.axes[k]).map(([,label])=>label);
 const traits=kitAnswers(p,e).filter(x=>x.hero===n).map(x=>'answers '+x.hit.join(' / '));
 if(flexCases.has(role+':'+n))traits.unshift('Flex pick');
 if(!a.counts.burst&&p.counts.burst&&p.counts.lock)traits.push('burst follow-up');if(e.counts.dive>=2&&p.counts.antiDive>a.counts.antiDive)traits.push('anti-dive');
 if(e.counts.front>=2&&p.counts.antiTank>a.counts.antiTank)traits.push('tank-busting');
 if(e.counts.bigSet&&p.counts.antiCC>a.counts.antiCC)traits.push('anti-control');
 if(style==='Split push'&&p.counts.split>a.counts.split)traits.push('side-lane pressure');
 const lost=AXES.filter(([k])=>p.axes[k]<a.axes[k]).map(([,label])=>label);
 return {n,i,role,old,com,delta,rank:delta+(com?1.4:0)-(flexCases.has(role+':'+n)&&!com?1.8:0)-(oldComfort?1.4:0),gained,traits,lost};
 }).filter(x=>!old||x.delta>0.4||(x.com&&!oldComfort&&x.delta>=0)).sort((x,y)=>y.rank-x.rank||y.delta-x.delta||x.n.localeCompare(y.n)).slice(0,3);
 if(entries.length)result.push({role,options:entries});
 }
 return result;
}
function banOptions(work,a){
 const c=a.counts,occupied=new Set([...work.ally,...work.enemy,...work.allyBan,...work.enemyBan].map(n=>n.toLowerCase()));if(work.allyBan.every(Boolean)||work.enemy.every(Boolean)||a.count<1)return [];
 let options=[];
 function offer(names,why,weight){for(const n of names)if(!occupied.has(n.toLowerCase())&&(window.VEXTOR_HEROES||[]).some(h=>h.name===n))options.push({n,why,weight})}
 for(const [hero,targets] of kitPairs){
 const hit=targets.filter(n=>a.picked.includes(n));
 if(hit.length)offer([hero],'Can disrupt '+hit.join(' / '),6)
 }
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
 if(b.dive>=2)late+=c.peel?' Keep peel available for enemy divers.':' Stay close together and avoid isolated rotations.';
 if(b.antiCC&&c.bigSet)mid+=' Track the enemy anti-control ultimate before using your set.';
 plan.push(['Early · lane priority',opening],['Mid · rotations',mid],['Late · Lord and high ground',late]);
 return {identity,plan};
}

// Try both open positions together. No future enemy picks are assumed.
let pairCache=null,coachUndo=null;
function finishPairs(work,a,e){
 const open=draftRoles.map((r,i)=>i).filter(i=>!work.ally[i]);
 if(open.length!==2)return [];
 const pools=open.map(i=>rosterRoleHeroNames(draftRoles[i]).map(x=>x.toLowerCase()));
 const key=JSON.stringify([work.ally,work.enemy,work.allyBan,work.enemyBan,work.style,pools]);
 if(pairCache?.key===key)return pairCache.result;
 const used=new Set(draftSides.flatMap(s=>work[s].map(x=>x.toLowerCase())));
 const choices=open.map(i=>(window.VEXTOR_HEROES||[]).map(h=>h.name).filter(n=>draftLaneSets[draftRoles[i]].has(n)&&!used.has(n.toLowerCase())));
 const rows=[];
 for(const left of choices[0])for(const right of choices[1]){
  if(left===right)continue;
  const names=[left,right],next=work.ally.slice();
  let bonus=0;
  open.forEach((i,j)=>{next[i]=names[j];bonus+=pools[j].includes(names[j].toLowerCase())?1.4:flexCases.has(draftRoles[i]+':'+names[j])?-1.8:0});
  const p=profile(next),value=draftUtility(p,e,work.style)+bonus;
  const gains=AXES.filter(([k])=>p.axes[k]>a.axes[k]).map(([,label])=>label);
  const gaps=AXES.slice(0,6).filter(([k])=>p.axes[k]<2).map(([,label])=>label);
  if(e.counts.front>=2&&!p.counts.antiTank)gaps.push('Tank damage');
  for(const x of kitAnswers(e,p))gaps.push('Watch '+x.hero);
  for(const x of kitAnswers(p,e))if(names.includes(x.hero))gains.unshift(x.hero+' into '+x.hit.join(' / '));
  rows.push({names,open,value,gains,gaps});
 }
 rows.sort((x,y)=>y.value-x.value);
 const best=rows[0],alt=best&&rows.find(x=>x.names.every(n=>!best.names.includes(n)));
 const result=[best,alt].filter(Boolean);pairCache={key,result};return result;
}
function pairMarkup(work,a,e){
 const pairs=finishPairs(work,a,e);
 return pairs.length?'<section class="vx-pairs"><h3>Last two picks</h3><p class="sub">Compare two ways to finish. Tap one hero to try it.</p>'+pairs.map(row=>'<div class="vx-pair">'+row.names.map((n,j)=>'<button type="button" class="da-rec" data-da-pick="'+esc(n)+'" data-da-index="'+row.open[j]+'">'+portrait(n)+'<span><b>'+esc(n)+'</b><small>'+draftRoles[row.open[j]]+(flexCases.has(draftRoles[row.open[j]]+':'+n)?' · Flex':'')+'</small></span></button>').join('')+'<p>'+esc(row.gains.slice(0,4).join(' · ')||'Role coverage')+(row.gaps.length?'<br><span>Check '+esc(row.gaps.join(', '))+'</span>':'')+'</p></div>').join('')+'</section>':'';
}
function snapshotDraft(){return JSON.stringify(draftSides.map(s=>draftWork[s]))}
function applyCoach(n,key){
 const before=snapshotDraft(),next=JSON.parse(before),[side,i]=findSlot(key);next[draftSides.indexOf(side)][i]=n;
 coachUndo={work:draftWork,before,after:JSON.stringify(next),n};placeHero(n,key);
}
function reviewInfo(){
 return '<details class="da-expand"><summary>How picks are ranked</summary><p class="sub">Each candidate is tried in its lane. The ranking weighs team coverage, playstyle, known kit interactions and that player’s comfort pool. With two lanes open, both picks are tested together. Future picks, items and execution remain uncertain. The bars describe available tools. They are not win odds.</p><p class="sub">Manual review · <a href="https://www.mobilelegends.com/news/articleldetail?newsid=3774759" target="_blank" rel="noopener">Patch 2.2.38</a> · <a href="https://www.mobilelegends.com/hero/list" target="_blank" rel="noopener">Hero skills</a> · <a href="https://www.mlbbanalytics.com/esports?tab=matches&amp;tournament=msc-2026" target="_blank" rel="noopener">MSC 2026 draft examples</a>. Tournament examples inform flex roles only. Check the event patch before locking picks.</p></details>';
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
 const focus=/^ally:[0-4]$/.test(draftTarget)?recommend.find(r=>r.role===draftRoles[Number(draftTarget.slice(-1))]):null;
 const top=focus?focus.options:recommend.map(r=>r.options[0]).sort((x,y)=>y.rank-x.rank).slice(0,3);
 const quickHTML=(a.count<4||focus)&&top.length?'<section class="da-quick"><h3>'+(focus?'Options for '+focus.role:'Top next picks')+'</h3><div class="da-rec-options">'+top.map(o=>'<button type="button" class="da-rec" data-da-pick="'+esc(o.n)+'" data-da-index="'+o.i+'">'+portrait(o.n)+'<span><b>'+esc(o.n)+(o.com?' <span class="da-star">★</span>':'')+'</b><small>'+esc(o.role+' · '+([...o.traits,...o.gained].slice(0,2).join(' · ')||'Role fit'))+'</small></span></button>').join('')+'</div></section>':'';
 const recommendHTML=recommend.length?'<details class="da-expand" '+(a.count>=4?'open':'')+'><summary>Best '+(a.count===5?'possible swaps':'next picks')+' by role</summary><p class="sub">Ranked by coverage, matchup fit, playstyle and that role’s comfort pool. Click to try an option.</p>'+recommend.map(r=>'<div class="da-rec-row"><b>'+esc(r.role)+'</b><div class="da-rec-options">'+r.options.map(o=>'<button type="button" class="da-rec" data-da-pick="'+esc(o.n)+'" data-da-index="'+o.i+'" title="'+esc(o.old?'Try replacing '+o.old:'Try picking '+o.n)+'">'+portrait(o.n)+'<span><b>'+esc(o.n)+(o.com?' <span class="da-star" title="Comfort hero for '+esc(o.role)+'">★</span>':'')+'</b><small>'+esc([...o.traits,...o.gained].slice(0,3).join(' · ')||'Role fit')+'</small>'+(o.lost.length?'<small class="da-tradeoff">Trade-off: '+esc(o.lost.join(', '))+'</small>':'')+'</span></button>').join('')+'</div></div>').join('')+'</details>':'<p class="sub">No clear improving swaps in the curated pool.</p>';
 const banHTML=bans.length?'<details class="da-expand"><summary>Situational ban targets</summary><p class="sub">Based on your current draft, not global ban rates. Check current tournament rules.</p><div class="da-rec-options">'+bans.map(o=>'<button type="button" class="da-rec" data-da-ban="'+esc(o.n)+'" title="Add '+esc(o.n)+' to first ally ban slot">'+portrait(o.n)+'<span><b>'+esc(o.n)+'</b><small>'+esc(o.why)+'</small></span></button>').join('')+'</div></details>':'';
 const priority=[...match,...risks].filter(x=>x.priority>=3).sort((x,y)=>y.priority-x.priority).slice(0,2);
 const undo=coachUndo?.work===work&&coachUndo.after===snapshotDraft()?'<button type="button" class="outline vx-undo" data-da-undo>Undo '+esc(coachUndo.n)+'</button>':'';
 const flex=a.roles.filter(r=>flexCases.has(r.role+':'+r.name)).map(r=>r.name+' '+r.role);
 const flexNote=flex.length?'<p class="sub">Flex pick · '+esc(flex.join(', '))+'. Confirm the lane matchup and player comfort.</p>':'';
 const laneNote=e.unknown.length?'<p class="sub">Opponent with limited data · '+esc(e.unknown.join(', '))+'</p>':'';
 const fold=(html)=>'<details class="da-expand"><summary>Compare all eight capabilities</summary>'+html+'</details>';
 return '<details class="draft-analysis da-v2" '+(isOpen?'open':'')+'><summary><span><strong>Draft analysis</strong><small>'+esc(reason)+'</small></span><span class="da-live">LIVE</span></summary>'+undo+flexNote+laneNote+(!a.count&&!e.count?'<p class="da-disclaimer">Add a pick on either side for draft advice.</p>':'<div class="da-strategy"><div><span class="sub">Selected game plan</span><h3>'+esc(gp.identity)+'</h3></div><span class="da-status">'+esc(status)+'</span></div>'+(priority.length?'<section class="da-priority"><h3>Fix first</h3>'+chips(priority)+'</section>':'')+pairMarkup(work,a,e)+quickHTML+recommendHTML+banHTML+fold(comparison)+'<details class="da-expand"><summary>Win condition & objective plan</summary>'+gp.plan.map(([t,d])=>'<div class="da-item"><b>'+esc(t)+'</b><p>'+esc(d)+'</p></div>').join('')+'</details><details class="da-expand"><summary>Strengths, weaknesses & combos</summary><div class="da-columns"><section><h3 class="da-good">Strengths</h3>'+notes(strengths,'No clear tagged strengths yet.')+'</section><section><h3 class="da-risk">'+(a.count<5?'Open gaps':'Weaknesses')+'</h3>'+notes(risks,'No major gaps flagged by the rubric.')+'</section></div>'+(combos.length?'<section class="da-match"><h3>Hero synergy</h3>'+chips(combos)+'</section>':'')+'</details>'+(e.count?'<details class="da-expand" open><summary>Opponent matchup</summary>'+notes(match,'No specific kit interactions flagged yet.')+'</details>':'')+reviewInfo())+'</details>';
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-da-undo]')&&coachUndo?.work===draftWork&&coachUndo.after===snapshotDraft()){
  const previous=JSON.parse(coachUndo.before);draftSides.forEach((s,i)=>draftWork[s]=previous[i]);coachUndo=null;draftDirty=true;draftSelected='';draftTarget='';renderDraftArea();return;
 }
 const pick=e.target.closest('[data-da-pick]'),ban=e.target.closest('[data-da-ban]');if(!draftWork||(!pick&&!ban))return;
 if(pick){const n=pick.dataset.daPick,i=Number(pick.dataset.daIndex),old=draftWork.ally[i];if(i<0||i>4||!Number.isInteger(i)||heroAt(n))return;if(old&&!confirm('Try '+n+' instead of '+old+' in '+draftRoles[i]+'?'))return;applyCoach(n,'ally:'+i)}
 if(ban){const n=ban.dataset.daBan,i=draftWork.allyBan.findIndex(x=>!x);if(i>=0&&!heroAt(n))applyCoach(n,'allyBan:'+i)}
});
