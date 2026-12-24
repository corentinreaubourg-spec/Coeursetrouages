function bondPanel(x){let r=bond(x);if(!r)return '<article><h3>Alliance de classes</h3>Les deux héros doivent prêter serment pour débloquer leur alliance.</article>';let used=x.bondDay===x.date;return `<article><div class="cap">Alliance de classes · ${r[2]}</div><h3>${r[3]}</h3><p>${r[4]}</p><p>Bonus permanent : +10 % XP de base sur les missions en duo. Quête exclusive : 180 XP de base et 90 pièces chacun, plus bonus habituels.</p>${btn(used?'Quête proposée aujourd’hui':'Proposer la quête d’alliance','bond',0,used)}<p>Alliances accomplies : ${x.bondWins||0}</p></article>`}

function roster(p){
if(!p.locked)return '<article><h3>Choisis ta classe dans les fiches ci-dessous.</h3></article>'
let k=classes.indexOf(p.classe),r=guild[k],lvl=xpLevel(p.xp),list=s.q.map((q,id)=>({q,id})).filter(({q})=>!q.end&&!q.yes.length&&(k===0?q.t===1-i&&q.k==='Quotidienne':q.t===i))
return `<article><div class="cap">${r[3][[1,5,10,20,50].filter(z=>lvl>=z).length-1]}</div><p>${talent(k)}</p><h3>${r[1]}</h3><p>${r[2]}</p>${p.used===s.date?'Pouvoir utilisé · retour demain':k===0||k===4?list.map(({q,id})=>btn((k?'Joker · ':'Relayer · ')+e(q.title),'power',id)).join(' ')||'Aucune mission libre pour ce pouvoir.':k===1?'<textarea id="letter" maxlength="240" placeholder="Ton message pour le duo"></textarea>'+btn('Sceller','power'):k===2?routes.map(([t,d],j)=>'<p>'+d+'</p>'+btn(t,'power',j)).join(''):btn(s.coupon?'Bon en réserve':'Forger le bon','power',0,s.coupon)}<p>${link('Missions','Mes missions')}</p></article>`}

