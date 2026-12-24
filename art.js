// Veikėjai, vedėjas ir temų emblemos (SVG). Nuotaika keičiama klase ant .who: neutral, happy, sad, think
const FACE = (skin, shade, brow, lip='#b4483f') => `
 <ellipse cx="59" cy="103" rx="8" ry="11" fill="${shade}"/><ellipse cx="141" cy="103" rx="8" ry="11" fill="${shade}"/>
 <path d="M60 88Q60 50 100 50T140 88Q142 124 124 141Q100 158 76 141Q58 124 60 88Z" fill="${skin}"/>
 <path d="M122 55Q140 64 140 88Q142 124 124 141Q113 149 101 150Q124 132 126 102Q128 74 122 55Z" fill="${shade}" opacity=".55"/>
 <g class="eyes"><ellipse cx="83" cy="99" rx="9" ry="10" fill="#fff"/><ellipse cx="117" cy="99" rx="9" ry="10" fill="#fff"/>
 <g class="pup"><circle cx="84" cy="100" r="5" fill="#22182c"/><circle cx="118" cy="100" r="5" fill="#22182c"/><circle cx="86" cy="98" r="1.7" fill="#fff"/><circle cx="120" cy="98" r="1.7" fill="#fff"/></g></g>
 <g class="brow" stroke="${brow}" stroke-width="4.5" stroke-linecap="round" fill="none"><path class="bl" d="M73 84Q82 78 92 83"/><path class="br" d="M108 83Q118 78 127 84"/></g>
 <path d="M99 104Q94 116 102 117" stroke="${shade}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
 <g class="cheek" fill="#ff7d7d" opacity=".32"><circle cx="72" cy="119" r="8"/><circle cx="128" cy="119" r="8"/></g>
 <path class="m neutral" d="M88 129Q100 136 113 128" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path class="m think" d="M91 131Q101 127 110 132" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g class="m happy"><path d="M82 124Q100 130 118 124Q115 146 100 146T82 124Z" fill="#6d1a22"/><path d="M84 125Q100 131 116 125L115 130Q100 135 85 130Z" fill="#fff"/><path d="M91 142Q100 135 109 142Q100 148 91 142Z" fill="#f0757a"/></g>
 <path class="m sad" d="M86 137Q100 124 114 137" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const BODY = (c, d) => `<path d="M14 232Q14 176 66 164L134 164Q186 176 186 232Z" fill="${c}"/><path d="M134 164Q186 176 186 232L140 232Q150 190 134 164Z" fill="${d}"/>`;
const NECK = (s, d) => `<path d="M83 136H117V166Q100 182 83 166Z" fill="${s}"/><path d="M83 146Q100 162 117 146V158Q100 168 83 154Z" fill="${d}" opacity=".7"/>`;
const HEROES = [
 // keliautoja su vėliavų skara
 `<path d="M100 26Q40 24 42 88Q26 104 40 126Q28 146 48 162Q60 178 78 166L122 166Q142 178 152 162Q172 146 160 126Q174 104 158 88Q160 24 100 26Z" fill="#7a2e1d"/>
  <path d="M140 44Q160 60 158 88Q174 104 160 126Q172 146 152 162Q142 174 126 168Q146 110 140 44Z" fill="#571c12"/>
  ${BODY('#149aa6','#0c6f80')}${NECK('#f0b792','#cf8d6b')}
  <path d="M66 160Q100 186 134 160L140 174Q100 202 60 174Z" fill="#fdb913"/><path d="M62 170Q100 196 138 170L141 178Q100 206 59 178Z" fill="#00845a"/><path d="M60 177Q100 204 140 177L142 186Q100 213 58 186Z" fill="#c1272d"/>
  <path d="M118 188L142 184L150 222L128 228Z" fill="#fdb913"/><path d="M122 200L145 196L147 208L125 213Z" fill="#00845a"/><path d="M125 213L147 208L150 222L128 228Z" fill="#c1272d"/>
  ${FACE('#f6c6a3','#d9977a','#5a2014','#c2354a')}
  <path d="M58 98Q52 48 100 42Q148 46 142 98Q138 74 116 66Q94 84 66 76Q60 84 58 98Z" fill="#8d3823"/><path d="M70 58Q92 44 122 54" stroke="#b9553a" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="57" cy="122" r="7" fill="#2a8fd8"/><path d="M52 120q5-5 9 0q-2 6-7 6z" fill="#5fc27a"/><circle cx="143" cy="122" r="7" fill="#2a8fd8"/><path d="M138 120q5-5 9 0q-2 6-7 6z" fill="#5fc27a"/>`,
 // kino režisierius su berete ir 3D akiniais
 `${BODY('#2b2b3d','#191926')}${NECK('#eab38c','#c78a66')}<path d="M76 152Q100 168 124 152L128 176Q100 190 72 176Z" fill="#3b3b52"/>
  <path d="M60 164L96 232H78L48 170Z" fill="#c22b35"/><path d="M140 164L104 232H122L152 170Z" fill="#8f1b27"/>
  ${FACE('#f0bf9a','#cf9270','#3a2418')}
  <path d="M60 108Q62 118 74 122Q100 112 126 122Q138 118 140 108Q144 156 100 162Q56 156 60 108ZM82 126Q80 148 100 148T118 126Q100 119 82 126Z" fill="#4a2e1e" fill-rule="evenodd"/>
  <g><path d="M66 88H134V108Q134 114 126 114H110Q104 114 100 105Q96 114 90 114H74Q66 114 66 108Z" fill="#fff"/><path d="M71 92H96V104Q94 110 88 110H77Q71 110 71 104Z" fill="#e33c46" opacity=".82"/><path d="M104 92H129V104Q129 110 123 110H112Q106 110 104 104Z" fill="#23b3dd" opacity=".82"/><path d="M74 95L82 94L77 105Z" fill="#fff" opacity=".55"/><path d="M107 95L115 94L110 105Z" fill="#fff" opacity=".55"/></g>
  <path d="M52 72Q36 40 86 34Q142 24 154 52Q158 68 140 74Q100 58 52 72Z" fill="#c22b35"/><path d="M118 33Q150 34 154 52Q158 68 140 74Q132 68 122 66Q146 52 118 33Z" fill="#8f1b27"/><path d="M96 34q2-10 9-10" stroke="#c22b35" stroke-width="6" stroke-linecap="round" fill="none"/>`,
 // lenktynininkas
 `${BODY('#f08a1a','#c1610b')}${NECK('#dca27a','#b67a55')}<path d="M70 160L100 186L130 160L136 172L100 206L64 172Z" fill="#fff"/>
  <path d="M30 186L58 176V232H38Z" fill="#1c2438"/><path d="M170 186L142 176V232H162Z" fill="#111827"/><g fill="#fff"><path d="M112 204h12v8h-12zM124 212h12v8h-12z"/></g><path d="M112 212h12v8h-12zM124 204h12v8h-12z" fill="#1c2438"/>
  <path d="M57 100Q50 46 100 44T143 100L136 82H64Z" fill="#1d1a1f"/>
  ${FACE('#e8b48d','#c28660','#1d1a1f')}
  <path d="M70 126Q74 150 100 154Q126 150 130 126Q124 142 100 143T70 126Z" fill="#1d1a1f" opacity=".25"/>
  <path d="M56 78Q54 34 100 32T144 78Q100 62 56 78Z" fill="#f4f4f8"/><path d="M118 35Q144 42 144 78Q136 74 126 72Q134 52 118 35Z" fill="#c4c8d8"/><path d="M90 33H108L110 68H88Z" fill="#e02f35"/>
  <path d="M52 74Q100 52 148 74V82Q100 62 52 82Z" fill="#26324d"/><path d="M62 58Q80 48 96 56V70Q78 72 64 76Z" fill="#6fd3f2" stroke="#26324d" stroke-width="4"/><path d="M138 58Q120 48 104 56V70Q122 72 136 76Z" fill="#6fd3f2" stroke="#26324d" stroke-width="4"/><path d="M68 62L80 56L74 70Z" fill="#fff" opacity=".7"/><path d="M110 62L120 56L114 70Z" fill="#fff" opacity=".7"/>`,
 // retro animacijos žinovė su antenomis
 `<path d="M100 34Q44 34 46 96Q42 140 56 156Q78 164 84 150L116 150Q122 164 144 156Q158 140 154 96Q156 34 100 34Z" fill="#e9b949"/><path d="M134 46Q156 62 154 96Q158 140 144 156Q132 162 122 156Q142 110 134 46Z" fill="#c08c24"/>
  ${BODY('#7d3fb5','#592987')}${NECK('#f6c9ab','#d79c7e')}<path d="M68 162Q100 188 132 162L138 172Q100 202 62 172Z" fill="#f5e6ff"/>
  <g stroke="#ffd7f0" stroke-width="4" fill="none"><path d="M26 206l12-10l12 10l12-10l12 10l12-10l14 10l12-10l12 10l12-10l12 10l12-10l12 10"/></g><g fill="#ff9ed2"><circle cx="38" cy="220" r="4"/><circle cx="68" cy="220" r="4"/><circle cx="100" cy="220" r="4"/><circle cx="132" cy="220" r="4"/><circle cx="162" cy="220" r="4"/></g>
  ${FACE('#fbd3b8','#e0a287','#a87416','#d0366e')}
  <path d="M56 104Q50 48 100 46Q150 48 144 104Q140 82 134 74Q100 84 66 74Q60 84 56 104Z" fill="#f3cb62"/>
  <path d="M52 66Q100 36 148 66L146 76Q100 48 54 76Z" fill="#ff5fa8"/><g stroke="#d9dce8" stroke-width="4" stroke-linecap="round"><path d="M86 50L62 12"/><path d="M114 50L138 12"/></g><circle cx="61" cy="11" r="6" fill="#ffe25e"/><circle cx="139" cy="11" r="6" fill="#ffe25e"/>
  <g fill="none" stroke="#e8317f" stroke-width="5"><circle cx="83" cy="100" r="16"/><circle cx="117" cy="100" r="16"/></g><path d="M60 96L67 97M140 96L133 97" stroke="#e8317f" stroke-width="5"/>`
];
const hero = i => `<svg class="hero" viewBox="0 0 200 232" aria-hidden="true">${HEROES[i]}</svg>`;

// Vedėjas Gintaras Eteris: gintarinė šukuosena su uodu viduje. Burną (.jaw, .lips) valdo voice.js
let hostN = 0;
const host = () => { const k = 'h' + hostN++; return `<svg class="host" viewBox="0 0 300 340" aria-hidden="true">
 <defs>
  <linearGradient id="${k}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".45" stop-color="#ffab1f"/><stop offset="1" stop-color="#c55a06"/></linearGradient>
  <linearGradient id="${k}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4583f"/><stop offset="1" stop-color="#b3202c"/></linearGradient>
  <clipPath id="${k}m"><path class="lips" d="M124 176Q150 170 176 176Q172 184 150 184T124 176Z"/></clipPath>
 </defs>
 <path d="M18 340Q16 262 104 238H196Q284 262 282 340Z" fill="url(#${k}s)"/><path d="M196 238Q284 262 282 340H232Q238 276 196 238Z" fill="#8e1524"/>
 <path d="M112 236L150 340L188 236Z" fill="#fff1d0"/><g fill="#f1d9a4"><path d="M136 268q14 10 28 0l-3 10q-11 6-22 0zM139 290q11 8 22 0l-3 10q-8 5-16 0zM142 312q8 6 16 0l-3 9q-5 4-10 0z"/></g>
 <path d="M106 236L70 262L98 276L88 290L142 340L112 238Z" fill="#ffc43d"/><path d="M194 236L230 262L202 276L212 290L158 340L188 238Z" fill="#dd8a12"/>
 <path d="M120 204H180V244Q150 270 120 244Z" fill="#d99470"/>
 <path d="M150 248L104 230V270ZM150 248L196 230V270Z" fill="url(#${k}a)"/><path d="M112 238l26 9M188 238l-26 9" stroke="#fff3c0" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="150" cy="249" r="10" fill="#b34d05"/><circle cx="147" cy="246" r="3" fill="#ffe9a0"/>
 <g class="arm"><path d="M262 336Q288 300 246 262" stroke="#b3202c" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M252 270l-12-14" stroke="#fff1d0" stroke-width="28" stroke-linecap="round"/><path d="M236 262L214 216" stroke="#23202b" stroke-width="13" stroke-linecap="round"/><circle cx="209" cy="205" r="16" fill="#4a4757"/><path d="M196 200q13-9 25 1M195 208q14-8 28 1M203 192q2 14 9 28M213 190q3 12 9 22" stroke="#b9b6c9" stroke-width="2" fill="none"/><path d="M218 250q14-14 30-4q8 12-4 24q-16 8-26-4z" fill="#f2b48f"/><path d="M222 250l16 4M222 259l16 3" stroke="#d08c67" stroke-width="3" stroke-linecap="round"/></g>
 <g class="head">
  <ellipse cx="88" cy="142" rx="12" ry="17" fill="#d99470"/><ellipse cx="212" cy="142" rx="12" ry="17" fill="#d99470"/>
  <path d="M92 116Q90 66 150 66T208 116Q210 176 186 206Q168 224 150 224T114 206Q90 176 92 116Z" fill="#f6bd98"/>
  <path d="M184 76Q208 92 208 116Q210 176 186 206Q168 224 150 224Q192 196 194 150Q196 104 184 76Z" fill="#dd9874" opacity=".7"/>
  <g fill="#f0785e" opacity=".35"><circle cx="110" cy="164" r="12"/><circle cx="190" cy="164" r="12"/></g>
  <g class="eyes"><path d="M102 130Q121 108 140 130Q121 146 102 130Z" fill="#fff"/><path d="M160 130Q179 108 198 130Q179 146 160 130Z" fill="#fff"/><g class="pup"><circle cx="122" cy="128" r="8" fill="#176b64"/><circle cx="178" cy="128" r="8" fill="#176b64"/><circle cx="122" cy="128" r="4" fill="#120d18"/><circle cx="178" cy="128" r="4" fill="#120d18"/><circle cx="125" cy="125" r="2" fill="#fff"/><circle cx="181" cy="125" r="2" fill="#fff"/></g><path d="M101 129Q121 106 141 129M159 129Q179 106 199 129" stroke="#7a3a22" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <g class="brow" stroke="#c4620a" stroke-width="9" stroke-linecap="round" fill="none"><path class="bl" d="M100 108Q118 94 138 104"/><path class="br" d="M162 104Q182 94 200 108"/></g>
  <path d="M150 124Q138 154 144 160Q150 166 160 160" stroke="#cf8560" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g class="jaw"><g clip-path="url(#${k}m)"><path d="M100 160H200V230H100Z" fill="#5c0f1c"/><path d="M118 168H182V181H118Z" fill="#fff"/><ellipse class="tongue" cx="150" cy="210" rx="20" ry="12" fill="#ef6f73"/></g><path class="lips line" d="M124 176Q150 170 176 176Q172 184 150 184T124 176Z" fill="none" stroke="#b2473f" stroke-width="4" stroke-linejoin="round"/></g>
  <path d="M150 166Q134 156 116 166Q102 176 88 162Q90 184 112 182Q136 182 150 172Q164 182 188 182Q210 184 212 162Q198 176 184 166Q166 156 150 166Z" fill="url(#${k}a)" stroke="#b5560a" stroke-width="2"/>
  <path d="M84 126Q68 74 98 46Q116 18 160 16Q214 10 224 50Q236 84 214 128Q210 96 190 84Q150 98 112 84Q92 96 84 126Z" fill="url(#${k}a)"/>
  <path d="M190 84Q230 60 200 22Q222 28 224 50Q236 84 214 128Q210 96 190 84Z" fill="#a94504" opacity=".5"/>
  <path d="M104 60Q122 32 158 28M98 76q2-6 5-9" stroke="#fff6cf" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/>
  <g class="bug" fill="none" stroke="#4a1d05" stroke-width="2.6" stroke-linecap="round"><ellipse cx="162" cy="54" rx="13" ry="4.5" fill="#4a1d05" transform="rotate(-14 162 54)"/><circle cx="178" cy="49" r="4.5" fill="#4a1d05"/><path d="M182 50l12 7M158 57l-8 12l4 6M164 56l-1 13l6 5M170 54l6 11l7 1M158 51l-10-2"/><path d="M160 50Q146 32 140 38T160 50ZM164 48Q160 28 153 30T164 48Z" fill="#fff3c0" fill-opacity=".55" stroke-width="1.6"/></g>
  <g fill="#fff3c0" opacity=".6"><circle cx="126" cy="66" r="3"/><circle cx="206" cy="66" r="4"/><circle cx="140" cy="76" r="2"/></g>
 </g></svg>`; };

const EMBLEM = {
 lt: `<svg viewBox="0 0 120 120"><path d="M8 104H112V92Q60 80 8 92Z" fill="#1c6fa3"/><path d="M22 92V52H34V44H42V52H50V34L60 18L70 34V52H78V44H86V52H98V92Z" fill="#d9583a"/><path d="M70 34L60 18V92H98V52H86V44H78V52H70Z" fill="#a93524"/><path d="M46 36L60 12L74 36Z" fill="#ffc43d"/><path d="M60 12L74 36H60Z" fill="#dd8a12"/><path d="M53 92V76Q60 66 67 76V92Z" fill="#3b120d"/><path d="M28 62h6v10h-6zM86 62h6v10h-6zM57 44h6v12h-6z" fill="#ffe9a0"/><path d="M14 100q8-5 16 0t16 0t16 0t16 0t16 0t14 0" stroke="#bfe8ff" stroke-width="3" fill="none"/></svg>`,
 animal: `<svg viewBox="0 0 120 120"><path d="M24 44L18 12L50 28ZM96 44L102 12L70 28Z" fill="#f0701f"/><path d="M28 34L25 20L40 28ZM92 34L95 20L80 28Z" fill="#4a1a10"/><path d="M12 54Q14 24 60 24T108 54Q100 84 60 110Q20 84 12 54Z" fill="#f5812c"/><path d="M60 24Q106 24 108 54Q100 84 60 110Z" fill="#d85d12"/><path d="M12 56Q36 56 52 80L60 110Q22 86 12 56ZM108 56Q84 56 68 80L60 110Q98 86 108 56Z" fill="#fff1d0"/><circle cx="40" cy="58" r="6" fill="#22121a"/><circle cx="80" cy="58" r="6" fill="#22121a"/><circle cx="42" cy="56" r="2" fill="#fff"/><circle cx="82" cy="56" r="2" fill="#fff"/><path d="M50 94h20q-2 12-10 14q-8-2-10-14z" fill="#22121a"/></svg>`,
 food: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="98" rx="54" ry="13" fill="#fff1d0"/><ellipse cx="60" cy="95" rx="40" ry="8" fill="#e3c88d"/><path d="M12 88Q14 34 60 32T108 88Z" fill="#cfd8df"/><path d="M60 32Q106 34 108 88H78Q84 50 60 32Z" fill="#93a3b0"/><path d="M26 76Q30 50 50 43" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="60" cy="25" r="9" fill="#ffc43d"/><path d="M8 86H112V93H8Z" fill="#f4583f"/></svg>`,
 music: `<svg viewBox="0 0 120 120"><circle cx="56" cy="66" r="46" fill="#1d1622"/><g fill="none" stroke="#4d4057" stroke-width="2"><circle cx="56" cy="66" r="38"/><circle cx="56" cy="66" r="31"/><circle cx="56" cy="66" r="24"/></g><path d="M56 66L24 34A46 46 0 0 1 44 22ZM56 66L88 98A46 46 0 0 1 68 110Z" fill="#fff" opacity=".18"/><circle cx="56" cy="66" r="16" fill="#ff8f1f"/><circle cx="56" cy="66" r="4" fill="#fff1d0"/><path d="M104 14V58L78 84" stroke="#fff1d0" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="104" cy="14" r="9" fill="#f4583f"/><path d="M84 70l10 10l-14 12l-9-9z" fill="#f4583f"/></svg>`
};
