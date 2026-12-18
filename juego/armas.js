// Armas de Duelo AR: datos de juego + dibujo en primera persona (SVG).
// Cada arma se dibuja de perfil con la boca del cañón en (0,0), +x hacia el jugador, +y hacia abajo.
(function(){
const G='#17191b',GS='#2a2e31',GL='#4a5056',MET='#33373b',MD='#3b3f44',WD='#7b4a26',WL='#9a6033',SL='#3d4a33',SLD='#2c3725';
const guante=(x,y,s=1,r=0)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">
 <path d="M-30 -8 Q-34 30 -18 52 L30 58 Q46 30 40 -4 Q20 -18 -30 -8Z" fill="${G}"/>
 ${[0,1,2].map(i=>`<rect x="-46" y="${4+i*16}" width="44" height="15" rx="7.5" fill="${G}"/><rect x="-40" y="${6+i*16}" width="10" height="4" rx="2" fill="#2b2f33"/>`).join('')}
 <path d="M-22 -10 L34 -16 Q42 -16 42 -8 L-18 0Z" fill="#23262a"/>
</g>`;
const manga=(x,y,r,w=96)=>`<g transform="translate(${x},${y}) rotate(${r})">
 <rect x="${-w/2}" y="0" width="${w}" height="520" rx="22" fill="${SL}"/>
 <rect x="${-w/2}" y="0" width="${w}" height="26" rx="10" fill="${SLD}"/>
 <path d="M${-w/2+14} 60 l18 40 l-10 60 M${w/2-20} 120 l-14 50 l12 70" stroke="${SLD}" stroke-width="10" fill="none" stroke-linecap="round"/>
</g>`;

const dibujos={
pistola:A=>`
 ${manga(166,104,-30-A)}
 <rect x="0" y="-22" width="178" height="32" rx="5" fill="${MET}"/>
 <rect x="0" y="-22" width="178" height="8" rx="4" fill="${GL}"/>
 ${[0,1,2,3,4].map(i=>`<rect x="${138+i*7}" y="-16" width="3" height="22" fill="#25282b"/>`).join('')}
 <rect x="6" y="-29" width="9" height="8" fill="${G}"/><rect x="158" y="-30" width="16" height="9" fill="${G}"/>
 <path d="M8 10 H155 V26 H20Z" fill="#202326"/>
 <path d="M88 26 Q86 56 118 56 L128 56 L128 46 L118 46 Q98 46 100 26" fill="#202326"/>
 <path d="M112 28 q-4 14 4 20" stroke="#55595e" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M124 18 L170 18 L190 128 L142 136Z" fill="#202326"/>
 ${guante(160,62,1.05,8)}
 <rect x="74" y="20" width="44" height="13" rx="6.5" fill="${G}"/>`,

escopeta:A=>`
 ${manga(90,48,14-A,84)}
 ${manga(357,98,-30-A)}
 <rect x="0" y="-20" width="250" height="16" rx="3" fill="${MET}"/>
 <rect x="0" y="-20" width="250" height="4" fill="${GL}"/>
 <rect x="18" y="-3" width="210" height="13" rx="5" fill="#26292c"/>
 <rect x="30" y="-10" width="110" height="30" rx="9" fill="${WD}"/>
 ${[0,1,2,3,4,5].map(i=>`<rect x="${40+i*16}" y="-6" width="8" height="22" rx="3" fill="${WL}" opacity=".5"/>`).join('')}
 <path d="M240 -26 H330 V22 H240Z" fill="${MD}"/>
 <path d="M240 -26 H330 V-18 H240Z" fill="${GL}"/>
 <rect x="4" y="-28" width="8" height="9" rx="4" fill="#ccc"/>
 <path d="M300 22 Q296 52 324 54 L332 46 Q312 44 314 22" fill="#202326"/>
 <path d="M328 10 L470 -4 L480 58 L340 46Z" fill="${WD}"/>
 <path d="M330 22 L362 22 L374 110 L334 112Z" fill="${WD}"/>
 ${guante(85,10,1,-4)}
 ${guante(352,60,1,6)}`,

fusil:A=>`
 ${manga(155,68,14-A,86)}
 ${manga(345,94,-30-A)}
 <rect x="-10" y="-9" width="40" height="10" rx="3" fill="#1d1f22"/>
 <rect x="0" y="-12" width="90" height="12" rx="3" fill="${MET}"/>
 <rect x="80" y="-24" width="150" height="38" rx="6" fill="#26292d"/>
 ${[0,1,2,3,4,5,6].map(i=>`<rect x="${92+i*19}" y="-12" width="11" height="16" rx="3" fill="#16181a"/>`).join('')}
 <rect x="80" y="-30" width="240" height="7" fill="#1c1e21"/>
 ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<rect x="${84+i*19}" y="-34" width="10" height="5" fill="#1c1e21"/>`).join('')}
 <path d="M210 -40 h44 v12 h-44z M222 -52 h20 v14 h-20z" fill="#111"/><circle cx="232" cy="-46" r="4" fill="#ff3b3b"/>
 <path d="M228 -24 H352 V20 H228Z" fill="${MD}"/>
 <path d="M228 -24 H352 V-16 H228Z" fill="${GL}"/>
 <path d="M240 20 L278 20 Q284 70 266 118 L232 112 Q248 70 240 20Z" fill="#1c1e21"/>
 <path d="M296 20 Q292 50 316 52 L322 44 Q306 42 308 20" fill="#202326"/>
 <path d="M322 14 L348 14 L360 104 L328 106Z" fill="#1c1e21"/>
 <path d="M352 -18 H470 L480 34 H404 L352 14Z" fill="#202326"/>
 ${guante(150,30,1,-4)}
 ${guante(340,56,1,6)}`,

franco:A=>`
 ${manga(235,60,14-A,86)}
 ${manga(389,94,-30-A)}
 <rect x="-14" y="-10" width="26" height="14" rx="3" fill="#1b1d1f"/>
 <rect x="0" y="-8" width="200" height="9" rx="3" fill="${MET}"/>
 <path d="M180 -18 H390 L470 -12 L480 44 H400 L330 24 H180Z" fill="#3a4a33"/>
 <path d="M180 -18 H390 L470 -12 L470 -4 H180Z" fill="#4c5f43"/>
 <rect x="210" y="-58" width="150" height="26" rx="10" fill="#141618"/>
 <rect x="196" y="-64" width="30" height="38" rx="8" fill="#1b1d1f"/>
 <rect x="340" y="-62" width="26" height="34" rx="8" fill="#1b1d1f"/>
 <ellipse cx="198" cy="-45" rx="5" ry="15" fill="#3d7bd6" opacity=".8"/>
 <rect x="256" y="-32" width="12" height="14" fill="#141618"/><rect x="306" y="-32" width="12" height="14" fill="#141618"/>
 <path d="M300 2 l26 20 l8 -6" stroke="#222" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="334" cy="16" r="7" fill="#222"/>
 <path d="M338 24 Q334 54 358 56 L364 48 Q348 46 350 24" fill="#202326"/>
 <path d="M362 18 L392 18 L404 104 L366 106Z" fill="#3a4a33"/>
 ${guante(230,22,1,-4)}
 ${guante(384,56,1,6)}`
};

window.ARMAS=[
 {id:'pistola',nombre:'Pistola',balas:12,cuerpo:10,cabeza:25,cadencia:180,recarga:1400,auto:false,margen:0,zoom:1,
  esc:1.3,ang:38,tx:165,ty:70,boca:[0,-6]},
 {id:'escopeta',nombre:'Escopeta',balas:6,cuerpo:30,cabeza:45,cadencia:850,recarga:2600,auto:false,margen:.18,zoom:1,
  esc:.85,ang:30,tx:95,ty:95,boca:[0,-12]},
 {id:'fusil',nombre:'Fusil',balas:30,cuerpo:6,cabeza:15,cadencia:110,recarga:2000,auto:true,margen:0,zoom:1,
  esc:.85,ang:30,tx:95,ty:95,boca:[-10,-4]},
 {id:'franco',nombre:'Francotirador',balas:5,cuerpo:50,cabeza:100,cadencia:1500,recarga:2800,auto:false,margen:0,zoom:2.2,
  esc:.8,ang:28,tx:60,ty:105,boca:[-14,-3]}
];
window.svgArma=a=>`<svg viewBox="0 0 400 400" preserveAspectRatio="xMaxYMax meet" style="overflow:visible"><g transform="translate(${a.tx},${a.ty}) rotate(${a.ang}) scale(${a.esc})">${dibujos[a.id](a.ang)}<g class="boca" transform="translate(${a.boca[0]},${a.boca[1]})"><circle r="34" fill="url(#fogon)" opacity="0"/></g></g>
<defs><radialGradient id="fogon"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffc21a"/><stop offset=".7" stop-color="#ff6a00" stop-opacity=".6"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient></defs></svg>`;
// iconos chicos para el selector
window.iconoArma=a=>`<svg viewBox="-20 -80 520 220"><g>${dibujos[a.id](0).replace(/<g transform="translate\([^)]*\) rotate\([^)]*\)">\s*<rect x="-?\d+" y="0" width="\d+" height="520"[\s\S]*?<\/g>/g,'')}</g></svg>`;
})();