let online=true;const key='coeurs-rouages-04',$=id=>document.getElementById(id),e=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
let s,i=0,tab='Village',timer,busy=false,invite='',volatile=false
const pages=['Village','Guilde','Arène','Codex','Demeure','Missions','Héros','Marché','Souvenirs','Journal','Grimoire','Courrier','Provisions'],homes=['La Cabane qui grince','Le Chalet à vapeur','Le Domaine des pistons','Le Grand Manoir']
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3700)}
function go(t){tab=t;render();scrollTo(0,0)}
const btn=(t,k,id=0,off=false,c='primary')=>`<button class="${c}" ${off?'disabled':''} onclick="run('${k}',${id})">${t}</button>`
const link=(t,l=t)=>`<button onclick="go('${t}')">${l}</button>`
const opts=(arr,v)=>arr.map(x=>`<option ${v===x?'selected':''}>${e(x)}</option>`).join('')
const dt=d=>d.split('-').reverse().join('/')
function room(h,f){
let [a,b,c]=f,A=['#976340','#378783','#982f4e'][a],B=['#473f40','#bd6337','#30706d'][b-3],gold='#f4bf66'
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 290" style="width:100%" role="img" aria-label="Salon de la demeure">
<defs><linearGradient id="wood" x2="0" y2="1"><stop stop-color="#161f2b"/><stop offset="1" stop-color="${['#875333','#60674d','#476475','#794659'][h]}"/></linearGradient></defs>
<rect width="500" height="290" rx="14" fill="url(#wood)"/>
<g stroke="#281e21" stroke-width="4" stroke-linejoin="round">
${Array.from({length:10},(_,i)=>'<path d="M'+i*55+' 0v210" opacity=".27"/>').join('')}
<path d="M0 204H500V290H0Z" fill="#946041"/><path d="M0 226H500M0 254H500M80 205L20 290M190 205L165 290M310 205L335 290M420 205L480 290" opacity=".5"/>
<path d="M0 0L250 44L500 0M22 0V205M478 0V205" stroke="#573727" stroke-width="19" fill="none"/>
${(h===0?[158]:h===1?[94,222]:h===2?[80,190,300]:[80,190,300,410]).map(x=>`<g transform="translate(${x} 0)"><path d="M-39 155V91A39 39 0 0 1 39 91V155Z" fill="#427387" stroke="${h>=2?gold:'#311f1e'}"/><circle cy="85" cx="16" r="13" fill="#ffe5ae" stroke="none"/><path d="M-38 155L-21 98L-8 131L12 109L39 155" fill="#143938" stroke="none"/><path d="M0 52V155M-39 105H39"/></g>`).join('')}
${h>0?'<path d="M0 0H500V25Q380 83 250 25Q120 83 0 25Z" fill="#8f3442" stroke="#dcaa64"/>':''}
${h===3?'<path d="M250 0V81M202 68Q250 109 298 68" stroke="#ffcb67" stroke-width="7" fill="none"/><path d="M198 55h9v18h-9zM293 55h9v18h-9zM246 76h9v18h-9z" fill="#ffefae"/>':''}
${c>6?`<ellipse cx="243" cy="248" rx="173" ry="31" fill="${c===7?'#367375':'#872e4b'}" stroke="#ffcc79"/><ellipse cx="243" cy="248" rx="150" ry="22" fill="none" stroke="#efb967" stroke-dasharray="7 5"/>`:''}
<path d="M77 195V235M252 195V235" stroke-width="13"/><rect x="65" y="146" width="200" height="58" rx="${a?22:3}" fill="${A}"/><rect x="57" y="188" width="216" height="26" rx="6" fill="${A}"/>
${a?'<path d="M62 213V179Q62 164 83 178L91 211M270 213V179Q270 164 249 178L241 211" fill="'+A+'"/><path d="M113 167h105" stroke="#ffc177" stroke-dasharray="4 16"/>':''}
${a===2?'<path d="M84 146L115 122L164 137L215 122L246 146Z" fill="#f3bd62"/>':''}
<path d="M395 149V83H435V0" fill="none" stroke="${B}" stroke-width="23"/><rect x="350" y="${125-h*3}" width="90" height="105" rx="14" fill="${B}"/><circle cx="395" cy="182" r="31" fill="#37202a" stroke="${gold}"/><path d="M380 196Q370 181 394 159Q391 177 406 172Q425 206 380 196" fill="#ff9e39" stroke="none"/>
${b>3?'<circle cx="365" cy="120" r="17" fill="#fff1bc"/><path d="M365 120l7-9"/>':''}
${b===5?'<path d="M351 148L327 112L354 123M437 148L462 112L435 123" fill="#ffbe60"/>':''}
</g></svg>`}
function cottage(p){
let h=s.home,x=s.p[0].xp+s.p[1].xp,f=s.furn||[0,3,6]
return room(h,f)+'<article><div class="cap">Patrimoine de la guilde</div><p>'+['Le loyer est offert. Les termites réclament la moitié du lit.','Enfin une pièce pour ranger les courants d’air.','La chaudière siffle à chaque mensonge. Prudence.','Le majordome mécanique a demandé son propre majordome.'][h]+'</p>'+ (h<3?'<h3>'+homes[h+1]+'</h3>XP du duo · '+x+' / '+threshold[h]+'<progress max="'+threshold[h]+'" value="'+x+'"></progress>'+btn('Agrandir · '+costs[h]+' pièces','up',0,x<threshold[h]||p.gold<costs[h]):'Demeure au rang maximal')+'<p><small>La personne active paie pour le duo. L’expérience reste acquise.</small></p></article><article><h3>Mobilier partagé</h3>'+stock.map(([t,v],id)=>{let own=!v||s.owned?.includes(id),on=f.includes(id);return '<div class="row spread" style="margin:8px 0">'+t+btn(on?'Installé':own?'Installer':(v-(s.coupon?25:0))+' pièces','decor',id,on||(!own&&p.gold<v-(s.coupon?25:0)),'')+'</div>'}).join('')+'</article>'
}

function wardrobe(p){
let k=classes.indexOf(p.classe),lv=xpLevel(p.xp)
return '<article><div class="cap">Vestiaire · '+p.classe+'</div><h3>Collection de classe</h3><small>Les objets sont offerts au niveau indiqué. Les tenues se paient une seule fois. Un objet et une tenue de classe peuvent se combiner.</small>'+sets[k].map((t,j)=>{
if(!j)return ''
let need=xpFloor(levels[j])-p.xp,wear=j%2,active=(wear?p.suit:p.charm)===j,own=!wear||p.bought?.includes(j)
return `<div style="border-top:1px solid #52625a;margin-top:12px;padding-top:12px"><small>Niv. ${levels[j]} · ${wear?'Tenue · '+prices[j]+' pièces':'Objet · +'+(j===2?5:12)+' XP par mission de '+skills[guild[k][0]]}</small><h3>${t}</h3><details><summary>Voir sur mon héros</summary>${portrait(p.classe,p.icon,p.wear,i,wear?j:p.suit,wear?p.charm:j)}</details><p>${need>0?'Encore '+need+' XP':btn(active?'Retirer':own?'Équiper':'Acheter et porter · '+prices[j]+' pièces','closet',j,!own&&p.gold<prices[j])}</p></div>`}).join('')+'</article>'}
function relic(k,j){
if(!j)return ''
let g='#ffc971',b=j===4?'#7bf6db':'#fff0c1'
return `<g transform="translate(222 212) scale(${j===4?1.12:.9})" stroke="#291a29" stroke-width="2">${j===4?'<circle r="34" fill="none" stroke="#ffce73" stroke-width="5" stroke-dasharray="2 6"/>':''}${[
'<path d="M-9-18V-28H9V-18M-21-14L0-24L21-14L16 20H-16Z" fill="'+g+'"/><path d="M-11-9H11V13H-11Z" fill="'+b+'"/><path d="M0-9V13"/>',
'<circle r="21" fill="#8441a5"/><path d="M0-18L5-4L18 0L5 4L0 18L-5 4L-18 0L-5-4Z" fill="'+b+'"/><path d="M-17 16Q0 24 17 16L10 26H-10Z" fill="'+g+'"/>',
'<circle r="24" fill="'+g+'"/><circle r="19" fill="#173745"/><path d="M-10 15L-5-5L10-15L5 5Z" fill="'+b+'"/><circle r="4" fill="#cb4d3e"/>',
'<circle r="22" fill="none" stroke="'+g+'" stroke-width="10" stroke-dasharray="8 6"/><circle r="18" fill="#a15f38"/><circle r="10" fill="'+b+'"/><circle r="4" fill="#232636"/>',
'<path d="M-22-13Q0-3 22-13Q24 22 0 23Q-24 22-22-13Z" fill="'+b+'"/><path d="M-16-3L-5 1L-14 3ZM16-3L5 1L14 3Z"/><path d="M-11 8Q0 20 11 8Z" fill="#c92957"/>'][k]}</g>`}
function appearancePanel(p){let ap=appearance(p,i);return `<article><h2>Créer mon héros</h2><p>Apparence gratuite, sans effet sur les statistiques.</p><div id="avatarPreview">${portrait(p.classe,p.icon,p.wear,i)}</div><label>Nom de héros<input id="heroAlias" maxlength="30" value="${e(p.alias||'')}"></label><label>Pronoms (facultatif)<input id="heroPronouns" maxlength="30" value="${e(p.pronouns||'')}"></label><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${Object.entries(appearanceOptions).map(([k,v],z)=>`<label>${['Morphologie','Visage','Peau','Cheveux · couleur','Coiffure','Barbe','Yeux','Lunettes','Bijoux','Cicatrice','Tenue de départ','Couleur de barbe'][z]}<select id="ap_${k}" onchange="previewAppearance()">${v.map((x,n)=>`<option value="${x}" ${ap[k]===x?'selected':''}>${x.startsWith('#')?'Teinte '+(n+1):x}</option>`).join('')}</select></label>`).join('')}</div>${btn('Enregistrer mon apparence','appearance')}</article>`}
function readAppearance(){return Object.fromEntries(Object.keys(appearanceOptions).map(k=>[k,$('ap_'+k).value]))}
function previewAppearance(){let p=s.p[i];$('avatarPreview').innerHTML=portrait(p.classe,p.icon,p.wear,i,p.suit||0,p.charm||0,readAppearance())}
function portrait(c,icon,w,j,suit=s.p[j].suit||0,charm=s.p[j].charm||0,ap=appearance(s.p[j],j)){
const rank=suit?(suit===1?2:3):(s.p[j].rank||0),k=s.p[j].locked&&rank>=2?classes.indexOf(c):-1,a=suit===5?['#243f77','#532a74','#0c584c','#8c3420','#751530'][k]:suit===3?['#5994b2','#bb7ce6','#45a291','#d58347','#de4676'][k]:rank===0?['#b39a79','#ad633d','#68846e','#79546f'][appearanceOptions.outfit.indexOf(ap.outfit)]:rank===1?'#58807d':['#467fa2','#9863c2','#368877','#c56939','#bf365b'][k],g='#f7c878',hair=ap.hair,beardColor=ap.beardColor==='Comme les cheveux'?ap.hair:ap.beardColor,skin=ap.skin,ink='#161a28',coat=rank===3||w===goods[5][0]
const P=(d,f,l=2)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+l+'"/>',C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>',mirror=x=>x+'<g transform="translate(300 0) scale(-1 1)">'+x+'</g>'
return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Avatar · ${c}" viewBox="0 0 300 310" style="display:block;width:100%;height:265px;margin:auto">
<defs><radialGradient id="aura"><stop stop-color="${a}"/><stop offset="1" stop-color="#10212a"/></radialGradient></defs>
<rect width="300" height="310" rx="18" fill="url(#aura)"/>
<g fill="none" stroke="#e6b56c" opacity=".65"><circle cx="150" cy="145" r="118"/><circle cx="150" cy="145" r="107" stroke-dasharray="3 7" stroke-width="8"/><circle cx="150" cy="145" r="99"/>${Array.from({length:12},(_,z)=>'<path transform="rotate('+z*30+' 150 145)" d="M146 27L150 12L154 27L150 37Z" fill="#dbad64"/>').join('')}</g>
<ellipse cx="150" cy="288" rx="91" ry="10" fill="#08161e"/>
<g stroke="#191925" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
${suit===5?mirror(P('M108 153L48 107L60 148L38 132L71 204L52 197L79 249L116 211Z',g)+P('M86 147L62 128L90 194Z',a)):''}
${rank===0&&!coat?'':P('M112 140L'+(coat?'58 271':'83 232')+'Q150 260 '+(coat?'242 271':'217 232')+'L188 140Z',coat?(suit?a:'#ad5338'):k===1?'#593574':'#253445')}
<g transform="translate(150 0) scale(${[1,.84,1.22,1.13,1.3][appearanceOptions.body.indexOf(ap.body)]} 1) translate(-150 0)">${mirror(P('M113 194L147 194L139 264H107Z','#37374a')+P('M103 241H143L138 277L141 287H91Q87 273 107 269Z','#633d33')+P('M103 247L141 251L140 258L103 254Z',g))}
${ap.cut==='Long'?P('M96 90Q70 148 105 182L195 181Q224 150 202 86Z',hair):''}
${mirror(P('M117 139Q85 132 81 206L105 213L126 165Z',a)+C(92,216,12,skin)+P('M79 188L109 195L105 211L76 204Z','#704332')+P('M78 187L109 194L108 200L77 193Z',g))}
${P(ap.cut==='Long'?'M116 132L184 132L180 186L205 230Q150 248 95 230L120 186Z':'M116 132L184 132L193 215L150 229L107 215Z',a)}
${P('M111 138L150 159L189 138L174 187H126Z',k===0?'#99b1bc':k===3?'#74452f':k===4?'#513374':'#24394a')}
${mirror(P('M112 140L143 166L113 155L104 148Z',g))}
${P('M109 188H191V201H109Z','#513026')+P('M138 186H162V204H138Z',g)+C(150,195,5,ink)}
${k<0?'':k===0?mirror(P('M115 132Q88 122 73 154L100 166Z','#a0bdca')+C(90,149,4,g)):k===3?P('M118 172H180V227H119Z','#995031')+P('M125 196H172V214H125Z','#67372c'):k===4?mirror(P('M150 140L94 136L108 169L122 153L135 175Z','#ffe4ab')+C(108,169,4,g)):k===1?P('M102 143L84 111L150 140L216 111L198 143L150 162Z',a):P('M117 132L183 132L194 155L162 173L111 155Z','#d58e38')}
${P('M134 156L150 151L166 156L164 175L150 184L136 175Z',g)+P('M138 159L150 155L162 159L160 173L150 180L140 173Z',ink)}
<text x="150" y="173" text-anchor="middle" fill="#ffdb88" stroke="none" font-size="17">${icon}</text>
</g><g transform="translate(150 103) scale(${ap.face==='Rond'?1.1:ap.face==='Carré'?1.13:1} ${ap.face==='Rond'?.91:1}) translate(-150 -103)">${mirror(C(100,103,10,skin))+P('M99 77Q150 33 201 77L198 109Q191 141 150 143Q109 141 102 109Z',skin)}
${ap.beard==='Fournie'?P('M102 103L122 122L150 128L178 122L198 103Q194 146 150 149Q106 146 102 103Z',beardColor):''}
${mirror(C(129,103,5,ap.eyes)+C(130,101,1.5,'white')+P('M119 93Q128 88 136 93','none',3))}
${P('M142 117Q150 123 158 117','none')+(ap.cut==='Chauve'?'':ap.cut==='Bouclé'?Array.from({length:7},(_,n)=>C(98+n*17,67-Math.sin(n*Math.PI/6)*19,17,hair)).join(''):ap.cut==='Crête'?P('M125 76L138 28L150 42L165 22L177 76Z',hair):P('M98 109Q74 63 121 46Q188 22 209 83L200 110L184 79L166 89L172 73L114 92L116 80Z',hair))}
${ap.beard==='Courte'?P('M115 119Q150 146 185 119Q175 148 150 148Q125 148 115 119Z',beardColor):ap.beard==='Moustache'?P('M128 116Q140 106 150 113Q160 106 172 116L150 118Z',beardColor):''}
${ap.glasses==='Rondes'?mirror(C(129,103,13,'none'))+P('M142 103H158','none'):ap.glasses==='Rectangulaires'?mirror(P('M113 94H144V112H113Z','none'))+P('M144 103H156','none'):''}
${ap.jewel==='Boucles'?mirror(C(100,115,5,g)):''}${ap.scar==='Joue'?P('M176 115L184 127','none'):''}
${k<0?'':[P('M95 88Q88 33 150 33Q212 33 205 88L150 70Z','#648098')+P('M140 32L150 17L160 32L150 80Z',g),P('M73 80L114 61L166 10L192 27L174 30L199 61L227 80Z',a)+C(154,57,9,g),P('M71 79L104 60L113 33L145 40L181 32L197 62L228 78Q154 67 71 79Z','#805137')+P('M105 56H195L199 66H101Z',g)+P('M190 60Q193 21 222 15Q218 45 190 60Z',a),P('M95 73Q102 27 151 35Q199 32 205 73Z',a)+mirror(C(131,61,17,g)+C(131,61,11,'#46808b')+P('M125 62L132 55','none',2)),mirror(P('M150 72Q111 1 74 66Q109 41 107 82Z',a)+C(74,66,7,g))+P('M122 69Q141 3 182 29Q155 31 164 72Z','#663f90')+C(182,29,7,g)+P('M104 71Q150 60 196 71V81Q150 72 104 81Z',g)][k]}
</g>${rank===3?mirror(P('M108 139L85 142L76 162L105 157Z',g)+C(96,151,5,a)):''}
${w===goods[6][0]?P('M111 65L101 26L131 44L150 13L169 44L199 26L189 65Z',g)+C(150,47,8,a):''}
${w===goods[4][0]?C(92,199,15,g)+C(92,199,10,'#fff2cd')+P('M92 192V199L98 201','none'):''}
${suit===5?mirror(P('M103 202L121 208L111 248L95 237Z',g)+C(109,222,5,a))+P('M140 193L150 181L160 193L150 205Z','#a0f4e4'):''}
${relic(classes.indexOf(c),charm)}
</g></svg>`}

