'use strict';
// Heuristic composition profiles. These are qualitative, build-dependent tags,
// not live patch statistics, counter win rates or guarantees.
const draftTraitGroups={
front:'Akai|Alice|Arlott|Atlas|Balmond|Barats|Baxia|Belerick|Carmilla|Edith|Esmeralda|Fredrinn|Gatotkaca|Gloo|Grock|Hilda|Hylos|Johnson|Kalea|Khufra|Lapu-Lapu|Leomord|Lolita|Lukas|Martis|Masha|Minotaur|Minsitthar|Phoveus|Ruby|Terizla|Thamuz|Tigreal|Uranus|Yu Zhong',
init:'Akai|Arlott|Atlas|Badang|Barats|Carmilla|Chip|Chou|Edith|Franco|Fredrinn|Gatotkaca|Grock|Guinevere|Hylos|Jawhead|Johnson|Kadita|Kaja|Kalea|Khufra|Lapu-Lapu|Lolita|Minotaur|Minsitthar|Ruby|Terizla|Tigreal|Yu Zhong',
control:'Akai|Arlott|Atlas|Aurora|Badang|Barats|Belerick|Carmilla|Chip|Chou|Edith|Eudora|Franco|Fredrinn|Gatotkaca|Gloo|Grock|Guinevere|Jawhead|Johnson|Kadita|Kaja|Kalea|Khufra|Lolita|Luo Yi|Martis|Minotaur|Minsitthar|Moskov|Nana|Ruby|Saber|Selena|Silvanna|Terizla|Tigreal|Vale|Valir|Vexana|Xavier|Yin|Zhuxin',
peel:'Akai|Angela|Aurora|Belerick|Diggie|Estes|Faramis|Floryn|Franco|Grock|Kalea|Khufra|Lolita|Mathilda|Minotaur|Minsitthar|Nana|Rafaela|Ruby|Tigreal|Valir|Zhuxin',
sustain:'Alice|Alpha|Angela|Balmond|Bane|Carmilla|Cici|Esmeralda|Estes|Faramis|Floryn|Fredrinn|Hilda|Hylos|Kalea|Lapu-Lapu|Lukas|Minotaur|Rafaela|Ruby|Thamuz|Uranus|X.Borg|Yu Zhong',
dps:'Alpha|Argus|Aulus|Beatrix|Belerick|Brody|Bruno|Cici|Claude|Clint|Cyclops|Freya|Granger|Hanabi|Harith|Irithel|Ixia|Karrie|Kimmy|Layla|Masha|Melissa|Miya|Moskov|Natan|Obsidia|Popol and Kupa|Roger|Sun|Thamuz|Wanwan|Yi Sun-shin|Zhask|Zilong',
magic:'Aamon|Alice|Angela|Aurora|Baxia|Belerick|Carmilla|Cecilion|Chang\'e|Cyclops|Diggie|Dori|Edith|Esmeralda|Eudora|Faramis|Floryn|Gatotkaca|Gloo|Gord|Guinevere|Gusion|Harith|Harley|Hylos|Johnson|Joy|Julian|Kadita|Kagura|Kaja|Karina|Kimmy|Lunox|Luo Yi|Lylia|Mathilda|Nana|Natan|Novaria|Odette|Pharsa|Phoveus|Rafaela|Selena|Silvanna|Valentina|Vale|Valir|Vexana|Xavier|Yve|Zetian|Zhask|Zhuxin',
physical:'Akai|Aldous|Alpha|Alucard|Argus|Arlott|Atlas|Aulus|Badang|Balmond|Bane|Barats|Beatrix|Benedetta|Brody|Bruno|Chou|Cici|Claude|Clint|Dyrroth|Fanny|Franco|Fredrinn|Freya|Granger|Grock|Hanabi|Hanzo|Hayabusa|Helcurt|Hilda|Irithel|Ixia|Jawhead|Karrie|Khaleed|Khufra|Lancelot|Lapu-Lapu|Layla|Leomord|Lesley|Ling|Lolita|Lukas|Martis|Masha|Melissa|Minotaur|Minsitthar|Miya|Moskov|Natalia|Nolan|Obsidia|Paquito|Popol and Kupa|Roger|Ruby|Saber|Sora|Sun|Suyou|Terizla|Thamuz|Tigreal|Wanwan|X.Borg|Yi Sun-shin|Yin|Yu Zhong|Zilong',
poke:'Beatrix|Brody|Cecilion|Chang\'e|Clint|Granger|Gord|Ixia|Kagura|Layla|Lesley|Lylia|Nana|Novaria|Pharsa|Selena|Xavier|Yve|Zetian',
dive:'Aamon|Aldous|Alucard|Argus|Arlott|Benedetta|Chou|Dyrroth|Fanny|Freya|Gatotkaca|Guinevere|Gusion|Harley|Hayabusa|Helcurt|Jawhead|Joy|Julian|Kadita|Karina|Khaleed|Lancelot|Lapu-Lapu|Leomord|Ling|Martis|Natalia|Nolan|Paquito|Phoveus|Roger|Saber|Suyou|Yin|Yu Zhong|Zilong',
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
Jungle:'Aamon|Akai|Alpha|Balmond|Barats|Baxia|Fanny|Fredrinn|Gusion|Hayabusa|Helcurt|Joy|Julian|Karina|Lancelot|Ling|Martis|Nolan|Roger|Suyou|Yi Sun-shin|Aulus|Granger|Harley|Leomord',
Mid:"Aurora|Cecilion|Chang'e|Cyclops|Eudora|Faramis|Gord|Harith|Kadita|Kagura|Lunox|Luo Yi|Lylia|Nana|Novaria|Odette|Pharsa|Vale|Valentina|Valir|Vexana|Xavier|Yve|Zetian|Zhask|Zhuxin",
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
function assessDraft(ally,enemy){
 const a=readDraftTraits(ally),e=readDraftTraits(enemy),s=[],w=[],m=[];
 const add=(list,title,detail,trait)=>list.push({title,detail,trait});
 const c=a.counts,b=e.counts,covered=a.count-a.unknown.length;
 if(!a.count)return {a,e,s,w,m};
 if(c.front)add(s,'Frontline available',a.members.front.join(', ')+' can occupy space and absorb pressure.','front');
 if(c.init&&c.control)add(s,'Fight setup',a.members.init.join(', ')+' can help create a window for follow-up damage.','init');
 if(c.magic&&c.physical)add(s,'Mixed damage','Physical and magic damage sources make defensive itemization less straightforward.','magic');
 if(c.dps)add(s,'Sustained damage',a.members.dps.join(', ')+' can help in extended fights and objective contests.','dps');
 if(c.peel)add(s,'Carry protection',a.members.peel.join(', ')+' offer tools to defend vulnerable teammates.','peel');
 if(c.wave&&c.poke)add(s,'Siege / wave pressure','Wave clear and ranged poke can help contest space before committing.','wave');
 if(covered>=2){
  if(!c.front)add(w,'No tagged frontline','Add a durable EXP, jungle or roam pick to contest space safely.','front');
  if(!c.init)add(w,'Limited initiation','Consider a reliable engage hero, or deliberately play a poke / counter-engage comp.','init');
  if(!c.control)add(w,'Limited hard control','Add lockdown to secure picks and interrupt enemy threats.','control');
  if(!c.dps)add(w,'Limited sustained damage','Consider a sustained damage pick for longer fights and objectives.','dps');
  if(!c.peel&&c.dps)add(w,'Exposed damage dealers','Consider peel or disengage to help your carries survive dives.','peel');
  if(!c.magic&&c.physical>=2)add(w,'Physical-heavy damage','Add a meaningful magic damage source if possible.','magic');
  if(!c.physical&&c.magic>=2)add(w,'Magic-heavy damage','Add a meaningful physical damage source if possible.','physical');
  if(!c.wave&&a.count>=3)add(w,'Limited tagged wave clear','Add reliable lane clear, especially for mid control.','wave');
  if(c.late>=2&&!c.early)add(w,'Scaling needs time','Protect farm and avoid forcing early contests without lane priority.','early');
 }
 if(e.count){
  if(b.dive>=2&&!c.peel)add(m,'Opponent can dive','Protect the backline against '+e.members.dive.join(', ')+'. Consider peel or disengage.','peel');
  if(b.dive>=2&&!c.antiDive)add(m,'Mobile enemy threats','Consider anti-dive tools to disrupt repeated entries.','antiDive');
  if(b.front>=2&&!c.antiTank)add(m,'Durable enemy frontline','Consider tank-busting damage or play around isolated targets.','antiTank');
  if(b.control>=2&&c.dive>=2)add(m,'Risky dive windows','Enemy control may punish your entries; bait key cooldowns before diving.','');
  if(b.poke>=2&&!c.init)add(m,'Enemy can wear you down','Engage decisively or use sustain and wave clear to avoid losing space.','init');
  if(b.early>=2&&c.late>=2)add(m,'Early pressure vs scaling','Expect contested early rotations; prioritize safe farm and trade objectives when needed.','early');
  if(e.picked.includes('Diggie')&&c.init>=2)add(m,'Enemy anti-control','Diggie may disrupt crowd-control setups. Track his ultimate before committing.','');
  if(b.sustain>=2)add(m,'Enemy sustain','Coordinate burst and consider appropriate healing-reduction itemization.','');
  if(c.control>=2&&b.dive>=2)add(m,'Counter-engage opportunity','Keep lockdown ready for enemy divers rather than spending every control skill first.','');
 }
 return {a,e,s,w,m};
}
function draftFixCandidates(trait){
 if(!trait||!draftTraitSets[trait])return [];
 let emptyLanes=draftRoles.filter((_,i)=>!draftWork.ally[i]),lanes=emptyLanes.length?emptyLanes:draftRoles;
 let pool=(window.VEXTOR_HEROES||[]).filter(h=>draftTraitSets[trait].has(h.name)&&!heroAt(h.name)&&(!['magic','physical'].includes(trait)||readDraftTraits([h.name]).counts[trait]));
 // Filter to heroes tagged for relevant slots; prioritize existing comfort picks.
 let choices=pool.map(h=>({name:h.name,lane:lanes.find(l=>draftLaneSets[l]?.has(h.name)&&rosterHeroOwners(h.name).length)||lanes.find(l=>draftLaneSets[l]?.has(h.name)),comfort:rosterHeroOwners(h.name).length>0})).filter(x=>x.lane).sort((a,b)=>Number(b.comfort)-Number(a.comfort));
 return choices.slice(0,3);
}
function draftAnalysisCard(){
 const {a,e,s,w,m}=assessDraft(draftWork.ally,draftWork.enemy);
 const isOpen=document.querySelector('.draft-analysis')?.open??true;
 const reason=a.count?'Based on '+a.count+'/5 ally picks'+(e.count?' · '+e.count+'/5 enemy picks':' · add enemy picks for matchup notes')+(a.unknown.length||e.unknown.length?' · some heroes have incomplete profiles':''):'Pick heroes to see your composition analysis.';
 const rows=(items,kind)=>items.length?items.slice(0,kind==='match'?4:5).map(i=>{const candidates=kind==='good'?[]:draftFixCandidates(i.trait);return '<div class="da-item"><b>'+esc(i.title)+'</b><p>'+esc(i.detail)+'</p>'+(candidates.length?'<div class="da-suggestions"><span>'+ (a.count===5?'Possible swaps:':'Available options:')+'</span> '+candidates.map(x=>'<button type="button" class="da-hero" data-pick-hero="'+esc(x.name)+'" title="Select '+esc(x.name)+' for '+esc(x.lane)+'">'+portrait(x.name)+'<span>'+esc(x.name)+' <small>'+esc(x.lane)+'</small></span>'+(x.comfort?' <span class="da-star" title="Roster comfort hero">★</span>':'')+'</button>').join('')+'</div>':'')+'</div>'}).join(''):'<p class="sub">'+(kind==='good'?'No strong tagged synergy yet.':kind==='match'?'No specific matchup flags from these picks.':'No major flagged gaps yet; keep assessing as picks come in.')+'</p>';
 return '<details class="draft-analysis" '+(isOpen?'open':'')+'><summary><span><strong>Draft analysis</strong><small>'+esc(reason)+'</small></span><span class="da-live">LIVE</span></summary>'+(a.count?'<div class="da-metrics">'+Object.entries(draftMetricLabels).map(([k,l])=>'<div class="da-metric '+(a.counts[k]?'has':'gap')+'"><span>'+esc(l)+'</span><b>'+a.counts[k]+'/5</b><div class="da-meter">'+Array.from({length:5},(_,i)=>'<i class="'+(i<a.counts[k]?'on':'')+'"></i>').join('')+'</div></div>').join('')+'</div><div class="da-columns"><section><h3 class="da-good">Strengths</h3>'+rows(s,'good')+'</section><section><h3 class="da-risk">'+(a.count<5?'Gaps to consider':'Weaknesses')+'</h3>'+rows(w,'risk')+'</section></div>'+(e.count?'<section class="da-match"><h3>Opponent matchup</h3>'+rows(m,'match')+'</section>':'')+(a.unknown.length||e.unknown.length?'<p class="sub">Limited profile coverage: '+esc([...a.unknown,...e.unknown].join(', '))+'.</p>':''):'')+'<p class="da-disclaimer">Qualitative hero-kit estimates, not live meta statistics or a win prediction. Builds, execution and patch changes can shift the matchup. Bans do not count as picks.</p></details>';
}