function fitting(){let c=s.p[i].classe;$('look').innerHTML=portrait(c,$('icon').value,$('wear').value,i);$('roleName').textContent=s.p[i].locked?c:'Sans classe'}

const bondLore=['Deux protecteurs, un foyer solide.','La force protège la magie.','Le courage rencontre la curiosité.','Protection et savoir-faire.','La discipline rencontre la dérision.','Deux âmes qui cultivent les souvenirs.','La tendresse ouvre de nouveaux horizons.','La créativité donne forme à la magie.','La poésie rencontre l’absurde.','Deux explorateurs en quête de découvertes.','L’invention au service de l’aventure.','Chaque sortie devient une comédie.','Deux bâtisseurs façonnent leur royaume.','Des inventions et beaucoup de fantaisie.','Deux maîtres de la bonne humeur.'];
function classPanel(p){return `<article><h2>Les cinq classes</h2><p>${p.locked?'Ta classe est confirmée.':'Choisis ton propre rôle. Ton partenaire choisira le sien.'}</p>${classes.map((c,k)=>`<details ${p.locked&&p.classe===c?'open':''}><summary>${c}${p.locked&&p.classe===c?' · Ta classe':''}</summary><div><h3>${guild[k][1]}</h3><p>${guild[k][2]}</p><p><b>Bonus passif :</b> ${talent(k)}</p><p><b>Tenues et objets :</b> ${sets[k].slice(1).join(' · ')}</p><p><b>Titres :</b> ${guild[k][3].join(' · ')}</p>${p.locked?'':btn('Choisir '+c,'chooseClass',k)}</div></details>`).join('')}</article>`}
function grimoire(){return `<h2>Grimoire des alliances</h2><article><label>Nom de votre guilde<input id="guildName" maxlength="40" value="${e(s.guildName||'')}"></label>${btn('Enregistrer le nom','guildname')}</article>${bondPanel(s)}<p>Chaque héros choisit sa classe dans Héros. Votre alliance se forme automatiquement lorsque les deux classes sont confirmées.</p>${link('Héros','Choisir ma classe')}<p>Les quinze alliances offrent le même bonus de +10 % XP coopératif.</p>`+bonds.map((r,j)=>`<details><summary>${r[2]} · ${classes[r[0]]} + ${classes[r[1]]}</summary><div><p>${bondLore[j]}</p><h3>${r[3]}</h3><p>${r[4]}</p><p>180 XP et 90 pièces de base chacun.</p></div></details>`).join('')}
function villageMenu(){return `<article><h2>Cuivrelune</h2><p>Choisis directement ta destination.</p><div class="destination-grid">${[['Guilde','⚜','Notre guilde'],['Héros','♜','Mon héros'],['Missions','✦','Contrats'],['Demeure','⌂','Demeure'],['Marché','⚒','Marché'],['Arène','⚔','Campagne'],['Courrier','✉','Courrier'],['Codex','▤','Codex'],['Grimoire','☾','Alliances'],['Souvenirs','❧','Souvenirs'],['Journal','▣','Journal']].map(([t,ic,l])=>`<button onclick="go('${t}')"><span>${ic}</span>${l}</button>`).join('')}</div></article>`}

function guildPage() {
    const {xp, level, title, wins} = guildProgress(s);
    const progress = level === 100 ? 5 : wins % 5;
    const invitation = !online ? 'Démo locale sur cet appareil.'
        : s.paired ? 'Vous êtes tous les deux dans la même guilde.'
        : '<p>Ton partenaire crée son compte depuis le lien du jeu, puis choisit « Rejoindre la guilde » et saisit ce code.</p>' +
            (invite ? '<code class="invite-code">' + e(invite) + '</code><p>Ce code privé est valable 24 h et sert une seule fois.</p><button class="primary" onclick="copyCode()">Copier le code</button> ' : '') +
            '<button onclick="newCode()">' + (invite ? 'Renouveler le code' : 'Générer un code privé') + '</button>';
    return `<article><h2>${e(s.guildName || 'La guilde des deux')}</h2>
       <p>${e(title)} · Niveau ${level}</p><p>${wins} missions communes terminées · ${xp} XP collective</p>
       <progress max="5" value="${progress}" aria-label="Progression du niveau de guilde"></progress>
       <small>${level === 100 ? 'Niveau maximal' : (5 - progress) + ' mission(s) avant le prochain niveau'}</small>
       <details><summary>Titres de guilde</summary>${guildRanks.map(([n,t]) => `<p>${level >= n ? '🏆' : '🔒'} Niveau ${n} · ${t}</p>`).join('')}</details>
       <label>Nom de guilde<input id="guildName" maxlength="40" value="${e(s.guildName || '')}"></label>${btn('Enregistrer', 'guildname')}</article>
       <div class="destination-grid">${s.p.map((p,j) => `<article><h3>${e(online && j === 1 && !s.paired ? 'Place libre' : p.alias || p.name)}</h3>
         ${online && j === 1 && !s.paired ? '<p>En attente de ton partenaire.</p>' : portrait(p.classe,p.icon,p.wear,j) + `<p>${p.locked ? e(p.classe) : 'Sans classe'} · Niv. ${xpLevel(p.xp)}</p>`}</article>`).join('')}</div>
       ${shared() ? bondPanel(s) : ''}<article><h3>Invitation</h3>${invitation}</article>
       <button onclick="missionView='guilde';missionPage=0;go('Missions')">Missions communes</button> ${link('Grimoire','Alliances')}
       ${online ? '<details><summary>Gérer notre guilde</summary><p>En quittant cette guilde, tu conserves ton héros. La progression commune repart de zéro.</p><button class="danger" onclick="leaveGuild()">Quitter la guilde</button></details>' : ''}`;
}

function orderCard(order, id, name) {
    const item = goods[order.j];
    if (!item) return '';
    const mine = order.by === i;
    const pending = !order.end;
    const accepted = order.end === 'Acceptée';
    const delivered = order.end === 'Présentée';
    const actions = [
        !mine && pending ? btn('Accepter', 'ok', id) + btn('Refuser', 'refund', id) : '',
        !mine && accepted ? btn('Déclarer réalisée', 'delivered', id) : '',
        mine && delivered ? btn('Confirmer la réalisation', 'confirmOrder', id) : '',
        isOpenOrder(order) && (mine || !pending) ? btn('Annuler et rembourser', 'cancelOrder', id, false, '') : '',
    ].join(' ');
    return `<article>${name(order.by)} → ${name(1-order.by)} · ${e(item[0])}
       <p>${e(order.end || 'En attente d’accord')}</p><div class="row">${actions}</div></article>`;
}

function deadlineLine(q) {
    if (q.t !== 2 && q.done.length) return '<p>Remise enregistrée. Validation du partenaire en attente.</p>';
    if (q.deadline) {
        const date = new Date(q.deadline).toLocaleString('fr-FR', {timeZone: 'Europe/Paris', dateStyle: 'short', timeStyle: 'short'});
        return `<p>Échéance le ${date} (Paris) · <time data-deadline="${q.deadline}"></time></p>`;
    }
    if (q.k === 'Quotidienne') return '<p>À terminer avant minuit, heure de Paris.</p>';
    if (q.due) return `<p>À terminer avant la fin du ${e(dt(q.due))}.</p>`;
    return '';
}

function updateTimers() {
    for (const time of document.querySelectorAll('time[data-deadline]')) {
        const left = Math.max(0, Math.ceil((Number(time.dataset.deadline) - Date.now()) / 1000));
        const values = [[Math.floor(left / 86400), 'j'], [Math.floor(left / 3600) % 24, 'h'], [Math.floor(left / 60) % 60, 'min']];
        time.textContent = left ? values.filter(([n]) => n).slice(0, 2).map(([n, unit]) => n + ' ' + unit).join(' ') || left + ' s' : 'délai écoulé';
    }
}

function render(){
let p=s.p[i],b=s.p[1-i],n=e(p.alias||p.name),m=e(b.alias||b.name),lvl=xpLevel(p.xp),h='',name=u=>u===2?'Duo':e(s.p[u].alias||s.p[u].name)
let list=s.q.map((q,id)=>({q,id})).filter(({q})=>!q.end&&[i,2].includes(q.t)||!q.end&&q.from===i||!q.end&&q.t===1-i&&q.done.includes(1-i)).reverse()
let pending=list.filter(({q})=>!q.yes.includes(i)&&q.t!==1-i).length
if(tab==='Village')h=villageMenu();if(tab==='Arène')h=arenaPanel();if(tab==='Codex')h=codexPanel();if(tab==='Demeure')h=`<div class="row spread"><h2>${homes[s.home]}</h2><small>Palier ${s.home+1}/4</small></div>${cottage(p)}<div class="row">${link("Jardin")} ${link("Atelier")} ${link("Héros","Vestiaire")}</div><div class="destination-grid">${link("Salon")} ${link("Courrier")} ${link("Souvenirs")}</div><article><h3>Les mystères de Cuivrelune</h3><p>La campagne est indépendante des contrats.</p>${link("Arène","Partir à l’aventure")}</article>`
if(tab==='Salon')h='<h2>Salon</h2>'+cottage(p)+link('Courrier')+link('Demeure');
if(tab==='Grimoire')h=grimoire();if(tab==='Guilde')h=guildPage();
if(tab==='Courrier')h=`<h2>Courrier de la guilde</h2><article><label>Un mot pour ${m}<textarea id="postText" maxlength="240"></textarea></label><div class="row">${btn('Envoyer un mot','post')}${btn('Remercier · +30 XP et 15 pièces','thanks',0,p.thanks===s.date)}</div></article>`+(s.post||[]).filter(x=>x.by!==i).map(x=>`<article><small>${m} · ${dt(x.d)} · ${x.thanks?'Remerciement':'Petit mot'}</small><p>${e(x.v)}</p></article>`).join('');
if(tab==='Atelier')h='<h2>Atelier</h2>'+cottage(p)+link('Demeure')
if(tab==='Jardin')h=`<h2>Le jardin suspendu</h2><article><h3>❧ Les roses de cuivre</h3>Un arrosage par jour à deux. Toutes les trois journées arrosées, chacun récolte 20 pièces.<progress max="3" value="${s.flowers%3}"></progress><p>${s.flowers} arrosage(s) au total</p>${btn(s.water===s.date?'Déjà arrosé':'Arroser','water',0,s.water===s.date)}</article>`
if(tab==='Missions'){
 h=`<h2>Le bureau des contrats</h2><p class="sub">Choisis un registre, puis ouvre un contrat pour voir ses détails.</p>${missionTabs()}`;
 if(missionView==='catalogue')h+=catalogPanel();if(missionView==='guilde'&&shared())h+=`<details><summary>Ouvrir le registre des 100 missions exclusives</summary>${guildRegister()}</details>`;
 if(missionView==='partenaire'&&shared())h+=`<details><summary>＋ Envoyer un contrat à ton partenaire</summary><div><label>Mission<input maxlength="100" id="task" list="ideas" placeholder="Offrir des fleurs…"></label><datalist id="ideas"><option>Offrir des fleurs</option><option>Passer l’aspirateur</option><option>Préparer le repas</option></datalist><div class="row"><select id="target" aria-label="Destinataire"><option value="${1-i}">${m}</option></select><select id="xp" aria-label="XP">${[50,100,200,500].map(v=>'<option value="'+v+'">'+v+' XP</option>').join('')}</select></div><label>Échéance facultative<input type="date" id="due" min="${s.date}"></label>${btn('Envoyer','send')}</div></details>`;
 if(missionView==='talents')h+=habitPanel(p)+(shared()?bondPanel(s):'');
 if(!shared()&&['guilde','partenaire','cours','jour'].includes(missionView))h+='<article><p>Associe le compte de ton partenaire pour activer les contrats.</p>'+link('Guilde')+'</article>';
 let shown=missionView==='jour'?list.filter(({q})=>q.from<0&&q.t!==2&&!q.yes.length):missionView==='partenaire'?list.filter(({q})=>q.from>=0):missionView==='guilde'?list.filter(({q})=>q.t===2):missionView==='cours'?list.filter(({q})=>q.yes.length||q.done.length):missionView==='historique'?s.q.map((q,id)=>({q,id})).filter(({q})=>q.end&&([i,2].includes(q.t)||q.from===i)).reverse():[];
 if(missionView==='historique')h+=historyCards(shown);
 if(['jour','partenaire','guilde','cours'].includes(missionView)){
 let total=shown.length;missionPage=Math.min(missionPage,Math.max(0,Math.ceil(total/8)-1));

 h+=shown.slice(missionPage*8,missionPage*8+8).map(({q,id})=>{
 let mine=q.t!==1-i,yes=q.yes.includes(i),ready=q.yes.length===(q.t===2?2:1),done=q.done.includes(i),[xpLost,goldLost]=expiryPenalty(q)
 let state=!mine?(yes?'Acceptée':q.yes.length?'Acceptée':'Envoyée'):done?'Ta part est faite':yes?(ready?'En cours':'Accord de '+m+' attendu'):'À accepter'
 return `<details class="contract-card" data-quest="${id}" style="--rarity:${rc[rarities.indexOf(q.rarity)]||'#999'}"><summary><span class="contract-name"><small>${e(q.k)} · ${e(q.rarity||'Commune')}</small><b>${e(q.title)}</b><small>${state}</small></span><span class="coin">+${q.xp} XP</span></summary><div class="contract-body">${q.desc?'<p>'+e(q.desc)+'</p>':''}${q.guildXP?`<p>+${q.guildXP} XP de guilde · ${q.duration/86400000} jours après double acceptation</p>`:''}${deadlineLine(q)}${q.from>=0?'De '+name(q.from):''}<p class="coin">${(q.t===2?[0,1]:[q.t]).map(u=>name(u)+' · +'+reward(s,u,q)[0]+' XP · '+reward(s,u,q)[1]+' pièces').join('<br>')}</p><small>${skills[q.skill]} · bonus inclus</small>${q.due&&q.yes.length?`<details><summary>Prolonger</summary><div>${q.extension?'Proposition : '+dt(q.extension.due)+(q.extension.by!==i?btn('Accepter','acceptExtend',id):' · En attente'): `<input type="date" id="ext${id}" min="${s.date}">${btn('Proposer','extend',id)}`}</div></details>`:''}${!shared()?'':!mine&&q.done.includes(1-i)?btn('Valider la mission','approve',id)+btn('À terminer','redo',id):mine&&!done?`<p class="sub">Si le délai expire avant ta remise : −${xpLost} XP${goldLost?' et −'+goldLost+' pièces':''} au maximum.</p><div class="row">${!yes?btn('Accepter','yes',id,!canAcceptDuo(s,q))+btn('Refuser','no',id,false,''): (ready?btn('Accomplie','done',id):'')+btn('Abandonner','quit',id,false,'')}</div>`:done?'En attente de '+m:''}</div></details>`
 }).join('')||'<article>Aucun contrat dans ce registre.</article>'; h+=pager(total,missionPage,'missionPage');
 }
}
if(tab==='Héros')h=`<article style="text-align:center"><div class="cap">Galerie des héros · Niv. ${lvl}</div><h2 style="margin:4px">${n} · <span id="roleName">${p.locked?p.classe:'Sans classe'}</span></h2><div id="look">${portrait(p.classe,p.icon,p.wear,i)}</div><h3>${p.suit?sets[classes.indexOf(p.classe)][p.suit]:clothes[p.rank||0]}</h3>${p.charm?'<p>'+sets[classes.indexOf(p.classe)][p.charm]+'</p>':''}${p.suit?'Retire la tenue de classe pour retrouver ta tenue ordinaire.':(p.rank||0)<3?'<p>'+clothes[(p.rank||0)+1]+' · '+xpFloor((p.rank||0)+2)+' XP requis</p>'+btn('Améliorer · '+fees[p.rank||0]+' pièces','dress',(p.rank||0)+1,(!p.locked&&p.rank===1)||p.gold<fees[p.rank||0]||p.xp<xpFloor((p.rank||0)+2)):'Tenue au rang maximal'}</article>${roster(p)}${p.locked?wardrobe(p):""}<article><h3>Talents</h3>${p.locked?p.classe:'Novice'} · ${p.xp} XP<p>${e(p.wear)||'Aucun équipement porté'}</p>${skills.map((t,j)=>t+' · rang '+p.tal[j]+'<progress max="10" value="'+p.tal[j]%10+'"></progress>').join('')}</article><details><summary>Emblème et équipement</summary><div><label>Prénom<input id="name" maxlength="22" value="${n}"></label>${[['icon','Emblème',icons],['wear','Équipement',['',...p.gear]]].map(([k,l,v])=>'<label>'+l+'<select onchange="fitting()" id="'+k+'">'+opts(v,p[k])+'</select></label>').join('')}${btn('Enregistrer','profile')}</div></details>${link('Trophées')}`
if(tab==='Héros')h=appearancePanel(p)+classPanel(p)+h;
 if(tab==='Marché')h='<h2>Marché des merveilles</h2><p>20 offres renouvelées chaque jour · 100 récompenses au catalogue.</p><p>Les faveurs sont facultatives. Chacun peut retirer son accord à tout moment. Une demande refusée ou annulée est remboursée.</p>'+s.orders.map((o,id)=>orderCard(o,id,name)).reverse().join('')+shopIds(s.date).map(id=>{let [t,c,r]=goods[id];let own=p.gear.includes(t),wait=s.orders.some(o=>o.by===i&&o.j===id&&isOpenOrder(o));return `<article><small>${r||'Avec accord de '+m}</small><h3>${t}</h3><div class="row spread"><span class="coin">◉ ${c} pièces</span>${btn(own?'Acquis':wait?'En attente':r?'Acheter':'Demander','buy',id,own||wait||p.gold<c||(!r&&!shared()))}</div></article>`}).join('')
if(tab==='Marché')h='<article><div class="cap">Consommable du duo</div><h3>Cafetière du nécromancien</h3><p>+25 % d’XP de base chacun à la prochaine mission en duo terminée. Une dose pour deux. Même les morts réclament un deuxième café.</p>'+btn(s.brew?'Café prêt':'Acheter · 15 pièces','brew',0,s.brew||p.gold<15||!shared())+'</article>'+h
if(tab==='Souvenirs')h='<h2>Bibliothèque des souvenirs</h2><article><label>Un moment à conserver<textarea id="note" maxlength="500" rows="3"></textarea></label>'+btn('Inscrire','note')+'</article>'+s.notes.map(a=>'<article><small>'+name(a.i)+' · '+dt(a.d)+'</small><p style="white-space:pre-wrap">'+e(a.v)+'</p></article>').join('')
if(tab==='Trophées'){let won=s.q.filter(q=>q.end==='Terminée'&&q.done.includes(i));h='<h2>Cabinet des trophées</h2>'+[['Premier pas',won.length],['Maître des missions',won.length>=10],['Duo de légende',won.filter(q=>q.t===2).length>=5],['Fortune de cuivre',p.rich],['Bâtisseurs du destin',s.home>=2],['Tombeurs de tyrans',s.hits>=5]].map(([t,v])=>'<article>'+(v?'🏆 ':'🔒 ')+t+'</article>').join('')}
if(tab==='Journal')h='<h2>Chronique de la guilde</h2><div class="row">'+link('Trophées')+'<button onclick="backup()">Exporter en JSON</button></div><p class="sub">L’export contient les données des deux héros et vos souvenirs. À conserver en privé.</p>'+s.log.map(a=>'<article><small>'+dt(a.d)+'</small><br>'+e(a.v)+'</article>').join('')+(s.log.length?'':'<p>Votre aventure commence ici.</p>')
if(p.mail&&tab==='Courrier')h='<article>Un courrier scellé vous attend. '+btn('Ouvrir','open')+'</article>'+h
if(p.letter&&tab==='Courrier')h='<article>Dernier billet · '+e(p.letter)+'</article>'+h
if(p.laugh&&p.laughDay!==s.date)h='<article>'+e(p.laugh)+' · '+btn('Ça m’a fait rire !','laugh')+'</article>'+h
if(s.brew&&tab==='Missions')h='<article>Café prêt · +25 % XP au prochain duo terminé.</article>'+h
if(s.coupon&&['Demeure','Atelier'].includes(tab))h='<article>Bon de cuivre · 25 pièces déjà déduites des prix affichés.</article>'+h
$('guildTitle').textContent=s.guildName||'La guilde des deux';if(tab==='Provisions')h=groceryPanel();if(tab==='Héros')h+=vocationPanel(p)+ (p.locked?masteryPanel(p):'');
$('app').innerHTML=`<article id="stats"><div class="row spread">${online?'<b>'+e(p.icon)+' '+n+'</b>':`<select aria-label="Héros actif" id="hero" onchange="i=+this.value;render()">${s.p.map((x,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+x.icon+' '+e(x.name)+'</option>').join('')}</select>`}<span class="coin">◉ ${p.gold} pièces</span></div><progress max="${lvl===100?1:xpFloor(lvl+1)-xpFloor(lvl)}" value="${lvl===100?1:p.xp-xpFloor(lvl)}"></progress><div class="row spread"><small>${p.locked?p.classe:'Sans classe'} · Niv. ${lvl}</small><small>${lvl===100?"MAX":(p.xp-xpFloor(lvl))+" / "+(xpFloor(lvl+1)-xpFloor(lvl))+" XP"}</small></div></article><nav>${pages.map(t=>`<button class="${tab===t?'active':''}" onclick="go('${t}')">${t}${t==='Missions'&&pending?' · '+pending:''}</button>`).join('')}</nav>${h}<footer><small>${online?(s.paired?'Duo privé · ':'Guilde en attente · ')+n:volatile?'Mémoire temporaire · export conseillé':'Démo sur cet appareil · change de héros en haut'}</small>
 <p>${online?'<button onclick="openAccount()">Mon compte</button> <button onclick="logout()">Déconnexion</button>':'<button onclick="online=true;s=null;i=0;sync(true)">Mode en ligne</button>'}</p></footer>`
updateTimers();
}
const cloudKey = 'cr-cloud-v15';
const sessionKey = 'cr-session-v15';
let cfg = null, session = null, cloudRev = null, gameId = null, refreshing = null, syncing = false;
let installPrompt = null;
const shared = () => !online || s?.paired === true;
const inviteKey = () => 'cr-v16-invite-' + session.user.id;

function stored(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
}

function store(key, value) {
    try {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(value));
    } catch { volatile = true; }
}

async function request(path, body, method = 'POST', auth = true) {
    if (!cfg) throw Error('Configure le projet Supabase.');
    const headers = {apikey: cfg.key, 'Content-Type': 'application/json'};
    if (auth && session?.access_token) headers.Authorization = 'Bearer ' + session.access_token;
    const response = await fetch(cfg.url + path, {
        method, headers, cache: 'no-store', referrerPolicy: 'no-referrer',
        ...(body === undefined ? {} : {body: JSON.stringify(body)}),
    });
    let data;
    try { data = await response.json(); } catch { data = null; }
    if (!response.ok) {
        const error = Error(data?.message || data?.msg || data?.error_description || 'Serveur indisponible (' + response.status + ').');
        error.status = response.status;
        throw error;
    }
    return data;
}

async function ensureSession() {
    if (!session) throw Error('Connexion requise.');
    if (Number(session.expires_at) > Date.now() / 1000 + 60) return;
    if (!refreshing) {
        const previous = session;
        refreshing = request('/auth/v1/token?grant_type=refresh_token', {refresh_token: previous.refresh_token}, 'POST', false)
            .then(next => {
                if (session !== previous) throw Error('Session fermée.');
                session = next;
                store(sessionKey, next);
            })
            .catch(error => {
                if ([400, 401, 403].includes(error.status)) error.status = 401;
                throw error;
            })
            .finally(() => { refreshing = null; });
    }
    await refreshing;
}

async function rpc(name, args = {}) {
    await ensureSession();
    return request('/rest/v1/rpc/' + name, args);
}

async function server(input) {
    await ensureSession();
    return request('/functions/v1/cr-v16', input);
}

function showGame(result) {
    if (result.needsActivation) {
        s = null;
        $('app').innerHTML = `<article><h2>Ouvrir cette guilde dans la V16</h2>
            <p>Ton héros et ta progression seront repris. Après l’activation, cette guilde se joue depuis la V16.</p>
            <button class="primary" onclick="activateGuild()">Activer la V16</button>
            <button onclick="logout()">Déconnexion</button></article>`;
        return;
    }
    if (!result.game) {
        lobby();
        return;
    }
    gameId = result.game;
    cloudRev = result.revision;
    s = result.s;
    i = result.i;
    invite = '';
    if (!s.paired && i === 0) {
        const saved = stored(inviteKey());
        if (saved?.game === gameId && saved.expires > Date.now()) invite = saved.code;
    }
    render();
}

function showFailure(error) {
    if (error.status === 401) {
        session = null;
        store(sessionKey, null);
        login('Session expirée. Reconnecte-toi.');
        return;
    }
    if (!s) {
        $('app').innerHTML = `<article><h2>Connexion au jeu interrompue</h2><p>${e(error.message)}</p>
           <button class="primary" onclick="sync(true)">Réessayer</button>
           <button onclick="logout()">Déconnexion</button>
           <button onclick="offlineMode()">Essayer la démo locale</button></article>`;
    }
    toast(error.message);
}

async function activateGuild() {
    if (busy) return;
    busy = true;
    try { showGame(await server({op: 'read', activate: true})); }
    catch (error) { showFailure(error); }
    finally { busy = false; }
}

function local() {
    return initialV16(stored(key), true);
}

function write(next) {
    store(key, next);
    s = next;
}

async function run(type, id) {
    if (busy || !s) return;
    const a = {type, id, rev: s.rev};
    const value = field => $(field).value;
    if (type === 'gadd') Object.assign(a, {name: value('gname'), qty: value('gqty'), cat: value('gcat')});
    if (type === 'send') Object.assign(a, {title: value('task'), xp: +value('xp'), t: +value('target'), due: value('due')});
    if (type === 'power' && $('letter')) a.letter = value('letter');
    if (type === 'appearance') Object.assign(a, {appearance: readAppearance(), alias: value('heroAlias'), pronouns: value('heroPronouns')});
    if (type === 'profile') Object.assign(a, {name: value('name'), icon: value('icon'), classe: s.p[i].classe, wear: value('wear')});
    if (type === 'note') a.v = value('note');
    if (type === 'guildname') a.v = value('guildName');
    if (['post', 'thanks'].includes(type)) a.v = value('postText');
    if (type === 'extend') a.due = value('ext' + id);

    busy = true;
    try {
        if (online) {
            showGame(await server({op: 'action', game: gameId, revision: cloudRev, action: a}));
        } else {
            const change = () => write(play(volatile ? s : local(), i, a));
            if (navigator.locks) await navigator.locks.request(key, change);
            else change();
            render();
        }
        toast(s?.log[0]?.v || 'Action enregistrée.');
    } catch (error) {
        if (error.status === 401) showFailure(error);
        else {
            toast(error.message);
            if (error.status === 409) await sync(true);
        }
    } finally { busy = false; }
}

function backup() {
    const anchor = document.createElement('a');
    anchor.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], {type: 'application/json'}));
    anchor.download = 'guilde-' + day() + '.json';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 3000);
}

function login(message = '') {
    s = null;
    invite = '';
    $('guildTitle').textContent = 'Cuivrelune';
    $('app').innerHTML = `<article><h2>Entrer dans le jeu</h2><p>Chacun utilise son propre compte. Tu rejoindras ton partenaire avec son code de guilde.</p>
        ${message ? '<p role="status">' + e(message) + '</p>' : ''}
        <form id="loginForm"><label>Adresse e-mail<input id="user" type="email" required autocomplete="email"></label>
        <label>Mot de passe<input id="pass" type="password" required autocomplete="current-password"></label>
        <div class="row"><button class="primary" type="submit">Se connecter</button><button type="button" onclick="auth('register')">Créer mon compte</button></div></form>
        <p><button onclick="offlineMode()">Essayer la démo locale</button></p></article>`;
    $('loginForm').onsubmit = event => { event.preventDefault(); auth('login'); };
}

function publicConfig(raw) {
    const url = new URL(raw.url);
    if (url.protocol !== 'https:' || !url.hostname.endsWith('.supabase.co') || url.pathname !== '/' ||
        url.search || url.hash || url.username || url.password || url.port) throw Error('URL de projet Supabase invalide.');
    const key = String(raw.key || '').trim();
    if (!key.startsWith('sb_publishable_')) {
        let role;
        try { role = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role; } catch {}
        if (role !== 'anon') throw Error('Entre la clé publique du projet.');
    }
    return {url: url.origin, key};
}

function configure() {
    s = null;
    $('app').innerHTML = `<article><h2>Préparer le serveur du jeu</h2>
        <p>Cette configuration se fait une fois avant le partage du jeu. Demande à la personne qui héberge le jeu de fournir sa clé publique.</p>
        <label>URL Supabase<input id="url" type="url" value="${e(globalThis.CR_CONFIG?.url || '')}"></label>
        <label>Clé publique<input id="pubkey" autocomplete="off"></label>
        <div class="row"><button class="primary" onclick="saveConfig()">Enregistrer</button><button onclick="offlineMode()">Essayer la démo locale</button></div></article>`;
}

function saveConfig() {
    try {
        cfg = publicConfig({url: $('url').value.trim(), key: $('pubkey').value});
        store(cloudKey, cfg);
        session = null;
        store(sessionKey, null);
        login();
    } catch (error) { toast(error.message); }
}

function offlineMode() {
    online = false;
    gameId = null;
    cloudRev = null;
    i = 0;
    write(local());
    go('Village');
}

async function auth(path) {
    if (busy || !$('loginForm').reportValidity()) return;
    busy = true;
    try {
        const email = $('user').value.trim();
        const password = $('pass').value;
        const registering = path === 'register';
        if (registering && password.length < 12) throw Error('Choisis au moins 12 caractères.');
        const callback = new URL('./', location.href);
        const endpoint = registering ? '/auth/v1/signup?redirect_to=' + encodeURIComponent(callback.href) : '/auth/v1/token?grant_type=password';
        const result = await request(endpoint, {email, password}, 'POST', false);
        if (!result?.access_token) {
            login('Ouvre le lien reçu par e-mail, puis reviens ici pour te connecter.');
            return;
        }
        session = result;
        store(sessionKey, result);
        tab = 'Village';
        showGame(await server({op: 'read'}));
    } catch (error) {
        if (session) showFailure(error);
        else toast(error.message);
    } finally { busy = false; }
}

function lobby() {
    s = null;
    gameId = null;
    cloudRev = null;
    invite = '';
    $('guildTitle').textContent = 'Cuivrelune';
    $('app').innerHTML = `<article><h2>Créer ou rejoindre une guilde</h2>
        <p>Si ton partenaire a déjà créé une guilde, saisis son code ici.</p>
        <label>Code d’invitation<input id="joinCode" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60"></label>
        <button class="primary" onclick="joinCloud()">Rejoindre la guilde</button><hr>
        <button onclick="createCloud()">Créer ma guilde</button></article>
        <article><button onclick="openAccount()">Mon compte</button> <button onclick="logout()">Déconnexion</button></article>`;
}

function saveInvite(code) {
    if (!s?.paired && i === 0) {
        invite = code;
        store(inviteKey(), {code, game: gameId, expires: Date.now() + DAY_MS});
        render();
    }
}

async function createCloud() {
    if (busy) return;
    busy = true;
    try {
        const code = await rpc('create_game');
        tab = 'Guilde';
        showGame(await server({op: 'read', activate: true}));
        saveInvite(code);
    } catch (error) { showFailure(error); }
    finally { busy = false; }
}

async function joinCloud() {
    if (busy) return;
    busy = true;
    try {
        const code = $('joinCode').value.trim();
        if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(code)) throw Error('Vérifie le code d’invitation.');
        await rpc('join_game', {p_code: code});
        tab = 'Guilde';
        showGame(await server({op: 'read'}));
    } catch (error) {
        if (error.status === 401) showFailure(error);
        else toast(error.message);
    } finally { busy = false; }
}

async function newCode() {
    if (busy) return;
    busy = true;
    try { saveInvite(await rpc('renew_invite')); }
    catch (error) { showFailure(error); }
    finally { busy = false; }
}

async function copyCode() {
    try {
        await navigator.clipboard.writeText(invite);
        toast('Code copié.');
    } catch { toast('Sélectionne le code affiché pour le copier.'); }
}

async function leaveGuild() {
    if (busy || !s || !online) return;
    const prompt = s.paired
        ? 'Quitter la guilde ? Chacun garde son héros. Les missions, les courses et la progression communes repartent de zéro.'
        : 'Quitter cette guilde ? Ton héros sera conservé. La liste de courses et le journal de cette guilde seront effacés.';
    if (!confirm(prompt)) return;
    busy = true;
    try {
        showGame(await server({op: 'leave', game: gameId, revision: cloudRev}));
        toast('Guilde quittée. Ton héros sera repris dans ta prochaine guilde.');
    } catch (error) { showFailure(error); }
    finally { busy = false; }
}

function openAccount() {
    if (busy) return;
    $('app').innerHTML = `<article><h2>Mon compte</h2><p>${e(session?.user?.email || '')}</p>
        <form id="passwordForm"><label>Nouveau mot de passe<input id="newPassword" type="password" minlength="12" required autocomplete="new-password"></label>
        <button class="primary" type="submit">Changer mon mot de passe</button></form>
        <button onclick="sync(true)">Revenir au jeu</button></article>`;
    $('passwordForm').onsubmit = async event => {
        event.preventDefault();
        if (busy) return;
        busy = true;
        try {
            await ensureSession();
            await request('/auth/v1/user', {password: $('newPassword').value}, 'PUT');
            $('newPassword').value = '';
            toast('Mot de passe modifié.');
        } catch (error) { toast(error.message); }
        finally { busy = false; }
    };
}

async function logout() {
    if (busy) return;
    busy = true;
    try { if (session) await request('/auth/v1/logout', {}); } catch {}
    session = null;
    gameId = null;
    cloudRev = null;
    store(sessionKey, null);
    login();
    busy = false;
}

function detailKey(element) {
    return element.dataset.quest ? 'contrat-' + element.dataset.quest
        : element.querySelector('summary')?.textContent;
}

async function sync(force = false) {
    if (syncing || (!force && (busy || !s || document.hidden ||
        document.querySelector('#passwordForm') ||
        document.activeElement?.matches('textarea,input,select')))) return;
    syncing = true;
    try {
        if (!online) {
            if (!volatile) write(local());
            render();
            return;
        }
        if (!cfg) { configure(); return; }
        if (!session) { login(); return; }
        const user = session.user?.id;
        const result = await server({op: 'read'});
        if (!online || session?.user?.id !== user || (!force && busy)) return;
        if (result.game === gameId && result.revision < cloudRev) return;
        if (force || !s || result.revision !== cloudRev || result.game !== gameId) {
            const openDetails = new Set([...$('app').querySelectorAll('details[open]')].map(detailKey));
            showGame(result);
            for (const element of $('app').querySelectorAll('details')) {
                if (openDetails.has(detailKey(element))) element.open = true;
            }
        }
    } catch (error) {
        if (!document.querySelector('#passwordForm')) showFailure(error);
    } finally { syncing = false; }
}

function habitPanel(p){let done=p.habits?.date===s.date?p.habits.groups:[];return `<article><h3>Le savoir et l’équilibre intérieur</h3><p>Une récompense par famille et par jour, sur déclaration personnelle.</p>${habits.map(([t,desc,x,g],j)=>`<p><b>${t}</b> · ${desc} · ${x} XP ${btn('Valider','habit',j,done.includes(g))}</p>`).join('')}</article>`}
function masteryPanel(p){let h=hybridOf(p),lv=levelOf(p),m=p.trial;return `<article><h3>Épreuves de maîtrise</h3>${[20,50,100].map((n,j)=>`<p>Niveau ${n} · ${masteryTasks[j]}<br>${p.masteries?.includes(j)?'Acquise':m?.id===j?`Automate : ${m.hp} PV · Héros : ${m.life} PV ${btn('Attaquer','trialhit',j)}`:btn('Défi réel accompli','mastery',j,lv<n||!!m)}</p>`).join('')}${h>=0?`<h3>${hybrids[h]}</h3><p>${hybridSkills[h][0]} — ${hybridSkills[h][1]}</p>${hybridSkills[h].slice(2).map((name,j)=>`<p>${name} · seconde vocation niveau ${[1,5,10][j]} ${btn(p.hybridGear?.includes(j)?'Équipé':'Équiper','hybridgear',j,p.hybridGear?.includes(j)||xpLevel(p.secondXP||0)<[1,5,10][j])}</p>`).join('')}`:p.master?'<p>Maître : frappe magistrale et bonus de dégâts.</p>':''}</article>`}
function vocationPanel(p){if(!p.locked)return '';let z=classes.indexOf(p.classe),lv=levelOf(p),cs=[z,...(p.second===undefined||lv<50?[]:[p.second])];return `<article><h3>Vocations</h3>${cs.map(c=>`<details><summary>${classes[c]} · 20 quêtes</summary><div>${vocations[c].map((t,j)=>`<p>${e(t)} · ${50+j*5} XP ${btn('Accomplie','vocation',c*20+j,!!p.vocations?.includes(c*20+j))}</p>`).join('')}</div></details>`).join('')}<h3>Seconde vocation</h3>${p.second!==undefined?`<p>${hybrids[hybridOf(p)]} · ${classes[p.second]} niveau ${Math.min(100,xpLevel(p.secondXP||0))}</p>`:p.master?'<p>Maître de vocation</p>':lv<50?'<p>Déblocage au niveau 50.</p>':classes.map((c,j)=>j===z?'':btn(c,'second',j)).join(' ')+btn('Rester maître','master')}</article>`}
function groceryPanel(){let g=provisions(s),n=g.items.filter(x=>x.done).length;return `<h2>Registre des provisions</h2><article><p>${n}/${g.items.length} articles achetés</p><progress max="${g.items.length||1}" value="${n}"></progress>${g.closed?'<p>Liste terminée.</p>'+btn('Confirmer les courses à deux','gjoint',0,g.joint.includes(i))+btn('Nouvelle liste','gnew'): `<label>Produit<input id="gname" maxlength="80" list="gfavs"></label><datalist id="gfavs">${g.favorites.map(x=>`<option value="${e(x)}"></option>`).join('')}</datalist><label>Quantité<input id="gqty" maxlength="30" value="1"></label><label>Rayon<select id="gcat">${opts(['Fruits et légumes','Frais','Épicerie','Surgelés','Hygiène','Autre'],'Autre')}</select></label>${btn('Ajouter','gadd')}`}</article>${g.items.map((x,j)=>`<article><b>${e(x.name)} · ${e(x.qty)}</b><p>${e(x.cat)} · ajouté par ${e(s.p[x.by].name)}${x.done?' · acheté par '+e(s.p[x.doneBy].name):''}</p>${btn(x.done?'Décocher':'Acheter','gtoggle',j,g.closed)} ${btn('Favori','gfav',j)} ${btn('Supprimer','gdel',j,g.closed)}</article>`).join('')}${!g.closed?btn('Terminer la liste · 25 XP','gfinish',0,!g.items.length||n!==g.items.length):''}<details><summary>Historique</summary><div>${g.history.map((h,j)=>`<p>${e(h.date)} · ${h.items.length} articles ${btn('Réutiliser','greuse',j,!g.closed&&g.items.length>0)}</p>`).join('')}</div></details>`}

function guildRegister(){let rows=guildContracts.map((r,j)=>({r,j})).filter(({r})=>guildFilter==='Toutes'||rarities[r[1]]===guildFilter);guildPageNo=Math.min(guildPageNo,Math.max(0,Math.ceil(rows.length/8)-1));return `<article><h3>Registre exclusif · 100 contrats</h3><select onchange="guildFilter=this.value;guildPageNo=0;render()">${opts(['Toutes',...rarities],guildFilter)}</select><p class="sub">Accord des deux héros requis. Les contrats mythiques se débloquent au niveau 40.</p></article>`+rows.slice(guildPageNo*8,guildPageNo*8+8).map(({r,j})=>`<details class="contract-card" style="--rarity:${rc[r[1]]}"><summary><span class="contract-name"><small>${rarities[r[1]]} · ${guildDays[r[1]]} j</small><b>${e(r[0])}</b></span><span class="coin">+${guildXP[r[1]]} XP guilde</span></summary><div class="contract-body"><p>À réaliser ensemble, avec accord libre des deux héros.</p>${btn('Proposer','guildcontract',j,s.q.some(q=>q.guildId===j&&(!q.end||q.end==='Terminée'))||(r[1]===5&&guildProgress(s).level<40))}</div></details>`).join('')+pager(rows.length,guildPageNo,'guildPageNo')}
let guildFilter='Toutes',guildPageNo=0;

let filterPeriod='Toutes',filterTheme=-1,filterRarity='Toutes';
let missionView='jour',missionPage=0,catalogPage=0;
function selectMission(v){missionView=v;missionPage=0;render()}
function missionTabs(){return `<div class="contract-tabs">${[['jour','À accepter'],['partenaire','Partenaire'],['guilde','Guilde'],['cours','En cours'],['catalogue','Catalogue'],['historique','Historique'],['talents','Talents']].map(([v,l])=>`<button class="${missionView===v?'active':''}" onclick="selectMission('${v}')">${l}</button>`).join('')}</div>`}
function pager(total,page,kind){let count=Math.ceil(total/8);return count<=1?'':`<div class="contract-pages"><button ${page===0?'disabled':''} onclick="${kind}--;render()">Précédent</button><small>${page+1} / ${count}</small><button ${page+1>=count?'disabled':''} onclick="${kind}++;render()">Suivant</button></div>`}
function historyCards(rows){missionPage=Math.min(missionPage,Math.max(0,Math.ceil(rows.length/8)-1));return rows.slice(missionPage*8,missionPage*8+8).map(({q})=>`<details class="contract-card"><summary><span class="contract-name"><b>${e(q.title)}</b><small>${e(q.end)}</small></span></summary><div class="contract-body">${e(q.desc||'')}</div></details>`).join('')+pager(rows.length,missionPage,'missionPage')||'<article>Aucun historique.</article>'}
function catalogPanel(){let rows=library.map((r,j)=>({r,j})).filter(({r})=>(filterPeriod==='Toutes'||r[0]===filterPeriod)&&(filterTheme===-1||r[7]===filterTheme)&&(filterRarity==='Toutes'||r[6]===filterRarity));catalogPage=Math.min(catalogPage,Math.max(0,Math.ceil(rows.length/8)-1));return `<article><h3>Catalogue des contrats</h3><div class="contract-filters"><select aria-label="Période" onchange="filterPeriod=this.value;catalogPage=0;render()">${opts(['Toutes',...periods],filterPeriod)}</select><select aria-label="Catégorie" onchange="filterTheme=+this.value;catalogPage=0;render()"><option value="-1" ${filterTheme===-1?'selected':''}>Toutes catégories</option>${newThemes.map((t,j)=>`<option value="${j}" ${j===filterTheme?'selected':''}>${t}</option>`).join('')}</select><select aria-label="Rareté" onchange="filterRarity=this.value;catalogPage=0;render()">${opts(['Toutes',...rarities],filterRarity)}</select></div><small>${rows.length} contrats disponibles dans ce registre</small></article>${rows.slice(catalogPage*8,catalogPage*8+8).map(({r,j})=>`<details class="contract-card" style="--rarity:${rc[rarities.indexOf(r[6])]}" ><summary><span class="contract-name"><small>${r[0]} · ${r[6]} · ${r[1]?'Duo':'Solo'}</small><b>${e(r[2])}</b></span><span class="coin">+${r[5]} XP</span></summary><div class="contract-body"><p>${e(r[3])}</p>${btn('Choisir ce contrat','catalog',j,(!shared()&&r[1])||s.q.some(q=>q.catalogVersion===3&&q.catalog===j&&q.stamp===periodStamp(r[0],s.date)&&q.t===(r[1]?2:i)))}</div></details>`).join('')}${pager(rows.length,catalogPage,'catalogPage')}`}

function arenaPanel(){let f=s.fight||{hp:100,turn:0};return `<article><h2>Campagne · ${["Le Golem de cuivre","L’Automate des brumes","Le Maître des rouages"][f.chapter||0]}</h2><p>${["Une machine s’est réveillée sous la cité. Enquêtez dans les anciennes forges.","Les conduites de vapeur cachent un automate devenu incontrôlable.","Au cœur de la cité, le maître des rouages attend votre guilde."][f.chapter||0]}</p><div style="text-align:center;font-size:80px">⚙</div><progress max="${100+(f.chapter||0)*30}" value="${f.hp}"></progress><p>${f.hp}/${100+(f.chapter||0)*30} PV · Tour ${f.turn+1}</p>${f.hp?btn('Attaque de classe','strike',0,f.last===i||!shared())+((hybridOf(s.p[i])>=0||(s.p[i].master&&levelOf(s.p[i])>=50))?btn(hybridSkills[hybridOf(s.p[i])]?.[0]||'Frappe magistrale','hybridstrike',0,f.last===i||f.used?.includes(i)||!shared()):''):'<p>Victoire !</p>'+btn('Chapitre suivant','newfight',0,(f.chapter||0)>=2)}<p class="sub">Alternez les héros. PV des héros : ${f.life?.join(" / ")||"100 / 100"}. Pouvoir spécial : une fois par combat.</p></article>`}
function codexPanel(){return `<h2>Codex des collections</h2>${stock.map((r,j)=>`<article><b style="color:${rc[j%3]}">${r[0]}</b> · ${rarities[j%3]}<p>${(s.owned||[]).includes(j)||[0,3,6].includes(j)?'Découvert':'À découvrir'}</p></article>`).join('')}${goods.filter(r=>r[2]).map(r=>`<article>${r[0]} · ${r[2]}<p>${s.p.some(p=>p.gear.includes(r[0]))?'Découvert':'À découvrir'}</p></article>`).join('')}`}


function updateInstallGuide() {
    const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    $('installation').hidden = installed;
    $('installNative').hidden = !installPrompt;
}

addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    updateInstallGuide();
});
addEventListener('appinstalled', () => {
    installPrompt = null;
    $('installation').hidden = true;
});
$('installNative').onclick = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    installPrompt = null;
    updateInstallGuide();
};
updateInstallGuide();

if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}
for (const candidate of [globalThis.CR_CONFIG, stored(cloudKey)]) {
    try { cfg = publicConfig(candidate); break; } catch {}
}
if (cfg) {
    const storedConfig = stored(cloudKey);
    if (storedConfig?.url !== cfg.url) store(sessionKey, null);
    store(cloudKey, cfg);
    session = stored(sessionKey);
}
const confirmation = new URLSearchParams(location.hash.slice(1));
if (confirmation.has('access_token') || confirmation.has('error')) {
    history.replaceState(null, '', location.pathname + location.search);
    if (cfg && !session) {
        login(confirmation.has('error') ? 'Le lien de confirmation a expiré ou a déjà été utilisé.' : 'Adresse confirmée. Connecte-toi avec ton mot de passe.');
    } else {
        sync(true);
    }
} else {
    sync(true);
}
setInterval(updateTimers, 1000);
setInterval(() => sync(), 15000);
addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
addEventListener('online', () => sync(true));
