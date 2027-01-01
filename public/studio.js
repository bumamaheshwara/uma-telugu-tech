/* Uma Telugu Tech — Thumbnail & B-roll designer */
(()=>{
const U=()=>window.UMA;
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FONTS_TE=['Anek Telugu','Baloo Tammudu 2','Ramabhadra','Mandali','NTR','Noto Sans Telugu','Noto Serif Telugu','Hind Guntur','Tiro Telugu','Gidugu','Suranna','Sree Krushnadevaraya','Tenali Ramakrishna','Timmana','Ramaraja','Dhurjati','Mallanna','Peddana','Ponnala','Gurajada','Suravaram','Ravi Prakash','Chathura'];
const FONTS_EN=['Anton','Bebas Neue','Montserrat','Poppins','Oswald','Archivo Black','Bungee','Space Grotesk','Inter','Bangers','Luckiest Guy','Permanent Marker','Caveat','Pacifico','Kaushan Script','Press Start 2P','VT323','Orbitron','Audiowide','Cinzel','Playfair Display','Rubik Bubbles','Fredoka','Black Ops One','Monoton','Righteous','Russo One','Bowlby One SC','Rubik Glitch','Silkscreen','Rubik Spray Paint','Gochi Hand','Special Elite','Teko','Rajdhani','Exo 2'];
const WEIGHTS={'Anek Telugu':'400;700;800','Baloo Tammudu 2':'400;700;800','Noto Sans Telugu':'400;700;900','Noto Serif Telugu':'400;700;900','Hind Guntur':'400;700','Montserrat':'700;900','Poppins':'700;900','Oswald':'700','Chathura':'400;700','Space Grotesk':'500;700','Inter':'300;400;700;900','Teko':'700','Rajdhani':'700','Exo 2':'800','Playfair Display':'900','Cinzel':'900','Fredoka':'700'};
const loaded=new Set();
let CUSTOM=[];const allFonts=()=>[...CUSTOM.map(f=>f.name),...FONTS_TE,...FONTS_EN];const isTe=f=>!FONTS_EN.includes(f);
const addFontFace=async(name,src)=>{const ff=new FontFace(name,src);await ff.load();document.fonts.add(ff);loaded.add(name);if(!CUSTOM.some(f=>f.name===name))CUSTOM.push({name,url:typeof src==='string'?src.replace(/^url\(|\)$/g,''):''})};
const ensureFont=f=>{if(!loaded.has(f)&&!CUSTOM.some(x=>x.name===f)){loaded.add(f);const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(f).replace(/%20/g,'+')+(WEIGHTS[f]?':wght@'+WEIGHTS[f]:'')+'&display=swap';document.head.appendChild(l)}};
const fontReady=(f,w,t)=>{ensureFont(f);return document.fonts.load(`${w||700} 80px "${f}"`,t||'తెలుగు Aa').catch(()=>{})};
const FORMATS={broll:[1920,1080,'B-roll 1920×1080'],thumb:[1280,720,'YouTube thumbnail 1280×720'],shorts:[1080,1920,'Shorts / Reels 1080×1920'],square:[1080,1080,'Square post 1080×1080'],portrait:[1080,1350,'Instagram portrait 1080×1350'],fb:[1200,630,'Facebook / WhatsApp link 1200×630'],x:[1600,900,'X / Twitter post 1600×900'],banner:[2560,1440,'YouTube channel banner 2560×1440'],story4k:[3840,2160,'4K B-roll 3840×2160']};
const BGP=[['Royal blue','#0b1437','#1d4ed8','#0ea5e9'],['Sunset','#1f0a3a','#db2777','#f59e0b'],['Emerald','#022c22','#047857','#34d399'],['Fire','#1a0505','#b91c1c','#f97316'],['Gold','#1c1302','#a16207','#facc15'],['Royal purple','#140a33','#6d28d9','#c026d3'],['Steel','#0b0f19','#334155','#94a3b8'],['Ocean','#03122b','#0369a1','#22d3ee'],['Rose','#2a0614','#be123c','#fb7185'],['Midnight','#020617','#0f172a','#1e293b'],['Mint','#042f2e','#0d9488','#99f6e4'],['Lava','#2b0a00','#c2410c','#fde047'],['Galaxy','#0a0420','#4c1d95','#22d3ee'],['Cyber','#05010f','#be185d','#06b6d4'],['Forest','#0b1a0b','#166534','#a3e635'],['Peach','#3b0d0d','#f97316','#fecdd3'],['Sky','#0c4a6e','#38bdf8','#e0f2fe'],['Wine','#1f0310','#831843','#f472b6'],['Coffee','#1c0f08','#78350f','#fbbf24'],['Ice','#0f172a','#64748b','#e2e8f0'],['Lime','#1a2e05','#65a30d','#fef08a'],['Neon pink','#0a0010','#a21caf','#f0abfc'],['Teal gold','#042f2e','#0f766e','#fbbf24'],['Red black','#000000','#7f1d1d','#ef4444'],['White clean','#ffffff','#e2e8f0','#cbd5e1'],['Yellow pop','#facc15','#f59e0b','#fde68a'],['Blue white','#1e3a8a','#3b82f6','#ffffff'],['Black gold','#000000','#1c1917','#d4af37'],['Pink purple','#831843','#a21caf','#6d28d9'],['Orange blue','#ea580c','#7c2d12','#1d4ed8']];
const PATTERNS=['none','grid','dots','rays','lines','circuit','bokeh','waves','halftone','hex','zigzag','speed','spotlight','stars','sparkle'];
const BGTYPES=[['scene','Scene'],['gradient','Linear gradient'],['radial','Radial glow'],['mesh','Mesh blend'],['spot','Spotlight centre'],['solid','Solid colour'],['split','Diagonal split (VS)'],['duo','Half & half'],['tri','Three stripes'],['frame','Frame border'],['image','Photo only']];
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const IMG={};
const FILT={none:'',vivid:'saturate(160%) contrast(115%)',bw:'grayscale(100%) contrast(115%)',warm:'sepia(35%) saturate(140%) brightness(105%)',cool:'hue-rotate(-12deg) saturate(125%) brightness(103%)',dramatic:'contrast(145%) saturate(125%) brightness(92%)',fade:'contrast(85%) brightness(112%) saturate(80%)',night:'brightness(80%) contrast(130%) hue-rotate(15deg) saturate(140%)'};
const EFFECTS=[['none','None'],['double','Double outline'],['triple','Triple outline'],['glow','Glow'],['neon','Neon'],['fire','Fire'],['3d','3D'],['long','Long shadow'],['hard','Hard shadow'],['retro','Retro'],['glitch','Glitch'],['chrome','Chrome metal'],['emboss','Emboss'],['hollow','Hollow outline'],['sticker','Sticker'],['laser','Laser'],['rings','Shockwave rings'],['pixel','Pixel'],['sketch','Sketch'],['chalk','Chalk / grunge'],['paper','Paper cut'],['cartoon','3D cartoon'],['bubble','Bubble']];
const FILLS={holo:[[0,'#a5f3fc'],[.3,'#f0abfc'],[.55,'#fde68a'],[.8,'#86efac'],[1,'#c4b5fd']],rainbow:[[0,'#ef4444'],[.2,'#f97316'],[.4,'#facc15'],[.6,'#22c55e'],[.8,'#3b82f6'],[1,'#a855f7']],goldmetal:[[0,'#fff7cc'],[.45,'#facc15'],[.5,'#a16207'],[.7,'#fde68a'],[1,'#b45309']],silver:[[0,'#ffffff'],[.45,'#cbd5e1'],[.5,'#475569'],[.6,'#e2e8f0'],[1,'#64748b']],sunset:[[0,'#fde047'],[.5,'#f97316'],[1,'#db2777']],ocean:[[0,'#a5f3fc'],[.5,'#22d3ee'],[1,'#1d4ed8']],toxic:[[0,'#ecfccb'],[.5,'#84cc16'],[1,'#166534']],fire:[[0,'#fef08a'],[.5,'#f97316'],[1,'#b91c1c']],tricolour:[[0,'#ff9933'],[.33,'#ff9933'],[.34,'#ffffff'],[.66,'#ffffff'],[.67,'#138808'],[1,'#138808']],pink:[[0,'#fdf2f8'],[.5,'#f472b6'],[1,'#a21caf']],purple:[[0,'#ede9fe'],[.5,'#a78bfa'],[1,'#6d28d9']]};
const BOXES=[['rounded','Rounded'],['pill','Pill'],['square','Square'],['slant','Slanted'],['ribbon','Ribbon'],['marker','Marker brush'],['underline','Underline'],['outline','Outline box'],['gradient','Gradient'],['hardshadow','Box + shadow'],['full','One big box'],['glass','Frosted glass'],['torn','Torn paper'],['hud','Digital HUD'],['blueprint','Blueprint'],['glowborder','Glowing border'],['burst','Comic burst'],['brush','Brush stroke'],['newspaper','Newspaper'],['tape','Tape'],['watercolor','Watercolor'],['circuit','Circuit']];
const STYLES0={gold:{color:'#fff7cc',color2:'#f59e0b',stroke:'#3b1d00',strokeW:8,effect:'3d',fx1:'#7c2d12',shadow:true,box:false},fire:{color:'#fde047',color2:'#ef4444',stroke:'#1a0000',strokeW:8,effect:'glow',fx1:'#f97316',box:false},redbox:{color:'#ffffff',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#e11d48',shadow:true},ice:{color:'#ffffff',color2:'#7dd3fc',stroke:'#082f49',strokeW:6,effect:'neon',fx1:'#38bdf8',box:false},comic:{color:'#facc15',color2:'',stroke:'#000000',strokeW:10,effect:'sticker',fx1:'#ffffff',box:false},clean:{color:'#ffffff',color2:'',strokeW:0,effect:'none',shadow:true,box:false},neon:{color:'#ffffff',color2:'',strokeW:0,effect:'neon',fx1:'#facc15',box:false},pop:{color:'#ffffff',color2:'',stroke:'#000000',strokeW:6,effect:'3d',fx1:'#e11d48',box:false}};
const STYLES={...STYLES0,
 chrome:{color:'#ffffff',color2:'',stroke:'#111827',strokeW:5,effect:'chrome',fx1:'#94a3b8',box:false,shadow:true},
 retro:{color:'#fde047',color2:'',stroke:'#7c2d12',strokeW:0,effect:'retro',fx1:'#ec4899',box:false},
 glitch:{color:'#ffffff',color2:'',strokeW:0,effect:'glitch',fx1:'#22d3ee',box:false},
 hollow:{color:'#ffffff',color2:'',strokeW:4,effect:'hollow',fx1:'#ffffff',box:false,shadow:false},
 triple:{color:'#ffffff',color2:'',stroke:'#111827',strokeW:6,effect:'triple',fx1:'#e11d48',box:false},
 emboss:{color:'#cbd5e1',color2:'',strokeW:0,effect:'emboss',fx1:'#ffffff',box:false,shadow:false},
 flame:{color:'#fef08a',color2:'#dc2626',stroke:'#450a0a',strokeW:6,effect:'fire',fx1:'#f97316',box:false},
 punch:{color:'#facc15',color2:'',stroke:'#dc2626',strokeW:10,effect:'hard',fx1:'#000000',box:false},
 tech:{color:'#a7f3d0',color2:'#22c55e',stroke:'#052e16',strokeW:5,effect:'glow',fx1:'#22c55e',box:false},
 purple:{color:'#ffffff',color2:'#e9d5ff',strokeW:0,effect:'glow',fx1:'#a855f7',box:false},
 cyber:{color:'#f0abfc',color2:'#22d3ee',stroke:'#0f0024',strokeW:6,effect:'glitch',fx1:'#e879f9',box:false},
 shadow:{color:'#ffffff',color2:'',stroke:'#000000',strokeW:4,effect:'hard',fx1:'#e11d48',box:false},
 whitebox:{color:'#111827',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#ffffff',boxStyle:'slant',shadow:false},
 blackbar:{color:'#facc15',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#000000',boxStyle:'square',shadow:false},
 gradbar:{color:'#ffffff',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#db2777',boxColor2:'#7c3aed',boxStyle:'gradient',shadow:true},
 ribbon:{color:'#ffffff',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#dc2626',boxStyle:'ribbon',shadow:true},
 marker:{color:'#111827',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#fde047',boxStyle:'marker',shadow:false},
 underline:{color:'#ffffff',color2:'',stroke:'#000000',strokeW:5,effect:'none',box:true,boxColor:'#facc15',boxStyle:'underline'},
 pill:{color:'#ffffff',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#2563eb',boxStyle:'pill',shadow:true},
 boxshadow:{color:'#111827',color2:'',strokeW:0,effect:'none',box:true,boxColor:'#facc15',boxStyle:'hardshadow',shadow:false}};
const P=(font,weight,color,o)=>Object.assign({font,weight,color},o||{});
const PRESETS={
 'Premium':[['Gold',STYLES.gold],['Fire',STYLES.fire],['Red box',STYLES.redbox],['Ice',STYLES.ice],['Comic',STYLES.comic],['Clean',STYLES.clean],['Neon',STYLES.neon],['Pop',STYLES.pop],['Chrome',STYLES.chrome]],
 'YouTube Impact':[
  ['Viral',P('Anton',400,'#ffffff',{stroke:'#000',strokeW:9,effect:'hard',fx1:'#e11d48'})],
  ['Breaking News',P('Anek Telugu',800,'#ffffff',{box:true,boxColor:'#dc2626',boxStyle:'square',effect:'none'})],
  ['Trending',P('Montserrat',900,'#ffffff',{fill:'sunset',stroke:'#3b0a00',strokeW:7,effect:'3d',fx1:'#7c2d12'})],
  ['Mega Punch',P('Bowlby One SC',400,'#facc15',{stroke:'#000',strokeW:12,effect:'triple',fx1:'#dc2626'})],
  ['Explosive',P('Bangers',400,'#fde047',{stroke:'#7f1d1d',strokeW:8,effect:'fire',fx1:'#f97316',fill:'fire'})],
  ['Shockwave',P('Anton',400,'#ffffff',{stroke:'#000',strokeW:6,effect:'rings',fx1:'#22d3ee'})],
  ['Attention',P('Montserrat',900,'#111827',{box:true,boxColor:'#facc15',boxStyle:'slant',effect:'none',shadow:false})],
  ['Warning',P('Black Ops One',400,'#111827',{box:true,boxColor:'#facc15',boxStyle:'hardshadow',effect:'none',shadow:false})],
  ['Danger',P('Anton',400,'#ffffff',{box:true,boxColor:'#b91c1c',boxStyle:'torn',stroke:'#000',strokeW:4})],
  ['Blast',P('Bangers',400,'#111827',{box:true,boxColor:'#facc15',boxStyle:'burst',effect:'none',shadow:false})],
  ['Impact',P('Anton',400,'#ffffff',{stroke:'#000',strokeW:8,effect:'long',fxSize:70})],
  ['Extreme',P('Russo One',400,'#ffffff',{fill:'fire',stroke:'#000',strokeW:8,effect:'glow',fx1:'#ef4444'})],
  ['Ultimate',P('Cinzel',900,'#ffffff',{fill:'goldmetal',stroke:'#3b1d00',strokeW:6,effect:'3d',fx1:'#451a03'})],
  ['Power Text',P('Teko',700,'#ffffff',{stroke:'#1e3a8a',strokeW:8,effect:'double',fx1:'#facc15',ls:2})]],
 'Neon & Gaming':[
  ['Neon Blue',P('Audiowide',400,'#e0f2fe',{effect:'neon',fx1:'#38bdf8'})],
  ['Neon Green',P('Audiowide',400,'#ecfccb',{effect:'neon',fx1:'#4ade80'})],
  ['Neon Pink',P('Monoton',400,'#fdf2f8',{effect:'neon',fx1:'#f472b6'})],
  ['Cyber Glow',P('Orbitron',400,'#f0abfc',{fill:'holo',effect:'glow',fx1:'#e879f9'})],
  ['Electric Blue',P('Russo One',400,'#ffffff',{fill:'ocean',stroke:'#082f49',strokeW:6,effect:'laser',fx1:'#38bdf8'})],
  ['RGB Split',P('Rubik Glitch',400,'#ffffff',{effect:'glitch',fxSize:70})],
  ['Laser',P('Orbitron',400,'#ffffff',{effect:'laser',fx1:'#ef4444'})],
  ['Holographic',P('Righteous',400,'#ffffff',{fill:'holo',stroke:'#312e81',strokeW:5,effect:'glow',fx1:'#c4b5fd'})],
  ['Matrix',P('VT323',400,'#4ade80',{effect:'glow',fx1:'#22c55e',ls:3})],
  ['Arcade',P('Press Start 2P',400,'#facc15',{stroke:'#7c2d12',strokeW:5,effect:'hard',fx1:'#dc2626'})],
  ['Glowing Border',P('Orbitron',400,'#ffffff',{box:true,boxColor:'#22d3ee',boxStyle:'glowborder',effect:'glow',fx1:'#22d3ee'})],
  ['Electric Purple',P('Russo One',400,'#ffffff',{fill:'purple',effect:'laser',fx1:'#a855f7'})],
  ['Toxic Green',P('Black Ops One',400,'#ffffff',{fill:'toxic',stroke:'#052e16',strokeW:7,effect:'glow',fx1:'#84cc16'})],
  ['Digital Pixel',P('Silkscreen',400,'#ffffff',{effect:'pixel',stroke:'#1e1b4b',strokeW:4})],
  ['RGB Gaming',P('Audiowide',400,'#ffffff',{fill:'rainbow',stroke:'#000',strokeW:6,effect:'glow',fx1:'#a855f7'})]],
 'Creative':[
  ['Graffiti',P('Rubik Spray Paint',400,'#f0abfc',{stroke:'#000',strokeW:6,effect:'3d',fx1:'#7c3aed'})],
  ['Brush Stroke',P('Kaushan Script',400,'#ffffff',{box:true,boxColor:'#e11d48',boxStyle:'brush',effect:'none'})],
  ['Handwritten',P('Caveat',700,'#ffffff',{effect:'none',shadow:true})],
  ['Chalkboard',P('Gochi Hand',400,'#f8fafc',{effect:'chalk',shadow:false})],
  ['Marker',P('Permanent Marker',400,'#111827',{box:true,boxColor:'#fde047',boxStyle:'marker',shadow:false})],
  ['Newspaper',P('Playfair Display',900,'#111827',{box:true,boxColor:'#f5f5f4',boxStyle:'newspaper',shadow:false})],
  ['Sticker',P('Luckiest Guy',400,'#e11d48',{effect:'sticker',fx1:'#ffffff'})],
  ['Paper Cut',P('Fredoka',700,'#ffffff',{effect:'paper',fx1:'#f97316',stroke:'#fde68a'})],
  ['Torn Paper',P('Special Elite',400,'#111827',{box:true,boxColor:'#fef3c7',boxStyle:'torn',shadow:false})],
  ['3D Cartoon',P('Luckiest Guy',400,'#fde047',{effect:'cartoon',fx1:'#f97316',stroke:'#000',strokeW:4})],
  ['Bubble Text',P('Rubik Bubbles',400,'#ec4899',{effect:'bubble',fx1:'#fbcfe8',stroke:'#ffffff'})],
  ['Watercolor',P('Pacifico',400,'#ffffff',{box:true,boxColor:'#38bdf8',boxStyle:'watercolor',effect:'none'})],
  ['Comic Burst',P('Bangers',400,'#dc2626',{box:true,boxColor:'#fde047',boxStyle:'burst',stroke:'#000',strokeW:3})],
  ['Pop Art',P('Bangers',400,'#fde047',{stroke:'#000',strokeW:8,effect:'retro',fx1:'#e11d48'})],
  ['Sketch',P('Gochi Hand',400,'#ffffff',{effect:'sketch',shadow:false})]],
 'Technology':[
  ['Apple Minimal',P('Inter',300,'#ffffff',{effect:'none',shadow:false,ls:-1})],
  ['Samsung Premium',P('Montserrat',700,'#ffffff',{fill:'silver',effect:'none',ls:4})],
  ['Glassmorphism',P('Poppins',700,'#ffffff',{box:true,boxStyle:'glass',effect:'none'})],
  ['Gradient Glow',P('Poppins',900,'#ffffff',{fill:'ocean',effect:'glow',fx1:'#60a5fa'})],
  ['Tech Outline',P('Orbitron',400,'#38bdf8',{effect:'hollow',strokeW:3,shadow:false})],
  ['Circuit Board',P('Rajdhani',700,'#a7f3d0',{box:true,boxColor:'#22c55e',boxStyle:'circuit',effect:'glow',fx1:'#22c55e',fxSize:25})],
  ['Digital HUD',P('Rajdhani',700,'#e0f2fe',{box:true,boxColor:'#38bdf8',boxStyle:'hud',effect:'glow',fx1:'#38bdf8',fxSize:30})],
  ['Futuristic',P('Exo 2',800,'#ffffff',{fill:'holo',effect:'laser',fx1:'#818cf8',ls:3})],
  ['Metallic Blue',P('Russo One',400,'#ffffff',{fill:'ocean',stroke:'#0c1a3a',strokeW:6,effect:'3d',fx1:'#1e3a8a'})],
  ['Carbon Fiber',P('Black Ops One',400,'#e5e7eb',{box:true,boxColor:'#111827',boxStyle:'hardshadow',fill:'silver'})],
  ['Blueprint',P('Rajdhani',700,'#ffffff',{box:true,boxColor:'#1d4ed8',boxStyle:'blueprint',shadow:false})],
  ['Sci-Fi',P('Orbitron',400,'#ffffff',{fill:'silver',stroke:'#1e1b4b',strokeW:4,effect:'glow',fx1:'#6366f1'})]],
 'Telugu Special':[
  ['Telugu Gold',P('Suranna',400,'#fff7cc',{fill:'goldmetal',stroke:'#3b1d00',strokeW:6,effect:'double',fx1:'#7f1d1d'})],
  ['Telugu Fire',P('Ramabhadra',400,'#fef08a',{fill:'fire',stroke:'#450a0a',strokeW:6,effect:'rings',fx1:'#f97316'})],
  ['Telugu Neon',P('Mandali',400,'#ffffff',{effect:'neon',fx1:'#22d3ee',box:true,boxColor:'#22d3ee',boxStyle:'hud'})],
  ['Telugu 3D',P('Anek Telugu',800,'#ffffff',{effect:'cartoon',fx1:'#2563eb',stroke:'#0b1437',strokeW:4})],
  ['Telugu Shadow',P('Anek Telugu',800,'#ffffff',{fill:'ocean',stroke:'#000',strokeW:5,effect:'hard',fx1:'#0b1437'})],
  ['Telugu Redbox',P('Anek Telugu',800,'#ffffff',{box:true,boxColor:'#dc2626',boxStyle:'tape'})],
  ['Telugu Punch',P('Ramabhadra',400,'#facc15',{effect:'bubble',fx1:'#dc2626',stroke:'#000000'})],
  ['Telugu Comic',P('Baloo Tammudu 2',800,'#ffffff',{fill:'sunset',stroke:'#000',strokeW:7,effect:'sticker',fx1:'#ffffff'})],
  ['Telugu Gradient',P('Anek Telugu',800,'#ffffff',{fill:'sunset',stroke:'#3b0a00',strokeW:6})],
  ['Telugu White Stroke',P('Ramabhadra',400,'#dc2626',{stroke:'#ffffff',strokeW:10,effect:'none'})],
  ['Telugu Yellow Highlight',P('Anek Telugu',800,'#111827',{box:true,boxColor:'#facc15',boxStyle:'square',shadow:false})],
  ['Telugu Festival',P('Suranna',400,'#fde68a',{fill:'goldmetal',stroke:'#7f1d1d',strokeW:6,effect:'glow',fx1:'#f59e0b'})],
  ['Telugu Breaking News',P('Anek Telugu',800,'#ffffff',{box:true,boxColor:'#b91c1c',boxStyle:'ribbon'})],
  ['Telugu Cinema',P('Sree Krushnadevaraya',400,'#ffffff',{fill:'silver',stroke:'#000',strokeW:4,effect:'long',fxSize:55})],
  ['Telugu Mass',P('Ramabhadra',400,'#ffffff',{stroke:'#000',strokeW:12,effect:'triple',fx1:'#dc2626'})]],
 'Cinematic':[
  ['Blockbuster',P('Bebas Neue',400,'#ffffff',{fill:'goldmetal',effect:'laser',fx1:'#f59e0b',fxSize:35,ls:8})],
  ['Movie Title',P('Cinzel',900,'#f5f5f4',{fill:'silver',effect:'none',ls:6})],
  ['Trailer',P('Bebas Neue',400,'#ffffff',{effect:'glow',fx1:'#f97316',fxSize:30,ls:12})],
  ['Noir',P('Playfair Display',900,'#ffffff',{effect:'hard',fx1:'#000000',fxSize:40})],
  ['Epic Gold',P('Cinzel',900,'#ffffff',{fill:'goldmetal',box:true,boxColor:'#000000',boxStyle:'full',shadow:false})],
  ['Horror Red',P('Special Elite',400,'#dc2626',{effect:'chalk',shadow:true})],
  ['Sci-Fi Film',P('Orbitron',400,'#e0f2fe',{effect:'laser',fx1:'#0ea5e9',ls:10})],
  ['Action',P('Teko',700,'#ffffff',{fill:'fire',stroke:'#000',strokeW:6,effect:'long'})],
  ['Romance',P('Pacifico',400,'#fdf2f8',{effect:'glow',fx1:'#f472b6'})]],
 'Minimal':[
  ['Clean Black',P('Inter',700,'#111827',{effect:'none',shadow:false})],
  ['Soft Grey',P('Poppins',700,'#e2e8f0',{effect:'none'})],
  ['Thin Line',P('Inter',300,'#ffffff',{effect:'hollow',strokeW:2,shadow:false})],
  ['Elegant Serif',P('Playfair Display',900,'#ffffff',{effect:'none'})],
  ['Mono Caps',P('Space Grotesk',700,'#ffffff',{effect:'none',ls:8})],
  ['Pastel',P('Fredoka',700,'#fbcfe8',{effect:'none'})],
  ['Underline Simple',P('Inter',700,'#ffffff',{box:true,boxColor:'#38bdf8',boxStyle:'underline'})],
  ['Light Box',P('Inter',700,'#0f172a',{box:true,boxColor:'#ffffff',boxStyle:'rounded',shadow:false})]],
 'Social Media':[
  ['Story Gradient',P('Poppins',900,'#ffffff',{box:true,boxColor:'#db2777',boxColor2:'#f59e0b',boxStyle:'gradient'})],
  ['Shorts Punch',P('Anton',400,'#111827',{box:true,boxColor:'#facc15',boxStyle:'ribbon',shadow:false})],
  ['Status Pop',P('Baloo Tammudu 2',800,'#ffffff',{box:true,boxColor:'#16a34a',boxStyle:'pill'})],
  ['Meme Classic',P('Anton',400,'#ffffff',{stroke:'#000',strokeW:8,effect:'none',shadow:false})],
  ['Caption Bar',P('Inter',700,'#ffffff',{box:true,boxColor:'#000000',boxStyle:'full',shadow:false})],
  ['Post Card',P('Poppins',700,'#0f172a',{box:true,boxColor:'#ffffff',boxStyle:'hardshadow',shadow:false})],
  ['Hashtag',P('Righteous',400,'#38bdf8',{effect:'glow',fx1:'#0ea5e9',fxSize:25})]],
 'Festival':[
  ['Diwali Glow',P('Suranna',400,'#fff7cc',{fill:'goldmetal',effect:'glow',fx1:'#f59e0b',stroke:'#7c2d12',strokeW:4})],
  ['Sankranti',P('Ramabhadra',400,'#ffffff',{fill:'sunset',stroke:'#7c2d12',strokeW:5,effect:'double',fx1:'#1d4ed8'})],
  ['Ugadi',P('Mandali',400,'#ecfccb',{fill:'toxic',stroke:'#14532d',strokeW:6,effect:'3d',fx1:'#365314'})],
  ['Holi Colours',P('Baloo Tammudu 2',800,'#ffffff',{fill:'rainbow',stroke:'#000',strokeW:6,effect:'sticker',fx1:'#ffffff'})],
  ['Christmas',P('Kaushan Script',400,'#ffffff',{box:true,boxColor:'#b91c1c',boxStyle:'ribbon',effect:'glow',fx1:'#fde68a',fxSize:20})],
  ['New Year',P('Cinzel',900,'#ffffff',{fill:'goldmetal',box:true,boxStyle:'glass',boxColor:'#ffffff'})],
  ['Dasara',P('Ramabhadra',400,'#fef08a',{fill:'fire',stroke:'#7f1d1d',strokeW:8,effect:'fire',fx1:'#dc2626'})],
  ['Independence Day',P('Anek Telugu',800,'#ffffff',{fill:'tricolour',stroke:'#000080',strokeW:5,effect:'none'})],
  ['Eid',P('Cinzel',900,'#ecfdf5',{fill:'goldmetal',effect:'glow',fx1:'#10b981',stroke:'#064e3b',strokeW:4})],
  ['Vinayaka Chavithi',P('Suranna',400,'#ffffff',{fill:'goldmetal',stroke:'#7c2d12',strokeW:5,effect:'rings',fx1:'#f97316'})]]
};
const RESET={color2:'',fill:'',effect:'none',box:false,boxStyle:'rounded',boxColor:'#e11d48',boxColor2:'',strokeW:0,stroke:'#000000',shadow:true,ls:0,fx1:'#22d3ee',fxSize:50};
const applyPreset=(l,s)=>{const keep=l.font,te=/[ఀ-౿]/.test(l.text||'');Object.assign(l,RESET,s);if(te&&s.font&&FONTS_EN.includes(s.font))l.font=FONTS_TE.includes(keep)?keep:'Anek Telugu';if(!s.boxColor&&s.boxStyle==='glass')l.boxColor='#ffffff'};
let PCAT='Premium';
const presetLib=()=>`<div class="dz-pcats">${Object.keys(PRESETS).map(k=>`<button class="chip ${k===PCAT?'on':''}" data-pcat="${esc(k)}">${esc(k)} <small>${PRESETS[k].length}</small></button>`).join('')}</div>
  <div class="dz-styles">${PRESETS[PCAT].map(([n],i)=>`<button class="dz-stb" data-preset="${i}" title="${esc(n)}"><canvas width="150" height="60" data-stprev="${i}"></canvas><span>${esc(n)}</span></button>`).join('')}</div>`;

const getImg=(src,redraw)=>{if(!src)return null;let r=IMG[src];if(!r){r=IMG[src]={img:null,p:new Promise(res=>{const im=new Image();im.onload=()=>{r.img=im;res(im);redraw&&redraw()};im.onerror=()=>{r.bad=true;res(null)};im.src=src})}}return r.img};
const allImgs=d=>Promise.all([d.bg.img,...d.layers.filter(l=>l.type==='image').map(l=>l.src)].filter(Boolean).map(s=>{getImg(s);return IMG[s].p}));
const uid=()=>Math.random().toString(36).slice(2,9);

let aiPrompt='',aiOut=[];
const aiPhoto=()=>{const im=D&&D.layers.find(l=>l.type==='image'&&l.src);return (STORY&&storyFacts(STORY).photo)||(im&&im.src)||''};
let D=null,SEL=null,HIST=[],FUT=[],CV=null,DRAG=null,STORY='',saved=[],unsub=null,suggestions=[];
const fmt=()=>FORMATS[D.format]||FORMATS.broll;
const commit=()=>{HIST.push(JSON.stringify(D));if(HIST.length>60)HIST.shift();FUT=[]};
const undo=()=>{if(HIST.length<2)return;FUT.push(HIST.pop());D=JSON.parse(HIST[HIST.length-1]);if(!D.layers.find(l=>l.id===SEL))SEL=null;panel();draw()};
const redo=()=>{if(!FUT.length)return;const s=FUT.pop();HIST.push(s);D=JSON.parse(s);panel();draw()};

/* ---------- drawing ---------- */
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)))};
const wrapLines=(c,text,maxW)=>{const out=[];for(const para of String(text||'').split('\n')){if(!maxW){out.push(para);continue}let cur='';for(const w of para.split(/\s+/)){const n=cur?cur+' '+w:w;if(c.measureText(n).width>maxW&&cur){out.push(cur);cur=w}else cur=n}out.push(cur)}return out};
const SCENES=[['synthwave','Retro sun grid'],['nebula','Space nebula'],['citybokeh','City lights'],['streaks','Light streaks'],['studio','Product studio'],['podium','3D podium'],['circuitglow','Glowing circuit'],['hexglow','Hex tech'],['particles','Particle wave'],['blobs','Glass blobs'],['tunnel','Tech tunnel'],['lowpoly','Low poly'],['layerwaves','Layered waves'],['topo','Topographic'],['sunburst','Comic sunburst'],['flames','Flames'],['matrixrain','Code rain'],['planet','Planet horizon'],['ribbons','Silk ribbons'],['spotlights','Stage lights'],['aurora','Aurora sky'],['goldluxe','Gold luxury'],['mountains','Mountain sunrise'],['oceansunset','Ocean sunset'],['neonskyline','Neon skyline'],['tronroom','Neon grid room'],['confetti','Confetti party'],['isocubes','3D cubes'],['radar','Radar HUD'],['newsstudio','News studio'],['galaxy','Galaxy swirl'],['lightleak','Rainbow light leak'],['fireworks','Fireworks']];
const drawScene=(c,W,H,b)=>{const R=rnd(b.seed||11),A=b.c1,B=b.c2,C=b.c3||b.c2,m=Math.min(W,H),s=b.scene;const lin=(x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,cl])=>g.addColorStop(o,cl));return g};const rad=(x,y,r0,r1,st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,cl])=>g.addColorStop(o,cl));return g};
  c.fillStyle=lin(0,0,0,H,[[0,A],[1,B]]);c.fillRect(0,0,W,H);c.save();
  if(s==='synthwave'){c.fillStyle=lin(0,0,0,H*.6,[[0,A],[1,B]]);c.fillRect(0,0,W,H*.6);const sr=m*.28;c.fillStyle=lin(0,H*.6-sr*2,0,H*.6,[[0,'#fde047'],[1,C]]);c.beginPath();c.arc(W/2,H*.6,sr,Math.PI,0);c.fill();c.fillStyle=A;for(let i=0;i<6;i++)c.fillRect(W/2-sr,H*.6-sr*.12-i*sr*.16,sr*2,sr*.035*(6-i)*.5);c.fillStyle='#0a0118';c.fillRect(0,H*.6,W,H*.4);c.strokeStyle=C;c.lineWidth=Math.max(1,m*.004);c.shadowColor=C;c.shadowBlur=m*.02;for(let i=-20;i<=20;i++){c.beginPath();c.moveTo(W/2+i*W*.02,H*.6);c.lineTo(W/2+i*W*.2,H);c.stroke()}for(let k=1;k<12;k++){const y=H*.6+H*.4*(k/12)**1.8;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}
  else if(s==='nebula'){c.fillStyle='#03010a';c.fillRect(0,0,W,H);for(let i=0;i<14;i++){const x=R()*W,y=R()*H,r=m*(.2+R()*.5),cl=[A,B,C][i%3];c.globalAlpha=.35;c.fillStyle=rad(x,y,0,r,[[0,cl],[1,cl+'00']]);c.fillRect(0,0,W,H)}c.globalAlpha=1;for(let i=0;i<W*H/1500;i++){c.fillStyle=`rgba(255,255,255,${R()})`;c.fillRect(R()*W,R()*H,R()*2.2,R()*2.2)}}
  else if(s==='citybokeh'){c.fillStyle=lin(0,0,0,H,[[0,'#050816'],[1,A]]);c.fillRect(0,0,W,H);for(let i=0;i<70;i++){const r=m*(.01+R()*.06),cl=[B,C,'#fde68a','#f472b6'][i%4];c.globalAlpha=.15+R()*.35;c.fillStyle=rad(0,0,0,r,[[0,cl],[.7,cl+'aa'],[1,cl+'00']]);c.save();c.translate(R()*W,H*.2+R()*H*.6);c.beginPath();c.arc(0,0,r,0,7);c.fill();c.restore()}c.globalAlpha=1;c.fillStyle='#02030a';let x=0;while(x<W){const w=W*(.03+R()*.06),hh=H*(.12+R()*.3);c.fillRect(x,H-hh,w,hh);x+=w}}
  else if(s==='streaks'){c.fillStyle=lin(0,0,W,H,[[0,'#020617'],[1,A]]);c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const y=R()*H*1.4-H*.2,cl=[B,C][i%2];c.strokeStyle=cl;c.globalAlpha=.25+R()*.5;c.lineWidth=m*(.002+R()*.012);c.shadowColor=cl;c.shadowBlur=m*.03;c.beginPath();c.moveTo(-W*.1,y+H*.3);c.bezierCurveTo(W*.3,y-H*.2,W*.6,y+H*.3,W*1.1,y-H*.25);c.stroke()}}
  else if(s==='studio'||s==='podium'){c.fillStyle=rad(W/2,H*.35,0,Math.hypot(W,H)*.6,[[0,C],[.45,B],[1,A]]);c.fillRect(0,0,W,H);c.fillStyle=lin(0,H*.68,0,H,[[0,'rgba(0,0,0,.25)'],[1,'rgba(0,0,0,.7)']]);c.fillRect(0,H*.68,W,H*.32);c.fillStyle=rad(W/2,H*.7,0,W*.4,[[0,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]);c.beginPath();c.ellipse(W/2,H*.7,W*.42,H*.06,0,0,7);c.fill();
    if(s==='podium'){const pw=W*.34,ph=H*.12,py=H*.66;c.fillStyle=lin(0,py,0,py+ph,[[0,'#e2e8f0'],[1,'#64748b']]);c.fillRect(W/2-pw/2,py,pw,ph);c.fillStyle='#f8fafc';c.beginPath();c.ellipse(W/2,py,pw/2,ph*.32,0,0,7);c.fill();c.fillStyle='#94a3b8';c.beginPath();c.ellipse(W/2,py+ph,pw/2,ph*.32,0,0,Math.PI);c.fill()}
    c.globalAlpha=.25;c.fillStyle=lin(W/2,0,W/2,H*.7,[[0,'#fff'],[1,'rgba(255,255,255,0)']]);c.beginPath();c.moveTo(W*.45,0);c.lineTo(W*.55,0);c.lineTo(W*.72,H*.7);c.lineTo(W*.28,H*.7);c.fill()}
  else if(s==='circuitglow'||s==='hexglow'){c.fillStyle=rad(W*.6,H*.5,0,Math.hypot(W,H)*.7,[[0,B],[1,'#020617']]);c.fillRect(0,0,W,H);c.strokeStyle=C;c.fillStyle=C;c.shadowColor=C;c.shadowBlur=m*.015;c.lineWidth=Math.max(1,m*.003);const st=m/14;
    if(s==='circuitglow'){for(let i=0;i<70;i++){let x=Math.round(R()*W/st)*st,y=Math.round(R()*H/st)*st;c.globalAlpha=.3+R()*.6;c.beginPath();c.moveTo(x,y);for(let j=0;j<5;j++){if(R()>.5)x+=st*(R()>.5?1:-1);else y+=st*(R()>.5?1:-1);c.lineTo(x,y)}c.stroke();c.beginPath();c.arc(x,y,st*.08,0,7);c.fill()}}
    else{const z=st*.8;for(let y=0,r=0;y<H+z;y+=z*1.5,r++)for(let x=(r%2)*z*.87;x<W+z;x+=z*1.73){c.globalAlpha=Math.max(.05,.9-Math.hypot(x-W*.6,y-H*.5)/Math.max(W,H)*1.6);c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;c.lineTo(x+Math.cos(a)*z*.92,y+Math.sin(a)*z*.92)}c.closePath();c.stroke()}}}
  else if(s==='particles'){c.fillStyle=lin(0,0,W,H,[[0,'#020617'],[1,A]]);c.fillRect(0,0,W,H);c.fillStyle=C;for(let k=0;k<26;k++)for(let x=0;x<=W;x+=W/90){const y=H*.45+Math.sin(x/W*6+k*.25)*H*.12+k*H*.012+Math.cos(x/W*3+k*.4)*H*.05;c.globalAlpha=.15+.6*(k/26);c.beginPath();c.arc(x,y,m*.002+k*m*.00012,0,7);c.fill()}}
  else if(s==='blobs'){c.fillStyle=A;c.fillRect(0,0,W,H);c.filter=`blur(${Math.round(m*.06)}px)`;[[.2,.3,B,.35],[.8,.25,C,.3],[.55,.85,B,.32],[.9,.8,'#f472b6',.22]].forEach(([x,y,cl,r])=>{c.fillStyle=cl;c.beginPath();c.arc(W*x,H*y,m*r,0,7);c.fill()});c.filter='none';c.fillStyle='rgba(255,255,255,.08)';rr(c,W*.08,H*.12,W*.84,H*.76,m*.05);c.fill();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.stroke()}
  else if(s==='tunnel'){c.fillStyle='#020617';c.fillRect(0,0,W,H);for(let k=18;k>0;k--){const f=k/18;c.strokeStyle=k%2?B:C;c.globalAlpha=.15+.7*(1-f);c.lineWidth=Math.max(1,m*.006*(1-f)+1);c.shadowColor=c.strokeStyle;c.shadowBlur=m*.02;rr(c,W/2-W*.5*f*f,H/2-H*.5*f*f,W*f*f,H*f*f,m*.04*f);c.stroke()}}
  else if(s==='lowpoly'){const n=10,mm=Math.round(n*H/W)+1,P=[];for(let j=0;j<=mm;j++)for(let i=0;i<=n;i++)P.push([i*W/n+(i&&i<n?(R()-.5)*W/n*.7:0),j*H/mm+(j&&j<mm?(R()-.5)*H/mm*.7:0)]);const g=(i,j)=>P[j*(n+1)+i];for(let j=0;j<mm;j++)for(let i=0;i<n;i++){[[g(i,j),g(i+1,j),g(i,j+1)],[g(i+1,j),g(i+1,j+1),g(i,j+1)]].forEach(t=>{const cx=(t[0][0]+t[1][0]+t[2][0])/3,cy=(t[0][1]+t[1][1]+t[2][1])/3,f=(cx/W+cy/H)/2+(R()-.5)*.12;c.fillStyle=f<.5?B:C;c.globalAlpha=.4+R()*.6;c.beginPath();c.moveTo(...t[0]);c.lineTo(...t[1]);c.lineTo(...t[2]);c.closePath();c.fill()})}}
  else if(s==='layerwaves'){for(let k=0;k<6;k++){c.fillStyle=[A,B,C][k%3];c.globalAlpha=.35+k*.1;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=W/60)c.lineTo(x,H*(.35+k*.11)+Math.sin(x/W*Math.PI*(2+k*.4)+k)*H*.06);c.lineTo(W,H);c.fill()}}
  else if(s==='topo'){c.strokeStyle=C;c.lineWidth=Math.max(1,m*.0025);for(let k=0;k<26;k++){c.globalAlpha=.25+(k%5===0?.4:0);c.beginPath();for(let a=0;a<=Math.PI*2+.1;a+=.08){const r=m*(.05+k*.035)*(1+.18*Math.sin(a*3+k*.3)+.1*Math.cos(a*5));c.lineTo(W*.62+Math.cos(a)*r*1.4,H*.5+Math.sin(a)*r)}c.stroke()}}
  else if(s==='sunburst'){c.fillStyle=B;c.fillRect(0,0,W,H);c.translate(W*.5,H*.5);c.fillStyle=C;for(let i=0;i<32;i+=2){c.beginPath();c.moveTo(0,0);c.arc(0,0,Math.hypot(W,H),i*Math.PI/16,(i+1)*Math.PI/16);c.fill()}c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(0,0,0,.22)';const st=m/40;for(let x=0;x<W;x+=st)for(let y=0;y<H;y+=st){const d=Math.hypot(x-W/2,y-H/2)/Math.hypot(W,H)*2;c.beginPath();c.arc(x,y,st*.45*d,0,7);c.fill()}}
  else if(s==='flames'){c.fillStyle=lin(0,0,0,H,[[0,'#0a0000'],[.6,A],[1,'#000']]);c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';for(let i=0;i<60;i++){const x=R()*W,hh=H*(.25+R()*.5),w=m*(.05+R()*.08);c.globalAlpha=.25;c.fillStyle=lin(0,H,0,H-hh,[[0,'#fde047'],[.4,'#f97316'],[1,'rgba(220,38,38,0)']]);c.beginPath();c.moveTo(x-w,H);c.quadraticCurveTo(x-w*.2,H-hh*.6,x+(R()-.5)*w,H-hh);c.quadraticCurveTo(x+w*.4,H-hh*.5,x+w,H);c.fill()}}
  else if(s==='matrixrain'){c.fillStyle='#010a03';c.fillRect(0,0,W,H);const fs=Math.round(m/32);c.font=`${fs}px VT323,monospace`;for(let x=0;x<W;x+=fs){const len=Math.floor(R()*30),y0=R()*H;for(let k=0;k<len;k++){c.fillStyle=k===len-1?'#d9f99d':C;c.globalAlpha=(k/len)*.9;c.fillText(String.fromCharCode(0x30A0+Math.floor(R()*96)),x,y0+k*fs)}}}
  else if(s==='planet'){c.fillStyle='#02010a';c.fillRect(0,0,W,H);for(let i=0;i<W*H/2500;i++){c.fillStyle=`rgba(255,255,255,${R()*.9})`;c.fillRect(R()*W,R()*H*.7,1.5,1.5)}const pr=W*.9;c.fillStyle=rad(W/2,H+pr*.75,pr*.6,pr,[[0,B],[.92,A],[1,C]]);c.beginPath();c.arc(W/2,H+pr*.75,pr,0,7);c.fill();c.shadowColor=C;c.shadowBlur=m*.08;c.strokeStyle=C;c.lineWidth=m*.006;c.beginPath();c.arc(W/2,H+pr*.75,pr,Math.PI*1.1,Math.PI*1.9);c.stroke()}
  else if(s==='ribbons'){c.fillStyle=lin(0,0,W,H,[[0,'#0b0b12'],[1,A]]);c.fillRect(0,0,W,H);for(let k=0;k<5;k++){const y=H*(.25+k*.13);c.fillStyle=lin(0,0,W,0,[[0,B+'00'],[.5,k%2?B:C],[1,C+'00']]);c.globalAlpha=.55;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(W*.3,y-H*.3,W*.6,y+H*.3,W,y-H*.1);c.lineTo(W,y-H*.1+H*.05);c.bezierCurveTo(W*.6,y+H*.36,W*.3,y-H*.24,0,y+H*.05);c.closePath();c.fill()}}
  else if(s==='spotlights'){c.fillStyle='#030308';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';[[.15,B],[.5,C],[.85,B]].forEach(([x,cl])=>{c.fillStyle=lin(W*x,0,W*x,H,[[0,cl+'cc'],[1,cl+'00']]);c.beginPath();c.moveTo(W*x-W*.02,0);c.lineTo(W*x+W*.02,0);c.lineTo(W*x+W*.22,H);c.lineTo(W*x-W*.22,H);c.fill()});c.globalCompositeOperation='source-over';c.fillStyle=lin(0,H*.8,0,H,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.8)']]);c.fillRect(0,H*.8,W,H*.2)}
  else if(s==='aurora'){c.fillStyle=lin(0,0,0,H,[[0,'#01030c'],[1,A]]);c.fillRect(0,0,W,H);for(let i=0;i<W*H/3000;i++){c.fillStyle=`rgba(255,255,255,${R()*.8})`;c.fillRect(R()*W,R()*H*.6,1.4,1.4)}c.globalCompositeOperation='lighter';c.filter=`blur(${Math.round(m*.02)}px)`;for(let k=0;k<4;k++){c.fillStyle=lin(0,H*.1,0,H*.75,[[0,(k%2?C:B)+'00'],[.5,(k%2?C:B)+'aa'],[1,(k%2?C:B)+'00']]);c.beginPath();c.moveTo(0,H*.6);for(let x=0;x<=W;x+=W/40)c.lineTo(x,H*(.25+k*.06)+Math.sin(x/W*Math.PI*2+k)*H*.12);for(let x=W;x>=0;x-=W/40)c.lineTo(x,H*(.55+k*.05)+Math.sin(x/W*Math.PI*2+k+.6)*H*.1);c.fill()}c.filter='none';c.globalCompositeOperation='source-over';c.fillStyle='#01020a';c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=W/30)c.lineTo(x,H*.86-R()*H*.07);c.lineTo(W,H);c.fill()}
  else if(s==='goldluxe'){c.fillStyle=rad(W*.5,H*.5,0,Math.hypot(W,H)*.6,[[0,'#2a1d05'],[1,'#050402']]);c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';for(let i=0;i<120;i++){const r=m*(.003+R()*.02);c.globalAlpha=.2+R()*.6;c.fillStyle=rad(0,0,0,r,[[0,'#fff7cc'],[.4,'#facc15'],[1,'rgba(250,204,21,0)']]);c.save();c.translate(R()*W,R()*H);c.beginPath();c.arc(0,0,r,0,7);c.fill();c.restore()}c.globalCompositeOperation='source-over';c.globalAlpha=.6;c.strokeStyle=lin(0,0,W,0,[[0,'rgba(250,204,21,0)'],[.5,'#facc15'],[1,'rgba(250,204,21,0)']]);c.lineWidth=m*.004;for(const y of[.18,.82]){c.beginPath();c.moveTo(0,H*y);c.lineTo(W,H*y);c.stroke()}}
  else if(s==='mountains'){c.fillStyle=lin(0,0,0,H,[[0,A],[.6,C],[1,'#fde68a']]);c.fillRect(0,0,W,H);c.fillStyle=rad(W*.5,H*.62,0,m*.25,[[0,'#fff7cc'],[1,'rgba(255,247,204,0)']]);c.fillRect(0,0,W,H);for(let k=0;k<4;k++){c.fillStyle=k===3?'#0b0b14':['#00000033','#00000055','#00000088'][k];c.beginPath();c.moveTo(0,H);let y=H*(.5+k*.1);for(let x=0;x<=W;x+=W/16){y=H*(.48+k*.11)+(R()-.5)*H*.16;c.lineTo(x,y)}c.lineTo(W,H);c.fill()}}
  else if(s==='oceansunset'){c.fillStyle=lin(0,0,0,H*.62,[[0,A],[.6,B],[1,'#fdba74']]);c.fillRect(0,0,W,H*.62);c.fillStyle='#fde68a';c.beginPath();c.arc(W*.5,H*.62,m*.14,Math.PI,0);c.fill();c.fillStyle=lin(0,H*.62,0,H,[[0,C],[1,'#020617']]);c.fillRect(0,H*.62,W,H*.38);c.fillStyle='rgba(253,230,138,.55)';for(let k=0;k<26;k++){const y=H*.63+k*H*.014,w=m*.28*(1-k/30)*(.6+R()*.6);c.fillRect(W*.5-w/2+(R()-.5)*m*.05,y,w,Math.max(1,H*.004))}}
  else if(s==='neonskyline'){c.fillStyle=lin(0,0,0,H,[[0,'#07021a'],[.7,A],[1,'#000']]);c.fillRect(0,0,W,H);c.fillStyle=rad(W*.5,H*.75,0,W*.5,[[0,C+'99'],[1,C+'00']]);c.fillRect(0,0,W,H);let x=0;while(x<W){const w=W*(.04+R()*.07),hh=H*(.2+R()*.45);c.fillStyle='#05030f';c.fillRect(x,H*.8-hh,w,hh+H*.2);c.strokeStyle=R()>.5?B:C;c.lineWidth=Math.max(1,m*.003);c.shadowColor=c.strokeStyle;c.shadowBlur=m*.015;c.strokeRect(x+2,H*.8-hh,w-4,hh);c.shadowBlur=0;c.fillStyle='rgba(253,230,138,.6)';for(let yy=H*.8-hh+m*.02;yy<H*.78;yy+=m*.03)for(let xx=x+m*.012;xx<x+w-m*.012;xx+=m*.025)if(R()>.6)c.fillRect(xx,yy,m*.008,m*.012);x+=w+W*.005}c.fillStyle='#000';c.fillRect(0,H*.8,W,H*.2)}
  else if(s==='tronroom'){c.fillStyle='#02010a';c.fillRect(0,0,W,H);c.strokeStyle=C;c.shadowColor=C;c.shadowBlur=m*.012;c.lineWidth=Math.max(1,m*.0025);const vx=W/2,vy=H/2;for(let i=-12;i<=12;i++){c.globalAlpha=.6;c.beginPath();c.moveTo(vx,vy);c.lineTo(vx+i*W*.12,H);c.moveTo(vx,vy);c.lineTo(vx+i*W*.12,0);c.stroke()}for(let k=1;k<10;k++){const f=(k/10)**1.7;c.globalAlpha=.25+.6*f;c.strokeRect(vx-W*.5*f,vy-H*.5*f,W*f,H*f)}c.globalAlpha=1;c.fillStyle=rad(vx,vy,0,m*.3,[[0,B+'aa'],[1,B+'00']]);c.fillRect(0,0,W,H)}
  else if(s==='confetti'){c.fillStyle=rad(W/2,H/2,0,Math.hypot(W,H)*.6,[[0,B],[1,A]]);c.fillRect(0,0,W,H);const cols=['#facc15','#ef4444','#22c55e','#3b82f6','#ec4899','#ffffff',C];for(let i=0;i<220;i++){c.save();c.translate(R()*W,R()*H);c.rotate(R()*7);c.fillStyle=cols[i%cols.length];c.globalAlpha=.6+R()*.4;const w=m*(.008+R()*.014);if(i%3)c.fillRect(-w,-w*.35,w*2,w*.7);else{c.beginPath();c.arc(0,0,w*.6,0,7);c.fill()}c.restore()}}
  else if(s==='isocubes'){c.fillStyle=A;c.fillRect(0,0,W,H);const z=m*.09,hw=z*.866;for(let row=-1;row*z*1.5<H+z;row++)for(let col=-1;col*hw*2<W+z;col++){const x=col*hw*2+(row%2?hw:0),y=row*z*1.5,f=R();if(f<.25)continue;const top=[[x,y-z],[x+hw,y-z/2],[x,y],[x-hw,y-z/2]],left=[[x-hw,y-z/2],[x,y],[x,y+z],[x-hw,y+z/2]],right=[[x+hw,y-z/2],[x,y],[x,y+z],[x+hw,y+z/2]];[[top,C],[left,B],[right,'#00000066']].forEach(([pts,cl])=>{c.fillStyle=cl;c.globalAlpha=.55+f*.45;c.beginPath();pts.forEach(([a,b2],k)=>k?c.lineTo(a,b2):c.moveTo(a,b2));c.closePath();c.fill()})}}
  else if(s==='radar'){c.fillStyle=rad(W*.65,H*.5,0,Math.hypot(W,H)*.6,[[0,'#06281b'],[1,'#010805']]);c.fillRect(0,0,W,H);const cx=W*.65,cy=H*.5;c.strokeStyle=C;c.lineWidth=Math.max(1,m*.002);c.globalAlpha=.5;for(let k=1;k<=6;k++){c.beginPath();c.arc(cx,cy,m*.08*k,0,7);c.stroke()}c.beginPath();c.moveTo(cx-m*.5,cy);c.lineTo(cx+m*.5,cy);c.moveTo(cx,cy-m*.5);c.lineTo(cx,cy+m*.5);c.stroke();c.globalAlpha=1;const g=c.createConicGradient?c.createConicGradient(-.6,cx,cy):null;if(g){g.addColorStop(0,C+'00');g.addColorStop(.12,C+'88');g.addColorStop(.13,C+'00');c.fillStyle=g;c.beginPath();c.arc(cx,cy,m*.48,0,7);c.fill()}c.fillStyle=C;for(let i=0;i<9;i++){c.beginPath();c.arc(cx+(R()-.5)*m*.8,cy+(R()-.5)*m*.8,m*.008,0,7);c.fill()}}
  else if(s==='newsstudio'){c.fillStyle=lin(0,0,W,H,[[0,'#0b1437'],[1,'#020617']]);c.fillRect(0,0,W,H);c.strokeStyle='rgba(148,197,255,.15)';c.lineWidth=Math.max(1,m*.002);const gx=W*.7,gy=H*.45,gr=m*.38;for(let k=-3;k<=3;k++){c.beginPath();c.ellipse(gx,gy,gr*Math.cos(k*.4),gr,0,0,7);c.stroke();c.beginPath();c.ellipse(gx,gy+k*gr*.28,gr*Math.sqrt(1-(k*.28)**2),gr*.08,0,0,7);c.stroke()}c.fillStyle=lin(0,0,W,0,[[0,'#b91c1c'],[1,'#dc2626']]);c.fillRect(0,H*.8,W,H*.09);c.fillStyle='#0b1437';c.fillRect(0,H*.89,W,H*.11);c.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++)c.fillRect(W*i/8,0,W*.002,H*.8)}
  else if(s==='galaxy'){c.fillStyle='#02010a';c.fillRect(0,0,W,H);c.translate(W*.55,H*.5);c.globalCompositeOperation='lighter';for(let i=0;i<2600;i++){const t=R()*Math.PI*6,arm=i%2?Math.PI:0,r=t*m*.03+R()*m*.04,a=t+arm;c.fillStyle=i%5?B:C;c.globalAlpha=.35*(1-r/(m*.65))+.05;c.fillRect(Math.cos(a)*r*1.5,Math.sin(a)*r*.6,1.8,1.8)}c.globalAlpha=1;c.fillStyle=rad(0,0,0,m*.12,[[0,'#fff7ed'],[1,'rgba(255,247,237,0)']]);c.fillRect(-m,-m,2*m,2*m)}
  else if(s==='lightleak'){c.fillStyle=lin(0,0,W,H,[[0,'#05060f'],[1,A]]);c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';c.filter=`blur(${Math.round(m*.05)}px)`;const cols=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#a855f7'];cols.forEach((cl,i)=>{c.globalAlpha=.32;c.fillStyle=rad(W*(.05+i*.06),H*(-.05+i*.04),0,m*(.55+i*.06),[[0,cl],[1,cl+'00']]);c.fillRect(0,0,W,H)});c.globalAlpha=.25;c.fillStyle=rad(W*.95,H*1.05,0,m*.7,[[0,C],[1,C+'00']]);c.fillRect(0,0,W,H);c.filter='none'}
  else if(s==='fireworks'){c.fillStyle=lin(0,0,0,H,[[0,'#020314'],[1,A]]);c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';for(let f=0;f<6;f++){const x=W*(.1+R()*.8),y=H*(.12+R()*.45),r=m*(.1+R()*.14),cl=['#facc15','#f472b6','#38bdf8','#4ade80',C,'#fb923c'][f];for(let i=0;i<60;i++){const a=i/60*Math.PI*2,rr2=r*(.7+R()*.3);c.strokeStyle=cl;c.globalAlpha=.7;c.lineWidth=Math.max(1,m*.003);c.beginPath();c.moveTo(x+Math.cos(a)*rr2*.3,y+Math.sin(a)*rr2*.3);c.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2);c.stroke();c.fillStyle=cl;c.beginPath();c.arc(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2,m*.003,0,7);c.fill()}}}
  c.restore()};
const drawBg=(c,W,H,b,rd)=>{
  if(b.type==='scene'){drawScene(c,W,H,b)}
  else if(b.type==='solid'){c.fillStyle=b.c1;c.fillRect(0,0,W,H)}
  else if(b.type==='radial'||b.type==='spot'){const cx=W*(b.cx??(b.type==='spot'?.5:.62)),cy=H*(b.cy??.5),g=c.createRadialGradient(cx,cy,0,cx,cy,Math.hypot(W,H)*(b.type==='spot'?.45:.7));g.addColorStop(0,b.c3||b.c2);g.addColorStop(.45,b.c2);g.addColorStop(1,b.c1);c.fillStyle=g;c.fillRect(0,0,W,H)}
  else if(b.type==='mesh'){c.fillStyle=b.c1;c.fillRect(0,0,W,H);[[.15,.2,b.c2,.75],[.85,.3,b.c3||b.c2,.7],[.6,.95,b.c2,.6],[.3,.8,b.c3||b.c2,.5]].forEach(([x,y,col,r])=>{const g=c.createRadialGradient(W*x,H*y,0,W*x,H*y,Math.max(W,H)*r);g.addColorStop(0,col+'dd');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(0,0,W,H)})}
  else if(b.type==='duo'){c.fillStyle=b.c1;c.fillRect(0,0,W/2,H);c.fillStyle=b.c3||b.c2;c.fillRect(W/2,0,W/2,H)}
  else if(b.type==='tri'){[b.c1,b.c2,b.c3||b.c2].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.moveTo(i*W/3-H*.2,H);c.lineTo((i+1)*W/3+H*.2-H*.2,H);c.lineTo((i+1)*W/3+H*.2,0);c.lineTo(i*W/3,0);c.closePath();c.fill()})}
  else if(b.type==='frame'){c.fillStyle=b.c3||b.c2;c.fillRect(0,0,W,H);const m=Math.min(W,H)*.045,g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,b.c1);g.addColorStop(1,b.c2);c.fillStyle=g;rr(c,m,m,W-2*m,H-2*m,m)
    ;c.fill()}
  else if(b.type==='split'){c.fillStyle=b.c1;c.fillRect(0,0,W,H);c.fillStyle=b.c3||b.c2;c.beginPath();c.moveTo(W*.56,0);c.lineTo(W,0);c.lineTo(W,H);c.lineTo(W*.44,H);c.closePath();c.fill()}
  else{const a=(b.angle||135)*Math.PI/180,cx=W/2,cy=H/2,r=Math.hypot(W,H)/2;const g=c.createLinearGradient(cx-Math.cos(a)*r,cy-Math.sin(a)*r,cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.addColorStop(0,b.c1);g.addColorStop(.55,b.c2);g.addColorStop(1,b.c3||b.c2);c.fillStyle=g;c.fillRect(0,0,W,H)}
  if(b.img){const im=getImg(b.img,rd);if(im){c.save();c.globalAlpha=b.type==='image'?1:.9;if(b.blur)c.filter=`blur(${b.blur}px)`;const sc=Math.max(W/im.naturalWidth,H/im.naturalHeight)*(b.zoom||1),iw=im.naturalWidth*sc,ih=im.naturalHeight*sc;c.drawImage(im,(W-iw)/2+(b.ox||0)*W,(H-ih)/2+(b.oy||0)*H,iw,ih);c.restore()}
    if(b.dim){c.fillStyle=`rgba(0,0,0,${b.dim})`;c.fillRect(0,0,W,H)}
    if(b.tint){const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,b.c1+'ee');g.addColorStop(.6,b.c1+'55');g.addColorStop(1,b.c1+'00');c.fillStyle=g;c.fillRect(0,0,W,H)}}
  const p=b.pattern;c.save();c.strokeStyle='rgba(255,255,255,.07)';c.fillStyle='rgba(255,255,255,.09)';c.lineWidth=2;const st=Math.round(W/24);
  if(p==='grid'){for(let x=0;x<=W;x+=st){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}for(let y=0;y<=H;y+=st){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}}
  if(p==='dots'){for(let x=st/2;x<W;x+=st)for(let y=st/2;y<H;y+=st){c.beginPath();c.arc(x,y,2.5,0,7);c.fill()}}
  if(p==='rays'){c.translate(W*.62,H*.5);c.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<24;i+=2){c.beginPath();c.moveTo(0,0);c.arc(0,0,Math.hypot(W,H),i*Math.PI/12,(i+1)*Math.PI/12);c.closePath();c.fill()}}
  const R=rnd(7);
  if(p==='circuit'){c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=3;c.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<40;i++){let x=Math.round(R()*24)*st,y=Math.round(R()*14)*st;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){if(R()>.5)x+=st*(R()>.5?1:-1)*2;else y+=st*(R()>.5?1:-1)*2;c.lineTo(x,y)}c.stroke();c.beginPath();c.arc(x,y,6,0,7);c.fill()}}
  if(p==='bokeh'){for(let i=0;i<34;i++){const r=st*(.4+R()*2.2);c.fillStyle=`rgba(255,255,255,${.03+R()*.09})`;c.beginPath();c.arc(R()*W,R()*H,r,0,7);c.fill()}}
  if(p==='waves'){c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.1)';for(let k=0;k<12;k++){c.beginPath();for(let x=0;x<=W;x+=10)c.lineTo(x,H*.15+k*H*.07+Math.sin(x/W*Math.PI*3+k*.5)*H*.05);c.stroke()}}
  if(p==='halftone'){for(let x=0;x<W;x+=st*.6)for(let y=0;y<H;y+=st*.6){const r=(x/W)*(y/H)*st*.32;if(r>.6){c.beginPath();c.arc(x,y,r,0,7);c.fill()}}}
  if(p==='hex'){const s=st*.9;c.strokeStyle='rgba(255,255,255,.08)';for(let y=0,r=0;y<H+s;y+=s*1.5,r++)for(let x=(r%2)*s*.87;x<W+s;x+=s*1.73){c.beginPath();for(let i=0;i<6;i++){const a=Math.PI/3*i+Math.PI/6;c.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s)}c.closePath();c.stroke()}}
  if(p==='zigzag'){c.lineWidth=4;c.strokeStyle='rgba(255,255,255,.07)';for(let y=0;y<H+st;y+=st){c.beginPath();for(let x=0,i=0;x<=W;x+=st/2,i++)c.lineTo(x,y+(i%2?st/3:0));c.stroke()}}
  if(p==='speed'){for(let i=0;i<60;i++){const y=R()*H,len=W*(.15+R()*.45),x=R()*W;c.fillStyle=`rgba(255,255,255,${.04+R()*.1})`;c.fillRect(x,y,len,2+R()*5)}}
  if(p==='spotlight'){const g=c.createLinearGradient(W/2,0,W/2,H);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(W*.42,0);c.lineTo(W*.58,0);c.lineTo(W*.85,H);c.lineTo(W*.15,H);c.closePath();c.fill()}
  if(p==='stars'){for(let i=0;i<160;i++){c.fillStyle=`rgba(255,255,255,${.2+R()*.7})`;c.beginPath();c.arc(R()*W,R()*H,R()*2.6+.4,0,7);c.fill()}}
  if(p==='sparkle'){c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<22;i++){const x=R()*W,y=R()*H,s=st*(.15+R()*.35);c.beginPath();c.moveTo(x,y-s);c.quadraticCurveTo(x,y,x+s,y);c.quadraticCurveTo(x,y,x,y+s);c.quadraticCurveTo(x,y,x-s,y);c.quadraticCurveTo(x,y,x,y-s);c.fill()}}
  if(p==='lines'){c.lineWidth=st/5;c.strokeStyle='rgba(255,255,255,.05)';for(let x=-H;x<W;x+=st){c.beginPath();c.moveTo(x,H);c.lineTo(x+H,0);c.stroke()}}
  c.restore();
  if(b.vignette){const g=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.hypot(W,H)*.6);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,0,W,H)}
};
const drawBox=(c,l,lx,ly,w,lh,i)=>{const s=l.size,p=s*.2,x=lx-p,y=ly-p*.55,W2=w+2*p,H2=lh+p*.3,col=l.boxColor||'#e11d48',st=l.boxStyle||'rounded';c.save();c.fillStyle=col;
  if(st==='gradient'){const g=c.createLinearGradient(x,0,x+W2,0);g.addColorStop(0,col);g.addColorStop(1,l.boxColor2||'#7c3aed');c.fillStyle=g;rr(c,x,y,W2,H2,s*.14);c.fill()}
  else if(st==='pill'){rr(c,x-p*.4,y,W2+p*.8,H2,H2/2);c.fill()}
  else if(st==='square'){c.fillRect(x,y,W2,H2)}
  else if(st==='slant'){const k=H2*.28;c.beginPath();c.moveTo(x+k,y);c.lineTo(x+W2+k,y);c.lineTo(x+W2-k,y+H2);c.lineTo(x-k,y+H2);c.closePath();c.fill()}
  else if(st==='ribbon'){const k=H2*.35;c.beginPath();c.moveTo(x-k,y);c.lineTo(x+W2+k,y);c.lineTo(x+W2,y+H2/2);c.lineTo(x+W2+k,y+H2);c.lineTo(x-k,y+H2);c.lineTo(x,y+H2/2);c.closePath();c.fill()}
  else if(st==='marker'){const R=rnd(13+i);c.globalAlpha=.92;c.beginPath();c.moveTo(x,y+H2*.12);for(let t=0;t<=1;t+=.05)c.lineTo(x+W2*t,y+H2*(.05+R()*.12));c.lineTo(x+W2+p*.3,y+H2*.5);for(let t=1;t>=0;t-=.05)c.lineTo(x+W2*t,y+H2*(.88+R()*.1));c.lineTo(x-p*.3,y+H2*.5);c.closePath();c.fill()}
  else if(st==='underline'){c.fillRect(lx,ly+lh*.82,w,Math.max(4,s*.12))}
  else if(st==='outline'){c.lineWidth=Math.max(3,s*.06);c.strokeStyle=col;rr(c,x,y,W2,H2,s*.14);c.stroke()}
  else if(st==='glass'){c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=s*.3;c.fillStyle='rgba(255,255,255,.16)';rr(c,x,y,W2,H2,s*.22);c.fill();c.shadowColor='transparent';c.lineWidth=Math.max(2,s*.03);c.strokeStyle='rgba(255,255,255,.55)';c.stroke();const g=c.createLinearGradient(0,y,0,y+H2);g.addColorStop(0,'rgba(255,255,255,.25)');g.addColorStop(.5,'rgba(255,255,255,0)');c.fillStyle=g;rr(c,x,y,W2,H2*.5,s*.22);c.fill()}
  else if(st==='torn'){const R=rnd(29+i);c.beginPath();c.moveTo(x,y);for(let t=0;t<=1.001;t+=.04)c.lineTo(x+W2*t,y+(R()-.5)*s*.18);for(let t=1;t>=-.001;t-=.04)c.lineTo(x+W2*t,y+H2+(R()-.5)*s*.18);c.closePath();c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=s*.12;c.shadowOffsetY=s*.05;c.fill()}
  else if(st==='hud'){c.fillStyle=col+'26';c.fillRect(x,y,W2,H2);c.strokeStyle=col;c.lineWidth=Math.max(3,s*.05);const k=Math.min(W2,H2)*.32;[[x,y,1,1],[x+W2,y,-1,1],[x,y+H2,1,-1],[x+W2,y+H2,-1,-1]].forEach(([a,b,dx,dy])=>{c.beginPath();c.moveTo(a,b+dy*k);c.lineTo(a,b);c.lineTo(a+dx*k,b);c.stroke()})}
  else if(st==='blueprint'){c.fillStyle=col;c.fillRect(x,y,W2,H2);c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=1;const g=s*.25;for(let a=x;a<x+W2;a+=g){c.beginPath();c.moveTo(a,y);c.lineTo(a,y+H2);c.stroke()}for(let b=y;b<y+H2;b+=g){c.beginPath();c.moveTo(x,b);c.lineTo(x+W2,b);c.stroke()}c.strokeStyle='#fff';c.lineWidth=Math.max(2,s*.03);c.strokeRect(x,y,W2,H2)}
  else if(st==='glowborder'){c.shadowColor=col;c.shadowBlur=s*.4;c.strokeStyle=col;c.lineWidth=Math.max(3,s*.06);rr(c,x,y,W2,H2,s*.18);c.stroke();c.stroke()}
  else if(st==='burst'){c.save();c.translate(x+W2/2,y+H2/2);c.scale(1,(H2*1.9)/(W2*1.25));star(c,18,W2*.68,W2*.55);c.fill();c.lineWidth=W2*.02;c.strokeStyle='#000';c.stroke();c.restore()}
  else if(st==='brush'){const R=rnd(41+i);c.beginPath();c.moveTo(x-p*.6,y+H2*.2);for(let t=0;t<=1;t+=.04)c.lineTo(x+W2*t,y+H2*(R()*.18));c.lineTo(x+W2+p*.9,y+H2*.35);c.lineTo(x+W2+p*.4,y+H2*.7);for(let t=1;t>=0;t-=.04)c.lineTo(x+W2*t,y+H2*(.86+R()*.16));c.lineTo(x-p*.9,y+H2*.8);c.closePath();c.fill()}
  else if(st==='newspaper'){c.fillStyle=col;c.fillRect(x,y,W2,H2);c.fillStyle='#111';const t=Math.max(2,s*.035);c.fillRect(x,y,W2,t);c.fillRect(x,y+t*2,W2,t*.5);c.fillRect(x,y+H2-t,W2,t);c.fillRect(x,y+H2-t*2.5,W2,t*.5)}
  else if(st==='tape'){c.translate(x+W2/2,y+H2/2);c.rotate(-.03);c.globalAlpha=.85;c.beginPath();const a=W2/2+p*.3,b=H2/2;c.moveTo(-a,-b);for(let k=0;k<6;k++)c.lineTo(-a+(k%2?p*.2:0),-b+H2*k/5);c.lineTo(a,b);for(let k=0;k<6;k++)c.lineTo(a-(k%2?p*.2:0),b-H2*k/5);c.closePath();c.fill()}
  else if(st==='watercolor'){const R=rnd(53+i);c.globalAlpha=.42;c.shadowColor=col;c.shadowBlur=s*.25;for(let k=0;k<6;k++){c.beginPath();c.ellipse(x+W2*(.15+R()*.7),y+H2*(.35+R()*.3),W2*(.25+R()*.2),H2*(.45+R()*.2),0,0,7);c.fill()}}
  else if(st==='circuit'){c.strokeStyle=col;c.fillStyle=col;c.lineWidth=Math.max(2,s*.035);rr(c,x,y,W2,H2,s*.06);c.stroke();[[x,y+H2*.5,-1],[x+W2,y+H2*.5,1]].forEach(([a,b,d])=>{c.beginPath();c.moveTo(a,b);c.lineTo(a+d*s*.3,b);c.lineTo(a+d*s*.45,b-s*.15);c.stroke();c.beginPath();c.arc(a+d*s*.45,b-s*.15,s*.06,0,7);c.fill()});c.fillStyle=col+'1f';rr(c,x,y,W2,H2,s*.06);c.fill()}
  else if(st==='hardshadow'){c.fillStyle='#000';rr(c,x+s*.1,y+s*.1,W2,H2,s*.08);c.fill();c.fillStyle=col;rr(c,x,y,W2,H2,s*.08);c.fill()}
  else{rr(c,x,y,W2,H2,s*.14);c.fill()}
  c.restore()};
const drawText=(c,l)=>{
  c.save();c.font=`${l.weight||700} ${l.size}px "${l.font}","Noto Sans Telugu",sans-serif`;c.textBaseline='top';try{c.letterSpacing=(l.ls||0)+'px'}catch{}
  const lines=wrapLines(c,l.text,l.maxW||0),lh=l.size*(l.lineH||1.15),ws=lines.map(t=>c.measureText(t).width),bw=Math.max(1,...ws),bh=lines.length*lh;
  const left=l.align==='left'?l.x:l.align==='right'?l.x-bw:l.x-bw/2;l._box={x:left,y:l.y,w:bw,h:bh};
  c.translate(left+bw/2,l.y+bh/2);c.rotate((l.rot||0)*Math.PI/180);c.translate(-(left+bw/2),-(l.y+bh/2));
  const fx=l.effect||'none',fc=l.fx1||'#22d3ee',st=(l.fxSize??50)/50;
  if(l.box&&l.boxStyle==='full'){const p=l.size*.35;c.save();c.fillStyle=l.boxColor||'#e11d48';rr(c,left-p,l.y-p*.6,bw+2*p,bh+p*.9,l.size*.2);c.fill();c.restore()}
  lines.forEach((t,i)=>{const w=ws[i],lx=l.align==='left'?l.x:l.align==='right'?l.x-w:l.x-w/2,ly=l.y+i*lh;
    if(l.box&&l.boxStyle!=='full')drawBox(c,l,lx,ly,w,lh,i);
    c.lineJoin='round';c.miterLimit=2;
    if(fx==='hard'){c.fillStyle=fc;c.fillText(t,lx+l.size*.07*st,ly+l.size*.07*st)}
    if(fx==='retro'){c.fillStyle=fc;c.fillText(t,lx+l.size*.09*st,ly+l.size*.09*st);c.fillStyle=l.stroke&&l.stroke!=='#000000'?l.stroke:'#22d3ee';c.fillText(t,lx+l.size*.045*st,ly+l.size*.045*st)}
    if(fx==='glitch'){c.save();c.globalAlpha=.9;c.fillStyle='#00e5ff';c.fillText(t,lx-l.size*.035*st,ly);c.fillStyle='#ff2bd6';c.fillText(t,lx+l.size*.035*st,ly+l.size*.01);c.restore()}
    if(fx==='emboss'){c.fillStyle='rgba(255,255,255,.7)';c.fillText(t,lx-l.size*.025,ly-l.size*.025);c.fillStyle='rgba(0,0,0,.65)';c.fillText(t,lx+l.size*.03,ly+l.size*.03)}
    if(fx==='triple'){c.lineWidth=(l.strokeW||6)*2+l.size*.32*st;c.strokeStyle=fc;c.strokeText(t,lx,ly);c.lineWidth=(l.strokeW||6)*2+l.size*.16*st;c.strokeStyle='#ffffff';c.strokeText(t,lx,ly)}
    if(fx==='fire'){c.save();c.shadowColor=fc;c.shadowBlur=l.size*.55*st;c.fillStyle='#f97316';c.fillText(t,lx,ly-l.size*.02);c.shadowColor='#dc2626';c.shadowBlur=l.size*.25;c.fillText(t,lx,ly);c.restore()}
    if(fx==='rings'){c.save();for(let k=4;k>=1;k--){c.globalAlpha=.18+.16*(4-k);c.lineWidth=(l.strokeW||4)*2+l.size*.09*k*st;c.strokeStyle=fc;c.strokeText(t,lx,ly)}c.restore()}
    if(fx==='laser'){c.save();c.shadowColor=fc;c.shadowBlur=l.size*.6*st;c.lineWidth=Math.max(2,l.size*.04);c.strokeStyle=fc;c.strokeText(t,lx,ly);c.strokeText(t,lx,ly);c.restore()}
    if(fx==='paper'){[3,2,1].forEach((k,j)=>{c.fillStyle=['#00000055',fc,l.stroke||'#ffffff'][j];c.fillText(t,lx+l.size*.035*k*st,ly+l.size*.035*k*st)})}
    if(fx==='cartoon'){const dep=Math.max(2,Math.round(l.size*.08*st));c.lineWidth=(l.strokeW||6)*2+l.size*.12;c.strokeStyle=l.stroke||'#000';for(let d=dep;d>=0;d-=2)c.strokeText(t,lx+d*.4,ly+d);c.fillStyle=fc;for(let d=dep;d>0;d--)c.fillText(t,lx+d*.4,ly+d)}
    if(fx==='bubble'){c.lineWidth=l.size*.34*st+(l.strokeW||0)*2;c.strokeStyle=l.stroke||'#ffffff';c.strokeText(t,lx,ly);c.lineWidth=l.size*.18*st;c.strokeStyle=fc;c.strokeText(t,lx,ly)}
    if(fx==='pixel'||fx==='chalk'||fx==='sketch'){const k=fx==='pixel'?Math.max(3,l.size/13):1,o=document.createElement('canvas');o.width=Math.ceil((w+l.size)/k);o.height=Math.ceil(lh*1.3/k);const x=o.getContext('2d');x.font=`${l.weight||700} ${l.size/k}px "${l.font}","Noto Sans Telugu",sans-serif`;x.textBaseline='top';const ox=l.size*.5/k;
      if(fx==='sketch'){x.lineWidth=Math.max(1,l.size*.018);x.strokeStyle=l.color||'#fff';const R=rnd(71+i);for(let j=0;j<3;j++)x.strokeText(t,ox+(R()-.5)*l.size*.03,(R()-.5)*l.size*.03);x.globalAlpha=.18;x.fillStyle=l.color||'#fff';x.fillText(t,ox,0)}
      else{if(l.strokeW){x.lineJoin='round';x.lineWidth=l.strokeW*2/k;x.strokeStyle=l.stroke||'#000';x.strokeText(t,ox,0)}x.fillStyle=l.color||'#fff';x.fillText(t,ox,0)}
      if(fx==='chalk'){x.globalCompositeOperation='destination-out';const R=rnd(97+i);for(let j=0;j<o.width*o.height/40;j++){x.fillStyle=`rgba(0,0,0,${.3+R()*.7})`;x.fillRect(R()*o.width,R()*o.height,1+R()*2.5,1+R()*1.5)}}
      c.save();c.shadowColor='transparent';c.imageSmoothingEnabled=fx!=='pixel';if(l.shadow){c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=l.size*.12;c.shadowOffsetY=l.size*.05}c.drawImage(o,lx-ox*k,ly,o.width*k,o.height*k);c.restore();return}
    if(fx==='long'){c.fillStyle='rgba(0,0,0,.22)';for(let d=2;d<l.size*.45*st;d+=2)c.fillText(t,lx+d,ly+d)}
    if(fx==='3d'){const dep=Math.max(2,Math.round(l.size*.1*st));c.fillStyle=fc;for(let d=dep;d>0;d--)c.fillText(t,lx+d,ly+d);if(l.strokeW){c.lineWidth=l.strokeW*2;c.strokeStyle=l.stroke||'#000';c.strokeText(t,lx+dep,ly+dep)}}
    if(fx==='sticker'){c.save();c.lineWidth=l.size*.24*st+(l.strokeW||0)*2;c.strokeStyle=fc;c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=l.size*.16;c.shadowOffsetY=l.size*.07;c.strokeText(t,lx,ly);c.restore()}
    if(fx==='double'){c.lineWidth=(l.strokeW||6)*2+l.size*.16*st;c.strokeStyle=fc;c.strokeText(t,lx,ly)}
    if(fx==='glow'||fx==='neon'){c.save();c.shadowColor=fc;c.shadowBlur=l.size*.5*st;c.fillStyle=fc;c.fillText(t,lx,ly);c.fillText(t,lx,ly);c.restore()}
    if(fx==='neon'){c.save();c.lineWidth=Math.max(2,l.size*.05);c.strokeStyle=fc;c.shadowColor=fc;c.shadowBlur=l.size*.25;c.strokeText(t,lx,ly);c.restore()}
    if(l.shadow&&fx!=='sticker'&&fx!=='long'){c.shadowColor='rgba(0,0,0,.65)';c.shadowBlur=l.size*.18;c.shadowOffsetY=l.size*.07}
    if(l.strokeW){c.lineJoin='round';c.miterLimit=2;c.lineWidth=l.strokeW*2;c.strokeStyle=l.stroke||'#000';c.strokeText(t,lx,ly);c.shadowColor='transparent'}
    let fill=l.color||'#fff';if(l.color2){const g=c.createLinearGradient(0,ly,0,ly+l.size);g.addColorStop(0,l.color);g.addColorStop(1,l.color2);fill=g}
    if(l.fill&&FILLS[l.fill]){const hz=l.fill==='rainbow';const g=hz?c.createLinearGradient(lx,0,lx+w,0):c.createLinearGradient(0,ly+l.size*.08,0,ly+l.size*.95);FILLS[l.fill].forEach(([o,cl])=>g.addColorStop(o,cl));fill=g}
    if(fx==='laser'){c.shadowColor=fc;c.shadowBlur=l.size*.25}
    if(fx==='chrome'){const g=c.createLinearGradient(0,ly,0,ly+l.size);[['0','#ffffff'],['.35','#cbd5e1'],['.5','#475569'],['.55','#f8fafc'],['1','#94a3b8']].forEach(([o,cl])=>g.addColorStop(+o,cl));fill=g}
    if(fx==='hollow'){c.shadowColor='transparent';c.lineWidth=Math.max(2,l.strokeW||l.size*.035);c.strokeStyle=l.color||'#fff';c.strokeText(t,lx,ly);return}
    c.fillStyle=fill;c.fillText(t,lx,ly);c.shadowColor='transparent'});
  c.restore()};
const SIL=new Map();
const silhouette=(im,w,h,col,pad)=>{const k=im.src+'|'+Math.round(w)+'|'+Math.round(h)+'|'+col+'|'+pad;let s=SIL.get(k);if(s)return s;s=document.createElement('canvas');s.width=Math.ceil(w+pad*2);s.height=Math.ceil(h+pad*2);const x=s.getContext('2d');
  const n=pad>0?24:1;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;x.drawImage(im,pad+Math.cos(a)*pad,pad+Math.sin(a)*pad,w,h)}if(pad>0){x.drawImage(im,pad,pad,w,h)}x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,s.width,s.height);if(SIL.size>40)SIL.delete(SIL.keys().next().value);SIL.set(k,s);return s};
const drawCutout=(c,l,im,w,h)=>{const f=[FILT[l.filter]||'',(l.bright||100)!==100?`brightness(${l.bright}%)`:'',(l.contrast||100)!==100?`contrast(${l.contrast}%)`:'',(l.sat??100)!==100?`saturate(${l.sat}%)`:'',l.blurI?`blur(${l.blurI}px)`:''].join(' ').trim();
  const ow=l.outlineW||0,base=ow?silhouette(im,w,h,l.outlineColor||'#ffffff',ow):null;
  if(l.glowC){c.save();c.shadowColor=l.glowC;c.shadowBlur=w*(.06+(l.glowS??50)/500);const g=base||silhouette(im,w,h,l.glowC,0);c.drawImage(g,-w/2-(ow||0),-h/2-(ow||0));c.drawImage(g,-w/2-(ow||0),-h/2-(ow||0));c.restore()}
  if(l.shadow){c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=w*.05;c.shadowOffsetY=w*.025;c.shadowOffsetX=w*.01;if(base)c.drawImage(base,-w/2-ow,-h/2-ow);else c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
  else if(base)c.drawImage(base,-w/2-ow,-h/2-ow);
  if(l.rimC){c.save();const r=silhouette(im,w,h,l.rimC,0);c.globalAlpha=.85;c.drawImage(r,-w/2-w*.008,-h/2-h*.006);c.restore()}
  c.save();if(f)c.filter=f;c.drawImage(im,-w/2,-h/2,w,h);c.restore()};
const drawImage=(c,l,rd)=>{const im=getImg(l.src,rd);const w=l.w,h=l.shape==='circle'?w:(im?w*im.naturalHeight/im.naturalWidth:w*.6);l._box={x:l.x-w/2,y:l.y-h/2,w,h};
  if(l.shape==='cutout'&&im){c.save();c.globalAlpha=l.opacity??1;c.translate(l.x,l.y);c.rotate((l.rot||0)*Math.PI/180);if(l.flip)c.scale(-1,1);drawCutout(c,l,im,w,h);c.restore();return}
  c.save();c.globalAlpha=l.opacity??1;c.translate(l.x,l.y);c.rotate((l.rot||0)*Math.PI/180);if(l.flip)c.scale(-1,1);
  const r=l.shape==='circle'?Math.min(w,h)/2:(l.radius||0);
  if(l.shadow){c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=w*.08;c.shadowOffsetY=w*.04;rr(c,-w/2,-h/2,w,h,r);c.fillStyle=l.borderW?(l.borderColor||'#fff'):'rgba(0,0,0,.01)';c.fill();c.restore()}
  if(l.glowC){c.save();c.shadowColor=l.glowC;c.shadowBlur=w*.14;rr(c,-w/2,-h/2,w,h,r);c.fillStyle=l.glowC;c.fill();c.restore()}
  c.save();rr(c,-w/2,-h/2,w,h,r);c.clip();if(im){const f=[FILT[l.filter]||'',(l.bright||100)!==100?`brightness(${l.bright}%)`:'',(l.contrast||100)!==100?`contrast(${l.contrast}%)`:'',(l.sat??100)!==100?`saturate(${l.sat}%)`:'',l.blurI?`blur(${l.blurI}px)`:''].join(' ').trim();if(f)c.filter=f;if(l.shape==='circle'){const sc=Math.max(w/im.naturalWidth,h/im.naturalHeight);c.drawImage(im,-im.naturalWidth*sc/2,-im.naturalHeight*sc/2,im.naturalWidth*sc,im.naturalHeight*sc)}else c.drawImage(im,-w/2,-h/2,w,h)}else{c.fillStyle='rgba(255,255,255,.15)';c.fillRect(-w/2,-h/2,w,h)}c.restore();
  if(l.borderW){c.lineWidth=l.borderW;c.strokeStyle=l.borderColor||'#fff';rr(c,-w/2,-h/2,w,h,r);c.stroke()}
  c.restore()};
const drawShape=(c,l)=>{const w=l.w,h=l.h||l.w;l._box={x:l.x-w/2,y:l.y-h/2,w,h};c.save();c.translate(l.x,l.y);c.rotate((l.rot||0)*Math.PI/180);c.fillStyle=l.color;c.strokeStyle=l.color;
  if(l.shadow){c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=w*.06;c.shadowOffsetY=w*.03}
  if(l.kind==='arrow'){c.beginPath();c.moveTo(-w/2,-h*.18);c.lineTo(w*.12,-h*.18);c.lineTo(w*.12,-h/2);c.lineTo(w/2,0);c.lineTo(w*.12,h/2);c.lineTo(w*.12,h*.18);c.lineTo(-w/2,h*.18);c.closePath();c.fill();if(l.outline){c.lineWidth=w*.03;c.strokeStyle=l.outline;c.stroke()}}
  else if(l.kind==='ring'){c.lineWidth=Math.max(6,w*.07);c.beginPath();c.ellipse(0,0,w/2-c.lineWidth/2,h/2-c.lineWidth/2,0,0,7);c.stroke()}
  else if(l.kind==='burst'){c.beginPath();for(let i=0;i<32;i++){const a=i*Math.PI/16,r=i%2?w*.38:w/2;c.lineTo(Math.cos(a)*r,Math.sin(a)*r*h/w)}c.closePath();c.fill()}
  else if(l.kind==='circle'){c.beginPath();c.ellipse(0,0,w/2,h/2,0,0,7);c.fill()}
  else{rr(c,-w/2,-h/2,w,h,l.radius??h*.2);c.fill()}
  c.restore()};
const star=(c,n,R,r)=>{c.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r:R;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath()};
const pill=(c,w,h,txt,bg,fg,font)=>{rr(c,-w/2,-h/2,w,h,h/2);c.fillStyle=bg;c.fill();c.fillStyle=fg;c.font=font||`800 ${h*.46}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,0,h*.03)};
const bellP=(c,s,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(-s*.42,s*.25);c.quadraticCurveTo(-s*.36,-s*.42,0,-s*.42);c.quadraticCurveTo(s*.36,-s*.42,s*.42,s*.25);c.lineTo(s*.5,s*.33);c.lineTo(-s*.5,s*.33);c.closePath();c.fill();c.beginPath();c.arc(0,s*.42,s*.12,0,7);c.fill();c.beginPath();c.arc(0,-s*.48,s*.07,0,7);c.fill()};
const SYM={
 subscribe:[2.8,(c,w,l)=>{const h=w/2.8;pill(c,w,h,'',l.color||'#dc2626','#fff');c.save();c.translate(-w/2+h*.55,0);bellP(c,h*.62,'#fff');c.restore();c.fillStyle='#fff';c.font=`800 ${h*.4}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l.text||'SUBSCRIBE',h*.28,h*.03)}],
 subscribed:[2.8,(c,w,l)=>{const h=w/2.8;pill(c,w,h,'',l.color||'#475569','#fff');c.fillStyle='#fff';c.font=`800 ${h*.38}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('✓ SUBSCRIBED',0,h*.03)}],
 bell:[1,(c,w,l)=>bellP(c,w*.9,l.color||'#facc15')],
 like:[1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#2563eb';rr(c,-s*.95,-s*.05,s*.4,s*.95,s*.08);c.fill();c.beginPath();c.moveTo(-s*.45,-s*.05);c.lineTo(-s*.1,-s*.75);c.quadraticCurveTo(s*.1,-s*.95,s*.12,-s*.6);c.lineTo(s*.05,-s*.2);c.lineTo(s*.75,-s*.2);c.quadraticCurveTo(s*.98,-s*.18,s*.9,s*.1);c.lineTo(s*.7,s*.8);c.quadraticCurveTo(s*.65,s*.9,s*.5,s*.9);c.lineTo(-s*.45,s*.9);c.closePath();c.fill()}],
 heart:[1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#e11d48';c.beginPath();c.moveTo(0,s*.85);c.bezierCurveTo(-s*1.3,-s*.1,-s*.55,-s*1.05,0,-s*.4);c.bezierCurveTo(s*.55,-s*1.05,s*1.3,-s*.1,0,s*.85);c.fill()}],
 fire:[.8,(c,w,l)=>{const s=w/2,h=s*1.25;const g=c.createLinearGradient(0,h,0,-h);g.addColorStop(0,'#dc2626');g.addColorStop(.5,'#f97316');g.addColorStop(1,'#fde047');c.fillStyle=g;c.beginPath();c.moveTo(0,h);c.bezierCurveTo(-s*1.1,h*.9,-s*1.05,-h*.05,-s*.35,-h*.45);c.bezierCurveTo(-s*.3,-h*.1,-s*.05,-h*.05,0,-h*.2);c.bezierCurveTo(s*.05,-h*.6,-s*.05,-h*.85,s*.2,-h);c.bezierCurveTo(s*.5,-h*.6,s*1.15,-h*.2,s*.95,h*.35);c.bezierCurveTo(s*.85,h*.8,s*.45,h,0,h);c.fill();c.fillStyle='#fef9c3';c.beginPath();c.moveTo(0,h*.92);c.bezierCurveTo(-s*.5,h*.85,-s*.45,h*.2,0,-h*.05);c.bezierCurveTo(s*.45,h*.25,s*.5,h*.85,0,h*.92);c.fill()}],
 flash:[.65,(c,w,l)=>{const s=w/2,h=s*1.55;c.fillStyle=l.color||'#facc15';c.beginPath();c.moveTo(s*.35,-h);c.lineTo(-s*.9,h*.12);c.lineTo(-s*.05,h*.12);c.lineTo(-s*.4,h);c.lineTo(s*.9,-h*.18);c.lineTo(s*.05,-h*.18);c.closePath();c.fill();c.lineWidth=w*.04;c.strokeStyle='#78350f';c.stroke()}],
 star:[1,(c,w,l)=>{star(c,5,w/2,w/4.6);c.fillStyle=l.color||'#facc15';c.fill()}],
 check:[1,(c,w,l)=>{c.fillStyle=l.color||'#16a34a';c.beginPath();c.arc(0,0,w/2,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=w*.12;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-w*.22,0);c.lineTo(-w*.05,w*.17);c.lineTo(w*.24,-w*.16);c.stroke()}],
 cross:[1,(c,w,l)=>{c.fillStyle=l.color||'#dc2626';c.beginPath();c.arc(0,0,w/2,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=w*.12;c.lineCap='round';c.beginPath();c.moveTo(-w*.18,-w*.18);c.lineTo(w*.18,w*.18);c.moveTo(w*.18,-w*.18);c.lineTo(-w*.18,w*.18);c.stroke()}],
 play:[1,(c,w,l)=>{c.fillStyle=l.color||'#ffffff';c.beginPath();c.arc(0,0,w/2,0,7);c.fill();c.fillStyle=l.color2||'#111827';c.beginPath();c.moveTo(-w*.12,-w*.2);c.lineTo(w*.24,0);c.lineTo(-w*.12,w*.2);c.closePath();c.fill()}],
 warning:[1.1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#facc15';c.beginPath();c.moveTo(0,-s*.85);c.lineTo(s,s*.75);c.lineTo(-s,s*.75);c.closePath();c.lineJoin='round';c.lineWidth=w*.08;c.strokeStyle=l.color||'#facc15';c.stroke();c.fill();c.fillStyle='#111';c.font=`900 ${w*.55}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('!',0,s*.18)}],
 question:[1,(c,w,l)=>{c.fillStyle=l.color||'#2563eb';c.beginPath();c.arc(0,0,w/2,0,7);c.fill();c.fillStyle='#fff';c.font=`900 ${w*.62}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('?',0,w*.04)}],
 exclaim:[.5,(c,w,l)=>{c.fillStyle=l.color||'#dc2626';c.font=`900 ${w*2}px Anton,Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=w*.12;c.strokeStyle='#fff';c.lineJoin='round';c.strokeText('!',0,0);c.fillText('!',0,0)}],
 crown:[1.3,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#facc15';c.beginPath();c.moveTo(-s,s*.5);c.lineTo(-s,-s*.35);c.lineTo(-s*.5,s*.05);c.lineTo(0,-s*.55);c.lineTo(s*.5,s*.05);c.lineTo(s,-s*.35);c.lineTo(s,s*.5);c.closePath();c.fill();[-s,0,s].forEach((x,i)=>{c.beginPath();c.arc(x,i===1?-s*.6:-s*.4,s*.1,0,7);c.fill()});c.fillStyle='#dc2626';c.beginPath();c.arc(0,s*.18,s*.1,0,7);c.fill()}],
 trophy:[1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#facc15';c.beginPath();c.moveTo(-s*.55,-s*.7);c.lineTo(s*.55,-s*.7);c.quadraticCurveTo(s*.55,s*.2,0,s*.25);c.quadraticCurveTo(-s*.55,s*.2,-s*.55,-s*.7);c.fill();c.lineWidth=s*.12;c.strokeStyle=c.fillStyle;c.beginPath();c.arc(-s*.55,-s*.35,s*.25,Math.PI/2,Math.PI*1.5);c.moveTo(s*.55,-s*.6);c.arc(s*.55,-s*.35,s*.25,-Math.PI/2,Math.PI/2);c.stroke();c.fillRect(-s*.1,s*.2,s*.2,s*.35);rr(c,-s*.4,s*.55,s*.8,s*.2,s*.05);c.fill()}],
 newbadge:[1,(c,w,l)=>{star(c,16,w/2,w*.4);c.fillStyle=l.color||'#dc2626';c.fill();c.fillStyle='#fff';c.font=`900 ${w*.26}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l.text||'NEW',0,w*.02)}],
 sale:[1,(c,w,l)=>{star(c,16,w/2,w*.4);c.fillStyle=l.color||'#16a34a';c.fill();c.fillStyle='#fff';c.font=`900 ${w*.22}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l.text||'SALE',0,w*.02)}],
 live:[2.4,(c,w,l)=>{const h=w/2.4;pill(c,w,h,'',l.color||'#dc2626','#fff');c.fillStyle='#fff';c.beginPath();c.arc(-w*.26,0,h*.16,0,7);c.fill();c.font=`900 ${h*.48}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('LIVE',w*.08,h*.03)}],
 tag5g:[1.6,(c,w,l)=>{const h=w/1.6;rr(c,-w/2,-h/2,w,h,h*.2);c.fillStyle=l.color||'#7c3aed';c.fill();c.fillStyle='#fff';c.font=`900 ${h*.6}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l.text||'5G',0,h*.04)}],
 tag4k:[1.6,(c,w,l)=>{const h=w/1.6;rr(c,-w/2,-h/2,w,h,h*.2);c.fillStyle=l.color||'#0f172a';c.fill();c.lineWidth=h*.06;c.strokeStyle='#facc15';c.stroke();c.fillStyle='#facc15';c.font=`900 ${h*.56}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l.text||'4K',0,h*.04)}],
 vs:[1,(c,w,l)=>{star(c,12,w/2,w*.38);c.fillStyle=l.color||'#facc15';c.fill();c.fillStyle='#111827';c.font=`400 ${w*.4}px Anton,Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('VS',0,w*.03)}],
 curvearrow:[1.4,(c,w,l)=>{const s=w/2;c.strokeStyle=l.color||'#facc15';c.lineWidth=w*.08;c.lineCap='round';c.beginPath();c.moveTo(-s,s*.5);c.quadraticCurveTo(-s*.2,-s*.7,s*.7,-s*.15);c.stroke();c.fillStyle=c.strokeStyle;c.beginPath();c.moveTo(s,0);c.lineTo(s*.45,s*.12);c.lineTo(s*.72,-s*.42);c.closePath();c.fill()}],
 share:[1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#22c55e';c.beginPath();c.arc(0,0,s,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(s*.55,-s*.1);c.lineTo(0,-s*.55);c.lineTo(0,-s*.3);c.quadraticCurveTo(-s*.6,-s*.25,-s*.55,s*.5);c.quadraticCurveTo(-s*.3,s*.05,0,s*.08);c.lineTo(0,s*.35);c.closePath();c.fill()}],
 comment:[1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#0ea5e9';rr(c,-s,-s*.75,w,s*1.3,s*.3);c.fill();c.beginPath();c.moveTo(-s*.4,s*.5);c.lineTo(-s*.55,s);c.lineTo(0,s*.5);c.fill();c.fillStyle='#fff';[-.45,0,.45].forEach(x=>{c.beginPath();c.arc(x*s,-s*.1,s*.12,0,7);c.fill()})}],
 eye:[1.5,(c,w,l)=>{const s=w/2;c.fillStyle='#fff';c.beginPath();c.moveTo(-s,0);c.quadraticCurveTo(0,-s*.9,s,0);c.quadraticCurveTo(0,s*.9,-s,0);c.fill();c.fillStyle=l.color||'#2563eb';c.beginPath();c.arc(0,0,s*.32,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(0,0,s*.14,0,7);c.fill()}],
 gift:[1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#e11d48';c.fillRect(-s*.85,-s*.2,s*1.7,s*1.1);c.fillRect(-s,-s*.5,s*2,s*.35);c.fillStyle='#facc15';c.fillRect(-s*.12,-s*.5,s*.24,s*1.4);c.lineWidth=s*.12;c.strokeStyle='#facc15';c.beginPath();c.ellipse(-s*.3,-s*.7,s*.3,s*.18,.3,0,7);c.ellipse(s*.3,-s*.7,s*.3,s*.18,-.3,0,7);c.stroke()}],
 cart:[1.2,(c,w,l)=>{const s=w/2;c.strokeStyle=l.color||'#f97316';c.lineWidth=s*.12;c.lineJoin='round';c.beginPath();c.moveTo(-s,-s*.6);c.lineTo(-s*.65,-s*.6);c.lineTo(-s*.4,s*.3);c.lineTo(s*.7,s*.3);c.lineTo(s*.9,-s*.35);c.lineTo(-s*.55,-s*.35);c.stroke();c.fillStyle=c.strokeStyle;[-s*.3,s*.55].forEach(x=>{c.beginPath();c.arc(x,s*.6,s*.13,0,7);c.fill()})}],
 percent:[1,(c,w,l)=>{star(c,14,w/2,w*.4);c.fillStyle=l.color||'#f97316';c.fill();c.fillStyle='#fff';c.font=`900 ${w*.36}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l.text||'%',0,w*.02)}],
 pin:[.8,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#dc2626';c.beginPath();c.arc(0,-s*.35,s*.75,Math.PI*.85,Math.PI*.15);c.lineTo(0,s*1.2);c.closePath();c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,-s*.35,s*.3,0,7);c.fill()}],
 clock:[1,(c,w,l)=>{const s=w/2;c.fillStyle='#fff';c.beginPath();c.arc(0,0,s,0,7);c.fill();c.lineWidth=s*.12;c.strokeStyle=l.color||'#111827';c.stroke();c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-s*.6);c.moveTo(0,0);c.lineTo(s*.45,s*.2);c.stroke()}],
 wifi:[1.2,(c,w,l)=>{const s=w/2;c.strokeStyle=l.color||'#ffffff';c.lineWidth=s*.14;c.lineCap='round';[.95,.62,.3].forEach(r=>{c.beginPath();c.arc(0,s*.6,s*r*1.2,-Math.PI*.78,-Math.PI*.22);c.stroke()});c.fillStyle=c.strokeStyle;c.beginPath();c.arc(0,s*.6,s*.1,0,7);c.fill()}],
 lock:[.8,(c,w,l)=>{const s=w/2;c.strokeStyle=l.color||'#facc15';c.lineWidth=s*.18;c.beginPath();c.arc(0,-s*.25,s*.42,Math.PI,0);c.stroke();c.fillStyle=c.strokeStyle;rr(c,-s*.7,-s*.25,s*1.4,s*1.15,s*.15);c.fill()}],
 rupee:[1,(c,w,l)=>{c.fillStyle=l.color||'#16a34a';c.beginPath();c.arc(0,0,w/2,0,7);c.fill();c.fillStyle='#fff';c.font=`900 ${w*.62}px Inter,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('₹',0,w*.04)}],
 sparkle:[1,(c,w,l)=>{const s=w/2;c.fillStyle=l.color||'#fde047';const sp=(x,y,r)=>{c.beginPath();c.moveTo(x,y-r);c.quadraticCurveTo(x,y,x+r,y);c.quadraticCurveTo(x,y,x,y+r);c.quadraticCurveTo(x,y,x-r,y);c.quadraticCurveTo(x,y,x,y-r);c.fill()};sp(-s*.15,s*.1,s*.85);sp(s*.6,-s*.55,s*.35)}],
 boom:[1.3,(c,w,l)=>{star(c,11,w/2,w*.3);c.fillStyle=l.color||'#facc15';c.fill();c.lineWidth=w*.03;c.strokeStyle='#dc2626';c.stroke();c.fillStyle='#dc2626';c.font=`400 ${w*.2}px Anton,Impact,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(l.text||'WOW!',0,w*.02)}]
};
const EMOJI=['🔥','⚡','😱','🤯','😍','🤩','😎','🥳','👍','👎','👉','👇','👆','✅','❌','⚠️','❗','❓','💯','💥','💰','💸','🏆','👑','🎁','⭐','🌟','✨','❤️','💔','📱','💻','🖥️','⌚','🎧','📷','🎮','🔋','🔌','📶','🛰️','🚀','🤖','🧠','🏍️','🚗','🛵','⚙️','🔧','🛒','🏷️','📦','🆕','🆚','🔔','📢','🎯','📈','📉','⏰','🇮🇳'];
const drawSym=(c,l)=>{const s=SYM[l.name]||SYM.star,w=l.w,h=w/s[0];l._box={x:l.x-w/2,y:l.y-h/2,w,h};c.save();c.translate(l.x,l.y);c.rotate((l.rot||0)*Math.PI/180);if(l.shadow){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=w*.08;c.shadowOffsetY=w*.04}s[1](c,w,l);c.restore()};
const drawIconL=(c,l)=>{const w=l.w;l._box={x:l.x-w/2,y:l.y-w/2,w,h:w};c.save();c.translate(l.x,l.y);c.rotate((l.rot||0)*Math.PI/180);c.scale(w/600,w/600);if(l.shadow){c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=50;c.shadowOffsetY=24}U().drawIcon(c,l.name,l.pal);c.restore()};
const drawDesign=(c,d,sel,rd)=>{const [W,H]=FORMATS[d.format]||FORMATS.broll;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);drawBg(c,W,H,d.bg,rd);
  for(const l of d.layers){if(l.hidden)continue;if(l.type==='text')drawText(c,l);else if(l.type==='image')drawImage(c,l,rd);else if(l.type==='icon')drawIconL(c,l);else if(l.type==='sym')drawSym(c,l);else drawShape(c,l)}
  const s=sel&&d.layers.find(l=>l.id===sel);if(s&&s._box){const b=s._box,k=W/960;c.save();c.setLineDash([12*k,8*k]);c.lineWidth=3*k;c.strokeStyle='#38bdf8';c.strokeRect(b.x-6*k,b.y-6*k,b.w+12*k,b.h+12*k);c.setLineDash([]);c.fillStyle='#fff';c.strokeStyle='#0284c7';c.beginPath();c.arc(b.x+b.w+6*k,b.y+b.h+6*k,14*k,0,7);c.fill();c.stroke();c.restore()}};
const draw=()=>{if(!CV||!D)return;const [W,H]=fmt();if(CV.width!==W||CV.height!==H){CV.width=W;CV.height=H}drawDesign(CV.getContext('2d'),D,SEL,draw)};

/* ---------- templates ---------- */
const storyOpts=()=>{const u=U(),o=[];(u.S.days||[]).slice(0,2).forEach((d,di)=>(d.items||[]).forEach(i=>o.push(['n:'+d.date+':'+i.id,(di?'Yesterday · ':'Today · ')+i.title])));
  const P=u.S.phones||{};[...(P.brackets||[]),...(P.best||[])].forEach(g=>(g.items||[]).forEach(p=>o.push(['p:'+g.id+':'+p.name,g.label+' · '+p.name])));(P.recent||[]).forEach(p=>o.push(['p:recent:'+p.name,'Recent · '+p.name]));return o};
const storyFacts=k=>{const o=k&&U().lookup(k);if(!o)return{te:'కొత్త ఫోన్ లాంచ్!',en:'NEW LAUNCH',price:'₹ ??,???',name:'Product name',specs:[]};
  const sp=U().specsOf(k,o).filter(x=>x.t!=='price');return{te:o.te||o.name||o.title,en:o.title||o.name,price:o.price&&o.price!=='Check price'?String(o.price).split('·')[0].trim():'',name:o.name||(o.title||'').split(/[:,–-]/)[0],specs:sp,photo:(U().photosOf(k)[0]||{}).url}};
const T=(o)=>Object.assign({id:uid(),type:'text',font:'Anek Telugu',weight:800,size:120,color:'#ffffff',stroke:'#000000',strokeW:0,shadow:true,align:'left',x:100,y:100,rot:0,lineH:1.12,maxW:0},o);
const IMGL=o=>Object.assign({id:uid(),type:'image',src:'',x:1400,y:540,w:640,rot:0,opacity:1,radius:28,borderW:0,borderColor:'#ffffff',shadow:true,bright:100,contrast:100},o);
const SH=o=>Object.assign({id:uid(),type:'shape',kind:'bar',x:960,y:540,w:400,h:120,color:'#e11d48',rot:0,shadow:false},o);
const TEMPLATES={
 launch:['Launch big',f=>({bg:{type:'gradient',c1:'#0b1437',c2:'#1d4ed8',c3:'#0ea5e9',angle:135,pattern:'rays',vignette:true},layers:[
   T({text:'UMA TELUGU TECH',font:'Space Grotesk',weight:700,size:44,x:100,y:70,color:'#bae6fd',shadow:false}),
   T({text:f.te,size:118,x:100,y:190,maxW:1000,color:'#facc15',stroke:'#000',strokeW:7}),
   T({text:f.price||'లాంచ్ అయింది!',font:'Montserrat',weight:900,size:96,x:100,y:770,box:true,boxColor:'#e11d48'}),
   ...(f.photo?[IMGL({src:f.photo,x:1480,y:560,w:660,borderW:10})]:[SH({kind:'burst',x:1480,y:540,w:640,h:640,color:'#facc15'}),T({text:'NEW',font:'Anton',weight:400,size:200,x:1480,y:430,align:'center',color:'#0b1437',shadow:false})])]})],
 price:['Price reveal',f=>({bg:{type:'gradient',c1:'#1c1302',c2:'#a16207',c3:'#facc15',angle:120,pattern:'rays',vignette:true},layers:[
   T({text:'ధర ఎంత?',font:'Ramabhadra',weight:400,size:110,x:960,y:80,align:'center',box:true,boxColor:'#b91c1c'}),
   T({text:f.price||'₹ ??,???',font:'Anton',weight:400,size:Math.min(260,Math.round(2300/Math.max(6,(f.price||'₹ ??,???').length))),x:960,y:330,align:'center',color:'#ffffff',color2:'#fde047',stroke:'#3b0a00',strokeW:10}),
   T({text:f.name,font:'Montserrat',weight:900,size:76,x:960,y:720,align:'center',maxW:1600}),
   ...(f.photo?[IMGL({src:f.photo,x:1690,y:840,w:300,rot:8,borderW:8})]:[])]})],
 breaking:['Breaking news',f=>({bg:{type:'gradient',c1:'#0a0a0a',c2:'#450a0a',c3:'#b91c1c',angle:160,pattern:'lines',vignette:true},layers:[
   SH({kind:'bar',x:960,y:110,w:1920,h:150,radius:0,color:'#dc2626'}),
   T({text:'BREAKING · ముఖ్యమైన వార్త',font:'Anek Telugu',weight:800,size:78,x:960,y:62,align:'center',shadow:false}),
   T({text:f.te,size:112,x:100,y:300,maxW:1100,stroke:'#000',strokeW:5}),
   ...(f.photo?[IMGL({src:f.photo,x:1550,y:620,w:560,borderW:8,borderColor:'#fca5a5'})]:[])]})],
 vs:['VS comparison',f=>({bg:{type:'split',c1:'#1d4ed8',c2:'#1d4ed8',c3:'#dc2626',pattern:'dots',vignette:true},layers:[
   T({text:'Phone A',font:'Montserrat',weight:900,size:92,x:420,y:820,align:'center',maxW:740}),T({text:'Phone B',font:'Montserrat',weight:900,size:92,x:1500,y:820,align:'center',maxW:740}),
   SH({kind:'circle',x:960,y:540,w:280,h:280,color:'#facc15',shadow:true}),T({text:'VS',font:'Anton',weight:400,size:170,x:960,y:440,align:'center',color:'#111827',shadow:false}),
   T({text:'ఏది బెస్ట్?',font:'Ramabhadra',weight:400,size:100,x:960,y:60,align:'center',box:true,boxColor:'#111827'})]})],
 top5:['Top 5 list',f=>({bg:{type:'gradient',c1:'#140a33',c2:'#6d28d9',c3:'#db2777',angle:135,pattern:'grid',vignette:true},layers:[
   T({text:'TOP 5',font:'Anton',weight:400,size:300,x:100,y:120,color:'#ffffff',color2:'#f9a8d4',stroke:'#000',strokeW:6}),
   T({text:'బెస్ట్ ఫోన్స్',font:'Ramabhadra',weight:400,size:130,x:110,y:520,color:'#facc15',stroke:'#000',strokeW:6}),
   T({text:'₹15,000 లోపు',font:'Anek Telugu',weight:800,size:96,x:110,y:760,box:true,boxColor:'#16a34a'}),
   ...(f.photo?[IMGL({src:f.photo,x:1450,y:560,w:600,rot:6,borderW:10})]:[SH({kind:'ring',x:1450,y:540,w:560,h:560,color:'#facc15'})])]})],
 spec:['Spec B-roll',f=>{const s=f.specs[0]||{t:'display',v:'6.8" AMOLED 120Hz'};return {bg:{type:'gradient',c1:'#020617',c2:'#0f172a',c3:'#1e3a8a',angle:120,pattern:'grid'},layers:[
   T({text:f.name,font:'Space Grotesk',weight:700,size:64,x:100,y:120,maxW:1100,shadow:false,color:'#e2e8f0'}),
   T({text:String(s.lab||s.t).toUpperCase(),font:'Montserrat',weight:900,size:54,x:120,y:330,box:true,boxColor:'#2563eb',shadow:false}),
   T({text:s.v,font:'Montserrat',weight:900,size:110,x:100,y:470,maxW:1150}),
   ...(f.photo?[IMGL({src:f.photo,x:1550,y:560,w:520,borderW:6})]:[])]}}],
 reactvs:['Reaction compare',f=>({bg:{type:'radial',c1:'#04140a',c2:'#3f6212',c3:'#d9f99d',cx:.5,cy:.45,pattern:'none',vignette:true},layers:[
   ...(f.photo?[IMGL({src:f.photo,role:'product',x:330,y:640,w:430,rot:-8,shape:'cutout',outlineW:10,outlineColor:'#ffffff',borderW:0}),IMGL({src:f.photo,role:'product',x:1590,y:640,w:430,rot:8,shape:'cutout',outlineW:10,outlineColor:'#ffffff',borderW:0})]:[{id:uid(),type:'icon',name:'mobiles',pal:'mobiles',x:330,y:660,w:460,rot:-8,shadow:true},{id:uid(),type:'icon',name:'mobiles',pal:'telecom',x:1590,y:660,w:460,rot:8,shadow:true}]),
   T({text:'Flagship',font:'Montserrat',weight:900,size:150,x:60,y:50,color:'#ffffff',stroke:'#000000',strokeW:8,shadow:true}),
   T({text:'Budget',font:'Montserrat',weight:900,size:150,x:1860,y:50,align:'right',color:'#ffffff',stroke:'#000000',strokeW:8,shadow:true}),
   T({text:'Add your photo → tag 👤 Person',hint:true,font:'Inter',weight:700,size:44,x:960,y:520,align:'center',color:'#ecfccb',shadow:true})]})],
 blank:['Blank',()=>({bg:{type:'gradient',c1:'#0b1437',c2:'#1d4ed8',c3:'#0ea5e9',angle:135,pattern:'none'},layers:[T({text:'మీ టెక్స్ట్ ఇక్కడ',x:960,y:440,align:'center',maxW:1720})]})]
};
const scaleTo=(d,fk)=>{const [W,H]=FORMATS[fk],sx=W/1920,sy=H/1080,s=Math.min(sx,sy);d.layers.forEach(l=>{l.x*=sx;l.y*=sy;if(l.size)l.size=Math.round(l.size*s);if(l.maxW)l.maxW=Math.round(l.maxW*sx);if(l.w)l.w=Math.round(l.w*(l.type==='shape'&&l.kind==='bar'&&l.w>=1900?sx:s));if(l.h)l.h=Math.round(l.h*s);if(l.strokeW)l.strokeW=Math.max(1,Math.round(l.strokeW*s))});return d};
const applyTpl=k=>{const f=storyFacts(STORY);const t=TEMPLATES[k][1](f);D={id:D&&D.id||null,name:D&&D.name||'',format:D?D.format:'thumb',bg:t.bg,layers:t.layers};scaleTo(D,D.format);SEL=null;commit();preloadFonts();panel();draw()};
const preloadFonts=()=>Promise.all(D.layers.filter(l=>l.type==='text').map(l=>fontReady(l.font,l.weight,l.text))).then(draw);

/* ---------- UI ---------- */
const ICN={mobiles:'Phone',bikes:'Bike',cars:'Car',robots:'Robot',ai:'AI chip',laptops:'Laptop',space:'Rocket',telecom:'Tower',updates:'Update',policy:'Shield',gadgets:'Watch',display:'Display',chip:'CPU',camera:'Camera',battery:'Battery',price:'₹ Coin',date:'Calendar',engine:'Engine',storage:'Storage'};
const row=(lab,html)=>`<label class="dz-f"><span>${lab}</span>${html}</label>`;
const rng=(p,v,min,max,step)=>`<input type="range" data-p="${p}" min="${min}" max="${max}" step="${step||1}" value="${esc(v)}">`;
const col=(p,v)=>`<input type="color" data-p="${p}" value="${esc(v||'#ffffff')}">`;
const chk=(p,v)=>`<input type="checkbox" data-p="${p}" ${v?'checked':''}>`;
const sel=(p,v,opts)=>`<select data-p="${p}">${opts.map(o=>Array.isArray(o)?o:[o,o]).map(([a,b])=>`<option value="${esc(a)}" ${String(a)===String(v)?'selected':''}>${esc(b)}</option>`).join('')}</select>`;
const layerName=l=>l.type==='text'?'T  '+String(l.text||'').split('\n')[0].slice(0,24):l.type==='image'?'🖼 Image':l.type==='icon'?'★ Icon · '+l.name:l.type==='sym'?'✦ '+l.name:'◆ '+l.kind;
const props=()=>{const l=D.layers.find(x=>x.id===SEL);if(!l)return `<p class="note">Click something on the design, or pick a layer above, to edit it.</p>`;
  if(l.type==='text')return `<div class="dz-grid">${row('Text',`<textarea data-p="text" rows="3">${esc(l.text)}</textarea>`)}
   <div class="dz-fonts" role="listbox" aria-label="Font style">${allFonts().map(f=>`<button class="dz-font ${f===l.font?'on':''}" data-font="${esc(f)}" style="font-family:'${esc(f)}',sans-serif" title="${esc(f)}">${isTe(f)?'ఉమా టెక్':'Uma Tech'}<small>${esc(f)}</small></button>`).join('')}</div>
   ${row('Install a font',`<label class="mini">Upload .ttf / .otf / .woff<input type="file" accept=".ttf,.otf,.woff,.woff2,font/*" data-fontup hidden></label>`)}
   ${row('Special fill',sel('fill',l.fill||'',[['','None (use colours)'],...Object.keys(FILLS).map(k=>[k,k[0].toUpperCase()+k.slice(1)])]))}
   ${row('Effect',sel('effect',l.effect||'none',EFFECTS))}${row('Effect colour',`<span class="dz-inl">${col('fx1',l.fx1||'#22d3ee')}${rng('fxSize',l.fxSize??50,5,100)}</span>`)}
   ${row('Size',rng('size',l.size,16,420))}${row('Letter spacing',rng('ls',l.ls||0,-10,40))}${row('Weight',sel('weight',l.weight,[[400,'Regular'],[700,'Bold'],[800,'Extra bold'],[900,'Black']]))}
   ${row('Text colour',col('color',l.color))}${row('Gradient to',`<span class="dz-inl">${chk('useGrad',!!l.color2)}${col('color2',l.color2||'#facc15')}</span>`)}
   ${row('Outline',`<span class="dz-inl">${col('stroke',l.stroke)}${rng('strokeW',l.strokeW||0,0,30)}</span>`)}${row('Highlight box',`<span class="dz-inl">${chk('box',l.box)}${col('boxColor',l.boxColor||'#e11d48')}${col('boxColor2',l.boxColor2||'#7c3aed')}</span>`)}${row('Highlight style',sel('boxStyle',l.boxStyle||'rounded',BOXES))}
   ${row('Shadow',chk('shadow',l.shadow))}${row('Align',sel('align',l.align,['left','center','right']))}
   ${row('Wrap width',rng('maxW',l.maxW||0,0,fmt()[0]))}${row('Line spacing',rng('lineH',l.lineH||1.12,.8,1.8,.02))}${row('Rotate',rng('rot',l.rot||0,-45,45))}</div>`;
  if(l.type==='image')return `${photoTools(l)}<div class="dz-grid">${row('Size',rng('w',l.w,40,fmt()[0]*1.5))}${row('Rotate',rng('rot',l.rot||0,-180,180))}${row('Opacity',rng('opacity',l.opacity??1,.1,1,.05))}
   ${row('Shape',sel('shape',l.shape||'rounded',[['rounded','Rounded'],['circle','Circle'],['cutout','Cut-out (no frame)']]))}${row('Corner round',rng('radius',l.radius||0,0,300))}${row('Border',`<span class="dz-inl">${col('borderColor',l.borderColor)}${rng('borderW',l.borderW||0,0,40)}</span>`)}
   ${row('Photo effect',sel('filter',l.filter||'none',[['none','None'],['vivid','Vivid'],['bw','Black & white'],['warm','Warm'],['cool','Cool'],['dramatic','Dramatic'],['fade','Soft fade'],['night','Night']]))}
   ${row('Glow',`<span class="dz-inl">${chk('useGlow',!!l.glowC)}${col('glowC',l.glowC||'#38bdf8')}</span>`)}${row('Saturation',rng('sat',l.sat??100,0,200))}${row('Blur',rng('blurI',l.blurI||0,0,20))}
   ${row('Brightness',rng('bright',l.bright||100,40,180))}${row('Contrast',rng('contrast',l.contrast||100,40,180))}${row('Shadow',chk('shadow',l.shadow))}${row('Flip',chk('flip',l.flip))}</div>`;
  if(l.type==='sym')return `<div class="dz-grid">${row('Colour',col('color',l.color||'#dc2626'))}${['subscribe','newbadge','sale','tag5g','tag4k','percent','boom'].includes(l.name)?row('Label',`<input data-p="text" value="${esc(l.text||'')}" maxlength="14" placeholder="Text on sticker">`):''}${row('Size',rng('w',l.w,20,fmt()[0]))}${row('Rotate',rng('rot',l.rot||0,-180,180))}${row('Shadow',chk('shadow',l.shadow))}</div>`;
  if(l.type==='icon')return `<div class="dz-tpl">${U().ICONS.map(n=>`<button class="chip ${n===l.name?'on':''}" data-icon="${n}" aria-pressed="${n===l.name}">${esc(ICN[n]||n)}</button>`).join('')}</div><div class="dz-grid">${row('Colours',sel('pal',l.pal,U().PALS))}${row('Size',rng('w',l.w,40,fmt()[0]))}${row('Rotate',rng('rot',l.rot||0,-180,180))}${row('Shadow',chk('shadow',l.shadow))}</div>`;
  return `<div class="dz-grid">${row('Shape',sel('kind',l.kind,[['bar','Bar / box'],['circle','Circle'],['ring','Highlight ring'],['arrow','Arrow'],['burst','Starburst']]))}${row('Colour',col('color',l.color))}${row('Width',rng('w',l.w,20,fmt()[0]*1.2))}${row('Height',rng('h',l.h||l.w,10,fmt()[1]*1.2))}${row('Rotate',rng('rot',l.rot||0,-180,180))}${row('Shadow',chk('shadow',l.shadow))}</div>`};
const bgPanel=()=>{const b=D.bg;return `<div class="dz-qh" style="margin-top:6px"><b style="font-size:14px">Background scenes</b><span class="note">${SCENES.length} HD scenes · colours follow the swatches below</span></div>
  <div class="dz-bgt dz-scn">${SCENES.map(([k,n])=>`<button class="dz-bgtb ${b.type==='scene'&&b.scene===k?'on':''}" data-scene="${k}" title="${esc(n)}"><canvas width="160" height="90" data-scprev="${k}"></canvas><span>${esc(n)}</span></button>`).join('')}</div>
  ${b.type==='scene'?`<div class="dz-tpl"><button class="chip" data-reseed>🎲 Shuffle this scene</button></div>`:''}
  <p class="note">Need real photos? Download free ones from Unsplash, Pexels or Pixabay and add them with “Background photo → Upload”.</p>
  <div class="dz-qh"><b style="font-size:14px">Styles</b></div><div class="dz-bgt">${BGTYPES.filter(x=>x[0]!=='image'&&x[0]!=='scene').map(([k,n])=>`<button class="dz-bgtb ${b.type===k?'on':''}" data-bgt="${k}" title="${esc(n)}"><canvas width="96" height="54" data-bgprev="${k}"></canvas><span>${esc(n.split(' (')[0])}</span></button>`).join('')}</div><div class="dz-sw">${BGP.map(([n,a,c2,c3],i)=>`<button class="dz-swb" data-bgp="${i}" title="${esc(n)}" style="background:linear-gradient(135deg,${a},${c2},${c3})"></button>`).join('')}</div>
  <div class="dz-grid">${row('Style',sel('bg.type',b.type,BGTYPES))}
  ${row('Colours',`<span class="dz-inl">${col('bg.c1',b.c1)}${col('bg.c2',b.c2)}${col('bg.c3',b.c3||b.c2)}</span>`)}${row('Angle',rng('bg.angle',b.angle||135,0,360))}
  ${row('Pattern',sel('bg.pattern',b.pattern||'none',PATTERNS))}${['radial','spot'].includes(b.type)?row('Glow position',`<span class="dz-inl">${rng('bg.cx',b.cx??.6,0,1,.01)}${rng('bg.cy',b.cy??.5,0,1,.01)}</span>`):''}${row('Vignette',chk('bg.vignette',b.vignette))}
  ${row('Background photo',`<span class="dz-inl"><label class="mini">Upload<input type="file" accept="image/*" data-bgup></label>${b.img?'<button class="mini" data-bgclear>Remove</button>':''}</span>`)}
  ${b.img?row('Darken',rng('bg.dim',b.dim||0,0,.85,.05))+row('Blur',rng('bg.blur',b.blur||0,0,30))+row('Zoom',rng('bg.zoom',b.zoom||1,1,3,.05))+row('Move left/right',rng('bg.ox',b.ox||0,-.5,.5,.01))+row('Move up/down',rng('bg.oy',b.oy||0,-.5,.5,.01))+row('Colour fade for text',chk('bg.tint',b.tint)):''}</div>`};
const fontSel=l=>`<select data-fontsel aria-label="Font">${CUSTOM.length?`<optgroup label="Your fonts">${CUSTOM.map(f=>`<option ${f.name===l.font?'selected':''}>${esc(f.name)}</option>`).join('')}</optgroup>`:''}<optgroup label="Telugu fonts">${FONTS_TE.map(f=>`<option ${f===l.font?'selected':''}>${esc(f)}</option>`).join('')}</optgroup><optgroup label="English fonts">${FONTS_EN.map(f=>`<option ${f===l.font?'selected':''}>${esc(f)}</option>`).join('')}</optgroup></select>`;
const acts=l=>`<span class="dz-qact"><button class="mini" data-ldup="${l.id}" title="Duplicate">⧉ Duplicate</button><button class="mini" data-lup="${l.id}" title="Bring forward">↑ Front</button><button class="mini" data-ldn="${l.id}" title="Send back">↓ Back</button><button class="mini dz-del" data-ldel="${l.id}" title="Delete this item">🗑 Delete</button></span>`;
const quick=()=>{const q=$('#dzQuick');if(!q)return;const l=D.layers.find(x=>x.id===SEL);
  if(l&&!['text','image'].includes(l.type)){q.innerHTML=`<div class="dz-qh"><b>${esc(layerName(l))}</b>${acts(l)}</div><div class="dz-qrow"><label>Size ${rng('w',l.w,20,fmt()[0]*1.2)}</label><label>Rotate ${rng('rot',l.rot||0,-180,180)}</label>${l.type==='icon'?`<label>Colours ${sel('pal',l.pal,U().PALS)}</label>`:`<label>Colour ${col('color',l.color||'#dc2626')}</label>`}<label>Shadow ${chk('shadow',l.shadow)}</label></div>`;return}
  if(l&&l.type==='image'){q.innerHTML=`<div class="dz-qh"><b>Photo</b>${acts(l)}</div>${photoTools(l)}<div class="dz-qrow"><label>Size ${rng('w',l.w,40,fmt()[0]*1.5)}</label><label>Shape ${sel('shape',l.shape||'rounded',[['rounded','Rounded'],['circle','Circle'],['cutout','Cut-out (no frame)']])}</label><label>Photo effect ${sel('filter',l.filter||'none',[['none','None'],['vivid','Vivid'],['bw','Black & white'],['warm','Warm'],['cool','Cool'],['dramatic','Dramatic'],['fade','Soft fade'],['night','Night']])}</label><label>Border <span class="dz-inl">${col('borderColor',l.borderColor)}${rng('borderW',l.borderW||0,0,40)}</span></label></div>`;return}
  if(!l||l.type!=='text'){q.innerHTML=`<div class="dz-qh"><b>Text</b><button class="b" data-add="text">+ Add text</button><span class="note">Click or double-click any text on the picture to edit it here.</span></div>`;return}
  q.innerHTML=`<div class="dz-qh"><b>Edit text</b>${acts(l)}</div>
  <textarea id="dzQText" data-p="text" rows="2" placeholder="Type your text…">${esc(l.text)}</textarea>
  <div class="dz-qrow"><label>Font ${fontSel(l)}</label><label>Size <span class="dz-inl">${rng('size',l.size,16,Math.round(fmt()[1]*.5))}<input type="number" data-p="size" value="${l.size}" min="8" max="1000" style="width:80px"></span></label>
   <label>Weight ${sel('weight',l.weight,[[400,'Regular'],[700,'Bold'],[800,'Extra bold'],[900,'Black']])}</label><label>Colour ${col('color',l.color)}</label><label>Outline <span class="dz-inl">${col('stroke',l.stroke)}${rng('strokeW',l.strokeW||0,0,30)}</span></label>
   <label>Effect ${sel('effect',l.effect||'none',EFFECTS)}</label><label>Effect colour ${col('fx1',l.fx1||'#22d3ee')}</label><label>Highlight box <span class="dz-inl">${chk('box',l.box)}${col('boxColor',l.boxColor||'#e11d48')}</span></label><label>Highlight style ${sel('boxStyle',l.boxStyle||'rounded',BOXES)}</label><label>Special fill ${sel('fill',l.fill||'',[['','None'],...Object.keys(FILLS).map(k=>[k,k[0].toUpperCase()+k.slice(1)])])}</label></div>
  <div class="dz-qh"><b>Style presets</b><span class="note">${Object.values(PRESETS).reduce((n,a)=>n+a.length,0)} unique looks in 10 categories — tap to apply</span></div>${presetLib()}<div class="dz-tpl"><button class="chip" data-fit>Fit to width</button><label class="chip">Install font<input type="file" accept=".ttf,.otf,.woff,.woff2,font/*" data-fontup hidden></label></div>`};
const drawStPrev=()=>document.querySelectorAll('canvas[data-stprev]').forEach(cv=>{const [n,s]=PRESETS[PCAT][+cv.dataset.stprev]||[];if(!s)return;const l=D.layers.find(x=>x.id===SEL);const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.fillStyle='#334155';c.fillRect(0,0,150,60);
  const tl={...T({}),text:l&&l.type==='text'?String(l.text).split('\n')[0].slice(0,7)||'Aa':'ఉమా Tech'};applyPreset(tl,s);ensureFont(tl.font);Object.assign(tl,{size:30,x:75,y:14,align:'center',maxW:0,strokeW:Math.min(3,tl.strokeW||0),rot:0,ls:Math.min(3,tl.ls||0)});drawText(c,tl)});
const drawSymPrev=()=>document.querySelectorAll('canvas[data-symprev]').forEach(cv=>{const n=cv.dataset.symprev,s=SYM[n],c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,64,64);const w=Math.min(54,54*s[0]);drawSym(c,{name:n,x:32,y:32,w,rot:0})});
const drawScPrev=()=>document.querySelectorAll('canvas[data-scprev]').forEach(cv=>{const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);drawScene(c,cv.width,cv.height,{...D.bg,scene:cv.dataset.scprev,seed:D.bg.type==='scene'&&D.bg.scene===cv.dataset.scprev?D.bg.seed:11})});
const drawBgPrev=()=>document.querySelectorAll('canvas[data-bgprev]').forEach(cv=>{const t=cv.dataset.bgprev;const o=document.createElement('canvas');o.width=480;o.height=270;drawBg(o.getContext('2d'),480,270,{...D.bg,type:t,img:'',pattern:'none'});cv.getContext('2d').drawImage(o,0,0,cv.width,cv.height)});
const OPEN={};const op=(k,d)=>(OPEN[k]??d)?'open':'';
const panel=()=>{quick();const p=$('#dzPanel');if(!p)return;const so=storyOpts();
  const selL=D.layers.find(x=>x.id===SEL);
  p.innerHTML=`${selL?`<details data-sec="s1" ${op("s1",true)} class="dz-selbox"><summary>Edit selected · ${esc(layerName(selL))}</summary>${props()}<span class="dz-inl" style="margin-top:8px"><button class="mini" data-desel>Done</button><button class="mini dz-del" data-ldel="${selL.id}">🗑 Delete</button></span></details>`:''}<details data-sec="s1b" ${op("s1b",!selL)}><summary>1 · Size & template</summary><div class="dz-grid">${row('Format',sel('format',D.format,Object.entries(FORMATS).map(([k,v])=>[k,v[2]])))}
   ${row('Fill from story',`<select id="dzStory"><option value="">— none —</option>${so.map(([k,t])=>`<option value="${esc(k)}" ${k===STORY?'selected':''}>${esc(t.slice(0,70))}</option>`).join('')}</select>`)}</div>
   <div class="dz-tpl">${Object.entries(TEMPLATES).map(([k,[n]])=>`<button class="chip" data-tpl="${k}">${esc(n)}</button>`).join('')}</div></details>
  <details data-sec="s2" ${op("s2",true)}><summary>2 · Background</summary>${bgPanel()}</details>
  <details data-sec="s3" ${op("s3",true)}><summary>3 · Add</summary><div class="dz-tpl"><button class="chip" data-add="text">+ Text</button><label class="chip">+ Image from device<input type="file" accept="image/*" data-imgup hidden></label>
   <button class="chip" data-add="storyphoto" ${STORY&&storyFacts(STORY).photo?'':'disabled'}>+ Story photo</button><button class="chip" data-add="card" ${STORY?'':'disabled'}>+ Story card image</button>
   <button class="chip" data-add="bar">+ Box</button><button class="chip" data-add="circle">+ Circle</button><button class="chip" data-add="ring">+ Ring</button><button class="chip" data-add="arrow">+ Arrow</button><button class="chip" data-add="burst">+ Starburst</button><button class="chip" data-add="icon">+ Icon</button></div>
 </details>
  <details data-sec="s4" ${op("s4",false)}><summary>★ Symbols & stickers</summary><div class="dz-syms">${Object.keys(SYM).map(n=>`<button class="dz-symb" data-sym="${n}" title="${n}"><canvas width="64" height="64" data-symprev="${n}"></canvas></button>`).join('')}</div>
   <p class="note">Emoji</p><div class="dz-emoji">${EMOJI.map(e=>`<button class="dz-emb" data-emoji="${e}">${e}</button>`).join('')}</div>
   <p class="note">Brand logos (YouTube, Instagram, Facebook…) aren't drawn here. Download the official logo from the brand's site, add it with “+ Image from device”, then use “Remove background”.</p></details>
  <details data-sec="s5" ${op("s5",true)}><summary>✨ AI generator</summary><div class="dz-grid"><textarea id="dzAiP" rows="3" placeholder="Describe the thumbnail, e.g. 'Vivo X500 price reveal, gold and black, shocked style, Telugu text'">${esc(aiPrompt)}</textarea>
   <span class="dz-inl"><button class="b" id="dzAi" ${U().S.sample?'':'disabled'}>Generate 3 designs</button><span class="note">${aiPhoto()?'Your photo will be placed in the designs':'Tip: add a photo first (or pick a story with a photo) to include it'}</span></span></div>
   <div class="dz-ai">${aiOut.map((d,i)=>`<figure><canvas width="320" height="${Math.round(320*FORMATS[d.format][1]/FORMATS[d.format][0])}" data-aip="${i}"></canvas><button class="chip" data-aiuse="${i}">Use this design</button></figure>`).join('')}</div>
   <div class="dz-gen"><button class="b alt" id="dzGen" ${U().S.sample?'':'disabled'}>Generate thumbnail text</button><span class="note">${STORY?'Uses the selected story':'Pick a story above for better text'}</span></div>
   <div class="dz-sugg">${suggestions.map((s,i)=>`<button class="chip" data-sugg="${i}">${esc(s)}</button>`).join('')}</div></details>
  <details data-sec="s6" ${op("s6",true)}><summary>4 · Layers</summary><ul class="dz-layers">${[...D.layers].reverse().map(l=>`<li class="${l.id===SEL?'on':''}"><button class="dz-ln" data-pick="${l.id}">${esc(layerName(l))}</button><span><button class="mini" data-lup="${l.id}" title="Bring forward">↑</button><button class="mini" data-ldn="${l.id}" title="Send back">↓</button><button class="mini" data-ldup="${l.id}" title="Duplicate">⧉</button><button class="mini" data-lhide="${l.id}" title="Show/hide">${l.hidden?'◌':'●'}</button><button class="mini" data-ldel="${l.id}" title="Delete">✕</button></span></li>`).join('')||'<li class="note">No layers yet.</li>'}</ul></details>
  ${selL?'':`<details data-sec="s7" ${op("s7",true)}><summary>5 · Edit selected</summary>${props()}</details>`}`;drawBgPrev();drawScPrev();drawStPrev();drawSymPrev();drawGradePrev();
  document.querySelectorAll('canvas[data-aip]').forEach(cv=>{const d=aiOut[+cv.dataset.aip];if(!d)return;allImgs(d).then(()=>{const [W,H]=FORMATS[d.format];const o=document.createElement('canvas');o.width=W;o.height=H;drawDesign(o.getContext('2d'),d,null);cv.getContext('2d').drawImage(o,0,0,cv.width,cv.height)})});
  const saveL=$('#dzSaved');if(saveL)saveL.innerHTML=saved.length?saved.map(s=>`<li><span>${esc(s.name||'Untitled')} <span class="note">${esc(FORMATS[s.format]?.[2]||'')}</span></span><span><button class="chip" data-dload="${esc(s.id)}">Open</button><button class="chip" data-ddel="${esc(s.id)}">Delete</button></span></li>`).join(''):'<li class="note">No saved designs yet.</li>'};

const html=()=>`<div id="designRoot"><div class="sec-h"><h2>Thumbnail & B-roll designer · థంబ్‌నెయిల్ డిజైన్</h2><span class="sub">Pick a template, change background, images, text & Telugu fonts — then download</span></div>
 <div class="dz"><div class="dz-stage"><div class="dz-cvw"><canvas id="dzCv" aria-label="Design canvas — drag items to move, drag the round corner to resize"></canvas></div>
  <div id="dzQuick" class="dz-quick"></div>
  <div class="tools" style="margin-top:12px"><button class="b alt" id="dzUndo">Undo</button><button class="b alt" id="dzRedo">Redo</button><input id="dzName" placeholder="Design name" value="${esc(D.name||'')}" style="flex:1 1 160px"><button class="b alt" id="dzSave">Save design</button><button class="b" id="dzDl">Download PNG</button></div>
  <p class="note">Drag items on the picture to move them · drag the white dot to resize · arrow keys nudge · Delete removes · Ctrl+Z undo.</p>
  <h3 style="margin:18px 0 6px;font-size:20px">Saved designs</h3><ul class="reqs" id="dzSaved" style="list-style:none;padding:0"></ul></div>
 <aside class="dz-panel" id="dzPanel"></aside></div></div>`;

const pt=e=>{const r=CV.getBoundingClientRect(),[W,H]=fmt();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
const hit=p=>{for(let i=D.layers.length-1;i>=0;i--){const l=D.layers[i],b=l._box;if(!l.hidden&&b&&p.x>=b.x-8&&p.x<=b.x+b.w+8&&p.y>=b.y-8&&p.y<=b.y+b.h+8)return l}return null};
const bind=()=>{CV=$('#dzCv');draw();
  CV.addEventListener('pointerdown',e=>{const p=pt(e),[W]=fmt(),k=W/960;const s=D.layers.find(l=>l.id===SEL);
    if(s&&s._box){const b=s._box;if(Math.hypot(p.x-(b.x+b.w+6*k),p.y-(b.y+b.h+6*k))<26*k){DRAG={mode:'resize',l:s,p,size:s.size,w:s.w,h:s.h,bw:b.w};CV.setPointerCapture(e.pointerId);return}}
    const l=hit(p);SEL=l?l.id:null;if(l){DRAG={mode:'move',l,p,x:l.x,y:l.y};CV.setPointerCapture(e.pointerId)}panel();draw()});
  CV.addEventListener('pointermove',e=>{if(!DRAG)return;const p=pt(e),l=DRAG.l;if(DRAG.mode==='move'){l.x=DRAG.x+(p.x-DRAG.p.x);l.y=DRAG.y+(p.y-DRAG.p.y)}
    else{const f=Math.max(.1,(DRAG.bw+(p.x-DRAG.p.x))/DRAG.bw);if(l.type==='text')l.size=Math.round(DRAG.size*f);else{l.w=Math.round(DRAG.w*f);if(l.h)l.h=Math.round(DRAG.h*f)}}draw()});
  CV.addEventListener('dblclick',e=>{const l=hit(pt(e));if(l&&l.type==='text'){SEL=l.id;panel();draw();const q=$('#dzQText');if(q){q.focus();q.select();q.scrollIntoView({block:'nearest',behavior:'smooth'})}}});
  const end=()=>{if(DRAG){DRAG=null;commit();panel()}};CV.addEventListener('pointerup',end);CV.addEventListener('pointercancel',end);
};
const getP=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
const setP=(o,p,v)=>{const ks=p.split('.');let t=o;for(let i=0;i<ks.length-1;i++)t=t[ks[i]];t[ks[ks.length-1]]=v};
const onInput=(e,final)=>{const t=e.target;if(!t.closest||!t.closest('#designRoot'))return;
  if(t.id==='dzStory'){STORY=t.value;suggestions=[];panel();return}
  if(t.id==='dzAiP'){aiPrompt=t.value;return}
  if(t.id==='dzName'){D.name=t.value;return}
  if('fontsel' in t.dataset){const l=D.layers.find(x=>x.id===SEL);if(l){l.font=t.value;fontReady(l.font,l.weight,l.text).then(draw);if(final){commit();panel()}}return}
  const p=t.dataset.p;if(!p)return;let v=t.type==='checkbox'?t.checked:(t.type==='range'||t.type==='number')?+t.value:t.value;
  if(t.type==='number'&&!(v>0))return;
  document.querySelectorAll(`#designRoot [data-p="${p}"]`).forEach(el=>{if(el!==t){if(el.type==='checkbox')el.checked=!!v;else el.value=v}});
  if(p==='format'){D.format=v;const [W]=FORMATS[v];D.layers.forEach(l=>{const [W0,H0]=[CV.width,CV.height],[W1,H1]=FORMATS[v];l.x*=W1/W0;l.y*=H1/H0});commit();panel();draw();return}
  if(p.startsWith('bg.')){setP(D,p,v)}else{const l=D.layers.find(x=>x.id===SEL);if(!l)return;
    if(p==='gAmt'){l.gAmt=v;if(final&&l.grade)applyGrade(l,l.grade,v/100);return}
    if(p==='useRim'){l.rimC=v?(l.rimC||'#fde68a'):'';if(final){commit();panel()}draw();return}
    if(p==='rimC'&&!l.rimC&&!final)return;
    if(p==='useGlow'){l.glowC=v?(l.glowC||'#38bdf8'):'';if(final){commit();panel()}draw();return}
    if(p==='glowC'&&!l.glowC&&!final)return;
    if(p==='useGrad'){l.color2=v?(l.color2||'#facc15'):'';if(final){commit();panel()}draw();return}
    if(p==='color2'&&!l.color2&&!final)return;if(p==='weight')v=+v;l[p]=v;if(l.type==='text'&&(p==='text'||p==='weight'))fontReady(l.font,l.weight,l.text).then(draw)}
  draw();if(final){commit();if(t.tagName==='SELECT'||t.type==='checkbox')panel()}};
const fileUrl=async f=>{const u=URL.createObjectURL(f);return u};
const addLayer=l=>{D.layers.push(l);SEL=l.id;commit();panel();draw();if(l.type==='text'){const q=$('#dzQText');if(q){q.focus();q.select()}}};
let addN=0;const center=()=>{const [W,H]=fmt(),s=Math.min(W/1920,H/1080),k=addN++%7,dx=[0,-.25,.25,-.25,.25,0,0][k],dy=[0,-.22,-.22,.22,.22,-.3,.3][k];return{x:W/2+dx*W,y:H/2+dy*H,s}};
const onClick=async e=>{const t=e.target.closest('button,[data-imgup]');if(!t||!t.closest('#designRoot'))return;const d=t.dataset;
  if(d.tpl){applyTpl(d.tpl);return}
  if(d.sym){const c=center(),r=SYM[d.sym][0];return addLayer({id:uid(),type:'sym',name:d.sym,x:c.x,y:c.y,w:Math.round((r>1.5?520:260)*c.s),rot:0,shadow:true,color:'',text:''})}
  if(d.emoji){const c=center();return addLayer(T({text:d.emoji,font:'Inter',weight:400,size:Math.round(220*c.s),x:c.x,y:c.y-110*c.s,align:'center',shadow:true,strokeW:0}))}
  if(d.bgt){D.bg.type=d.bgt;commit();panel();draw();return}
  if(d.scene){D.bg.type='scene';D.bg.scene=d.scene;D.bg.pattern='none';commit();panel();draw();return}
  if('reseed' in d){D.bg.seed=1+Math.floor(Math.random()*99999);commit();panel();draw();return}
  if(d.cfx){const l=D.layers.find(x=>x.id===SEL);if(l){const s=Math.max(.4,fmt()[0]/1920);const p={...CFX[d.cfx]};if(p.outlineW)p.outlineW=Math.round(p.outlineW*s*1.3);Object.assign(l,p);commit();panel();draw()}return}
  if(d.role!=null&&t.closest('#designRoot')){const l=D.layers.find(x=>x.id===SEL);if(l){l.role=d.role;commit();panel()}return}
  if(d.lay){await layout(d.lay);return}
  if(d.face!=null){const l=D.layers.find(x=>x.id===SEL),f=FACES[+d.face];if(l&&f){const old=IMG[l.src]&&IMG[l.src].img,oh=old?l.w*old.naturalHeight/old.naturalWidth:l.w;getImg(f.url);const im=await IMG[f.url].p;if(im){l.src=f.url;l.orig='';l.gbase='';l.grade='';l.w=Math.round(oh*im.naturalWidth/im.naturalHeight);l.shape='cutout';commit();panel();draw()}}return}
  if('savexpr' in d){const l=D.layers.find(x=>x.id===SEL),u=U();if(!l)return;if(!u.S.assets){u.flash('Saving expressions needs editor access.');return}t.disabled=true;t.textContent='Saving…';
    try{let url=l.src;if(url.startsWith('blob:')){const b=await (await fetch(url)).blob();const a=await u.S.assets.upload(b);url=a.url||('/_blob/'+a.id);l.src=url}const expr=$('#dzExpr').value;FACES=[...FACES.filter(f=>f.expr!==expr),{expr,url}];await saveProfile({faces:FACES});u.flash('Saved as “'+expr+'”.')}catch(err){u.flash('Could not save: '+(err.message||err.code))}panel();return}
  if('manfaces' in d){if(FACES.length){const last=FACES[FACES.length-1];FACES=FACES.slice(0,-1);try{await saveProfile({faces:FACES});U().flash('Removed “'+last.expr+'”.')}catch{}panel()}return}
  if(d.grade){const l=D.layers.find(x=>x.id===SEL);if(!l)return;t.disabled=true;await applyGrade(l,d.grade,(l.gAmt??100)/100);return}
  if(d.ph){const l=D.layers.find(x=>x.id===SEL);if(!l)return;if(d.ph==='crop')return openCrop(l);if(d.ph==='brush')return openBrush(l);if(d.ph==='restore'){if(l.orig){l.src=l.orig;l.orig='';l.gbase='';l.grade='';if(l.shape==='cutout')l.shape='rounded';commit();panel();draw()}return}
    if(d.ph==='ai'&&!SESS)U().flash('Loading the AI cut-out engine (first time only, about 15 MB)…');
    return photoOp(t,d.ph==='enhance'?enhance:d.ph==='ai'?aiCut:(src=>quickCut(src,l.cutTol||40)))}
  if('fit' in d){const l=D.layers.find(x=>x.id===SEL);if(l&&l.type==='text'){const c=CV.getContext('2d'),[W]=fmt();c.font=`${l.weight||700} ${l.size}px "${l.font}","Noto Sans Telugu",sans-serif`;const w=Math.max(1,...String(l.text).split('\n').map(t=>c.measureText(t).width));l.maxW=0;l.size=Math.max(10,Math.floor(l.size*W*.9/w));if(l.align==='center')l.x=W/2;else if(l.align==='left')l.x=W*.05;else l.x=W*.95;commit();panel();draw()}return}
  if('desel' in d){SEL=null;panel();draw();return}
  if(d.bgp!=null){const [,a,b,c]=BGP[+d.bgp];Object.assign(D.bg,{c1:a,c2:b,c3:c,type:D.bg.type==='image'?'gradient':D.bg.type==='solid'?'gradient':D.bg.type});commit();panel();draw();return}
  if('bgclear' in d){D.bg.img='';if(D.bg.type==='image')D.bg.type='gradient';commit();panel();draw();return}
  if(d.style){const l=D.layers.find(x=>x.id===SEL);if(l&&l.type==='text'){Object.assign(l,STYLES[d.style]);commit();panel();draw()}return}
  if(d.pcat){PCAT=d.pcat;panel();return}
  if(d.preset!=null){const l=D.layers.find(x=>x.id===SEL);const s=(PRESETS[PCAT][+d.preset]||[])[1];if(l&&l.type==='text'&&s){applyPreset(l,s);await fontReady(l.font,l.weight,l.text);commit();panel();draw()}return}
  if(d.icon){const l=D.layers.find(x=>x.id===SEL);if(l){l.name=d.icon;commit();panel();draw()}return}
  if(t.id==='dzAi')return aiGen(t);
  if(d.aiuse!=null){const n=aiOut[+d.aiuse];if(n){D={...JSON.parse(JSON.stringify(n)),id:D.id,name:D.name};SEL=null;commit();await allImgs(D);await preloadFonts();panel();draw()}return}
  if(d.font){const l=D.layers.find(x=>x.id===SEL);if(l){l.font=d.font;await fontReady(l.font,l.weight,l.text);commit();panel();draw()}return}
  if(d.add){const c=center();
    if(d.add==='text')return addLayer(T({text:'కొత్త టెక్స్ట్',x:c.x,y:c.y-60*c.s,size:Math.round(120*c.s),align:'center',maxW:Math.round(fmt()[0]*.9)}));
    if(d.add==='storyphoto'){const u=storyFacts(STORY).photo;if(u)addLayer(IMGL({src:u,x:c.x,y:c.y,w:Math.round(600*c.s)}));return}
    if(d.add==='card'){const b=await U().cardBlob(STORY);if(b)addLayer(IMGL({src:URL.createObjectURL(b),x:c.x,y:c.y,w:Math.round(900*c.s),radius:20}));return}
    if(d.add==='icon')return addLayer({id:uid(),type:'icon',name:'mobiles',pal:'mobiles',x:c.x,y:c.y,w:Math.round(420*c.s),rot:0,shadow:true});
    return addLayer(SH({kind:d.add,x:c.x,y:c.y,w:Math.round((d.add==='bar'?600:320)*c.s),h:Math.round((d.add==='bar'?140:d.add==='arrow'?200:320)*c.s),color:d.add==='ring'?'#facc15':d.add==='burst'?'#facc15':'#e11d48'}))}
  if(t.id==='dzGen')return gen(t);
  if(d.sugg!=null){const c=center();return addLayer(T({text:suggestions[+d.sugg],x:c.x,y:c.y-70*c.s,size:Math.round(130*c.s),align:'center',stroke:'#000',strokeW:Math.round(6*c.s)}))}
  if(d.pick){SEL=d.pick;panel();draw();return}
  const idx=id=>D.layers.findIndex(l=>l.id===id);
  if(d.lup){const i=idx(d.lup);if(i<D.layers.length-1){[D.layers[i],D.layers[i+1]]=[D.layers[i+1],D.layers[i]];commit();panel();draw()}return}
  if(d.ldn){const i=idx(d.ldn);if(i>0){[D.layers[i],D.layers[i-1]]=[D.layers[i-1],D.layers[i]];commit();panel();draw()}return}
  if(d.ldup){const l=D.layers[idx(d.ldup)];const n=JSON.parse(JSON.stringify(l));n.id=uid();n.x+=40;n.y+=40;return addLayer(n)}
  if(d.lhide){const l=D.layers[idx(d.lhide)];l.hidden=!l.hidden;commit();panel();draw();return}
  if(d.ldel){D.layers.splice(idx(d.ldel),1);if(SEL===d.ldel)SEL=null;commit();panel();draw();return}
  if(t.id==='dzUndo')return undo();if(t.id==='dzRedo')return redo();
  if(t.id==='dzDl')return download(t);if(t.id==='dzSave')return save(t);
  if(d.dload){const s=saved.find(x=>x.id===d.dload);if(s){D=JSON.parse(s.json);D.id=s.id;D.name=s.name;SEL=null;HIST=[];commit();$('#dzName').value=D.name||'';await allImgs(D);await preloadFonts();panel();draw()}return}
  if(d.ddel){try{await col_().doc(d.ddel).delete()}catch(err){U().flash('Could not delete: '+(err.message||err.code))}return}
};
const onFile=async e=>{const t=e.target;if(!t.closest||!t.closest('#designRoot')||!t.files||!t.files[0])return;const f=t.files[0];t.value='';
  if('fontup' in t.dataset){const name=f.name.replace(/\.[^.]+$/,'').replace(/[^\w\u0C00-\u0C7F -]+/g,' ').trim().slice(0,40)||'My font';
    try{const buf=await f.arrayBuffer();await addFontFace(name,buf);const l=D.layers.find(x=>x.id===SEL);if(l&&l.type==='text'){l.font=name;commit()}
      const u=U();if(u.S.assets&&u.S.db&&u.S.uid){try{const a=await u.S.assets.upload(new Blob([buf],{type:f.type||'font/ttf'}));const url=a.url||('/_blob/'+a.id);const c=CUSTOM.find(x=>x.name===name);if(c)c.url=url;
        await saveProfile({fonts:CUSTOM.filter(x=>x.url).map(x=>({name:x.name,url:x.url}))});u.flash('Font "'+name+'" installed and saved.')}catch(err){u.flash('Font installed for now (could not save: '+(err.message||err.code)+').')}}
      else u.flash('Font "'+name+'" installed for this visit.');panel();draw()}catch(err){U().flash('That file is not a font this browser can read.')}return}
  if('bgup' in t.dataset){D.bg.img=await fileUrl(f);D.bg.dim=D.bg.dim??.35;commit();panel();await allImgs(D);draw();return}
  if('imgup' in t.dataset){const c=center();const u=await fileUrl(f);addLayer(IMGL({src:u,x:c.x,y:c.y,w:Math.round(600*c.s)}));await allImgs(D);draw()}};
const gen=async btn=>{const s=U().S.sample;if(!s)return;const f=storyFacts(STORY);btn.disabled=true;btn.textContent='Thinking…';
  try{const r=await s(`Write 8 short YouTube thumbnail text options for the Telugu tech channel "Uma Telugu Tech". Story: ${JSON.stringify({headline:f.en,telugu:f.te,price:f.price,product:f.name})}. Each option 2-5 words, punchy and curiosity-driven, mostly in Telugu script mixed with English tech words or numbers (e.g. "₹9,999కే 5G ఫోన్!"). Use only facts given; no invented numbers. Reply with ONLY a JSON array of strings.`,{modelTier:'quick',cache:false});
    const m=String(r.text).match(/\[[\s\S]*\]/);suggestions=m?JSON.parse(m[0]).filter(x=>typeof x==='string').slice(0,10):[]}catch(err){U().flash(err&&err.code==='rate_limited'?'Too many requests — try again in a minute.':'Could not generate text.')}
  btn.disabled=false;btn.textContent='Generate thumbnail text';panel()};
/* ---------- photo tools ---------- */
const imgCanvas=async(src,max)=>{getImg(src);const im=await IMG[src].p;if(!im)throw new Error('Photo not loaded');const sc=Math.min(1,(max||2400)/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*sc);c.height=Math.round(im.naturalHeight*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};
const toUrl=c=>new Promise(r=>c.toBlob(b=>r(URL.createObjectURL(b)),'image/png'));
const enhance=async src=>{const c=await imgCanvas(src),x=c.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,c.width,c.height),p=d.data,n=p.length/4;
  const lo=[0,0,0],hi=[255,255,255];for(let ch=0;ch<3;ch++){const hist=new Uint32Array(256);for(let i=ch;i<p.length;i+=4)hist[p[i]]++;let a=0,k=0;while(k<255&&(a+=hist[k])<n*.005)k++;lo[ch]=k;a=0;k=255;while(k>0&&(a+=hist[k])<n*.005)k--;hi[ch]=Math.max(lo[ch]+20,k)}
  for(let i=0;i<p.length;i+=4){let r=(p[i]-lo[0])*255/(hi[0]-lo[0]),g=(p[i+1]-lo[1])*255/(hi[1]-lo[1]),b=(p[i+2]-lo[2])*255/(hi[2]-lo[2]);const L=.299*r+.587*g+.114*b;r=L+(r-L)*1.18;g=L+(g-L)*1.18;b=L+(b-L)*1.18;p[i]=r;p[i+1]=g;p[i+2]=b}
  x.putImageData(d,0,0);const s=document.createElement('canvas');s.width=c.width;s.height=c.height;const sx=s.getContext('2d');sx.filter='blur(1.2px)';sx.drawImage(c,0,0);const bd=sx.getImageData(0,0,c.width,c.height).data,e=x.getImageData(0,0,c.width,c.height),q=e.data;
  for(let i=0;i<q.length;i+=4)for(let k=0;k<3;k++)q[i+k]=q[i+k]+(q[i+k]-bd[i+k])*.6;x.putImageData(e,0,0);return toUrl(c)};
const quickCut=async(src,tol)=>{const c=await imgCanvas(src,2000),x=c.getContext('2d'),W=c.width,H=c.height,d=x.getImageData(0,0,W,H),p=d.data;
  const cs=[[0,0],[W-1,0],[0,H-1],[W-1,H-1],[W>>1,0],[W>>1,H-1],[0,H>>1],[W-1,H>>1]].map(([a,b])=>{const i=(b*W+a)*4;return[p[i],p[i+1],p[i+2]]});
  const T2=(tol||40)**2,near=i=>cs.some(([r,g,b])=>(p[i]-r)**2+(p[i+1]-g)**2+(p[i+2]-b)**2<T2*3);const seen=new Uint8Array(W*H),st=[];
  for(let a=0;a<W;a++){st.push(a,(H-1)*W+a)}for(let b=0;b<H;b++){st.push(b*W,b*W+W-1)}
  while(st.length){const j=st.pop();if(seen[j])continue;seen[j]=1;if(!near(j*4))continue;p[j*4+3]=0;const a=j%W,b=(j/W)|0;if(a>0)st.push(j-1);if(a<W-1)st.push(j+1);if(b>0)st.push(j-W);if(b<H-1)st.push(j+W)}
  for(let j=0;j<W*H;j++){if(p[j*4+3]===0)continue;const a=j%W,b=(j/W)|0;if((a>0&&p[(j-1)*4+3]===0)||(a<W-1&&p[(j+1)*4+3]===0)||(b>0&&p[(j-W)*4+3]===0)||(b<H-1&&p[(j+W)*4+3]===0))p[j*4+3]=140}
  x.putImageData(d,0,0);return toUrl(c)};
let ORT=null,SESS=null;
const loadORT=()=>ORT||(ORT=new Promise((res,rej)=>{const s=document.createElement('script');s.src='ort/ort.wasm.min.js';s.onload=()=>{const o=window.ort;o.env.wasm.wasmPaths=new URL('ort/',location.href).href;o.env.wasm.numThreads=1;o.env.wasm.proxy=false;res(o)};s.onerror=()=>{ORT=null;rej(new Error('AI engine did not load'))};document.head.appendChild(s)}));
const session=()=>SESS||(SESS=loadORT().then(async o=>{const r=await fetch(new URL('ort/u2netp.b64.txt',location.href).href);if(!r.ok)throw new Error('AI model did not load');const s=atob((await r.text()).trim()),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return o.InferenceSession.create(b,{executionProviders:['wasm']})}).catch(e=>{SESS=null;throw e}));
const aiCut=async src=>{const o=await loadORT(),s=await session(),c=await imgCanvas(src,2000),W=c.width,H=c.height,N=320;
  const t=document.createElement('canvas');t.width=N;t.height=N;const tx=t.getContext('2d');tx.drawImage(c,0,0,N,N);const px=tx.getImageData(0,0,N,N).data;
  let mx=1;for(let i=0;i<px.length;i+=4)mx=Math.max(mx,px[i],px[i+1],px[i+2]);const mean=[.485,.456,.406],sd=[.229,.224,.225],arr=new Float32Array(3*N*N);
  for(let i=0;i<N*N;i++)for(let k=0;k<3;k++)arr[k*N*N+i]=(px[i*4+k]/mx-mean[k])/sd[k];
  const out=await s.run({[s.inputNames[0]]:new o.Tensor('float32',arr,[1,3,N,N])});const m=out[s.outputNames[0]].data;let a=Infinity,b=-Infinity;for(let i=0;i<N*N;i++){a=Math.min(a,m[i]);b=Math.max(b,m[i])}
  const mk=tx.createImageData(N,N);for(let i=0;i<N*N;i++){const v=(m[i]-a)/((b-a)||1);mk.data[i*4+3]=Math.max(0,Math.min(255,(v-.08)/.84*255))}tx.putImageData(mk,0,0);
  const x=c.getContext('2d',{willReadFrequently:true});x.globalCompositeOperation='destination-in';x.imageSmoothingQuality='high';x.drawImage(t,0,0,W,H);x.globalCompositeOperation='source-over';
  const prev=BR;BR={W,H,work:c};try{cleanSpots(.012)}finally{BR=prev}return toUrl(c)};
const GRADES={tealorange:['Teal & orange',{con:1.15,sat:1.1,sh:[0,.1,.14],hi:[.14,.06,-.04]}],blockbuster:['Blockbuster',{con:1.25,sat:1.15,sh:[0,.08,.15],hi:[.16,.08,0],vig:.45}],warmfilm:['Warm film',{con:1.05,sat:.95,hi:[.1,.05,-.02],fade:.08,grain:.05}],
 coolnight:['Cool night',{con:1.1,sat:.85,bri:-.05,sh:[0,.04,.16],hi:[-.02,.03,.1]}],bleach:['Bleach bypass',{con:1.35,sat:.45}],moody:['Moody dark',{con:1.2,sat:.75,bri:-.08,sh:[.02,.04,.08],fade:.05,vig:.5}],golden:['Golden hour',{con:1.05,sat:1.2,bri:.03,hi:[.16,.09,-.04],sh:[.06,.02,-.02]}],
 noir:['Film noir',{bw:1,con:1.45,vig:.5,grain:.04}],vintage:['Vintage',{con:.92,sat:.8,fade:.12,hi:[.1,.06,0],sh:[.06,.02,.08],grain:.07,vig:.3}],matrix:['Matrix green',{con:1.15,sat:.7,sh:[-.04,.1,-.02],hi:[-.02,.12,-.02]}],cyberpunk:['Cyberpunk',{con:1.15,sat:1.25,sh:[.12,0,.16],hi:[-.04,.08,.14]}],
 sunsetpop:['Sunset pop',{con:1.1,sat:1.35,hi:[.14,.02,.04],sh:[.08,0,.1]}],pastel:['Pastel',{con:.85,sat:.8,bri:.06,fade:.12}],hdr:['HDR pop',{con:1.3,sat:1.35}],desert:['Desert',{con:1.05,sat:.9,hi:[.12,.07,-.04],sh:[.06,.03,0],fade:.04}],arctic:['Arctic',{con:1.05,sat:.7,bri:.04,hi:[-.02,.04,.1],sh:[0,.03,.08]}]};
const gradeCanvas=(c,g,amt)=>{const x=c.getContext('2d',{willReadFrequently:true}),W=c.width,H=c.height,d=x.getImageData(0,0,W,H),p=d.data,a=amt??1,R=rnd(5),sh=g.sh||[0,0,0],hi=g.hi||[0,0,0];
  for(let i=0,j=0;i<p.length;i+=4,j++){const o0=p[i]/255,o1=p[i+1]/255,o2=p[i+2]/255;let v=[o0,o1,o2];const b=g.bri||0;v=v.map(q=>q+b);let L=.299*v[0]+.587*v[1]+.114*v[2];if(g.bw)v=[L,L,L];
    const con=g.con||1;v=v.map(q=>(q-.5)*con+.5);L=.299*v[0]+.587*v[1]+.114*v[2];const s=g.sat??1;v=v.map(q=>L+(q-L)*s);const Lc=Math.max(0,Math.min(1,L));v=v.map((q,k)=>q+sh[k]*2*(1-Lc)**2+hi[k]*2*Lc**2);
    if(g.fade)v=v.map(q=>q*(1-g.fade)+g.fade*.9*(.2+q*.0));if(g.grain){const n=(R()-.5)*g.grain;v=v.map(q=>q+n)}
    if(g.vig){const X=(j%W)/W-.5,Y=((j/W)|0)/H-.5,f=1-g.vig*(X*X+Y*Y)*2.2;v=v.map(q=>q*f)}
    p[i]=255*(o0+(v[0]-o0)*a);p[i+1]=255*(o1+(v[1]-o1)*a);p[i+2]=255*(o2+(v[2]-o2)*a)}x.putImageData(d,0,0);return c};
const gradeImg=async(src,key,amt)=>toUrl(gradeCanvas(await imgCanvas(src,2400),GRADES[key][1],amt));
const drawGradePrev=()=>{const l=D&&D.layers.find(x=>x.id===SEL);if(!l||l.type!=='image')return;const base=l.gbase||l.src;
  document.querySelectorAll('canvas[data-gprev]').forEach(async cv=>{try{const c=await imgCanvas(base,120);const k=cv.dataset.gprev;if(k!=='none')gradeCanvas(c,GRADES[k][1],1);const x=cv.getContext('2d');const sc=Math.max(cv.width/c.width,cv.height/c.height);x.drawImage(c,(cv.width-c.width*sc)/2,(cv.height-c.height*sc)/2,c.width*sc,c.height*sc)}catch{}})};
const applyGrade=async(l,key,amt)=>{if(!l.gbase)l.gbase=l.src;if(!l.orig)l.orig=l.src;if(key==='none'){l.src=l.gbase;l.grade='';l.gbase='';}else{const u=await gradeImg(l.gbase,key,amt);l.src=u;l.grade=key;getImg(u);await IMG[u].p}commit();panel();draw()};
/* crop */
let CROP=null;
const openCrop=async l=>{getImg(l.src);const im=await IMG[l.src].p;if(!im)return;let m=$('#dzCrop');if(!m){m=document.createElement('div');m.id='dzCrop';m.className='pv';document.body.appendChild(m)}
  m.hidden=false;m.innerHTML=`<div class="pvbox" style="width:min(1000px,100%)"><div class="dz-cropw"><canvas id="dzCropCv" style="max-width:100%;max-height:70vh;display:block;margin:auto;touch-action:none;cursor:move"></canvas></div>
  <div class="pvbar"><span class="dz-inl" style="flex-wrap:wrap">${[['free','Free'],['1','1:1'],['1.7778','16:9'],['0.5625','9:16'],['1.3333','4:3'],['0.75','3:4'],['1.5','3:2']].map(([v,n])=>`<button class="b alt" data-cra="${v}">${n}</button>`).join('')}</span><span style="flex:1"></span><button class="b alt" data-crx>Cancel</button><button class="b" data-crok>Apply crop</button></div></div>`;
  const cv=$('#dzCropCv'),W=im.naturalWidth,H=im.naturalHeight,sc=Math.min(1,1600/Math.max(W,H));cv.width=Math.round(W*sc);cv.height=Math.round(H*sc);CROP={l,im,sc,r:{x:W*.1,y:H*.1,w:W*.8,h:H*.8},ar:0,drag:null};drawCrop();
  const P=e=>{const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)/b.width*W,y:(e.clientY-b.top)/b.height*H}};
  cv.onpointerdown=e=>{const p=P(e),r=CROP.r,t=Math.max(W,H)*.04;const corners={nw:[r.x,r.y],ne:[r.x+r.w,r.y],sw:[r.x,r.y+r.h],se:[r.x+r.w,r.y+r.h]};let mode='move';for(const [k,[a,b]] of Object.entries(corners))if(Math.hypot(p.x-a,p.y-b)<t)mode=k;CROP.drag={mode,p,r:{...r}};cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{const D2=CROP.drag;if(!D2)return;const p=P(e),dx=p.x-D2.p.x,dy=p.y-D2.p.y,o=D2.r;let r={...o};
    if(D2.mode==='move'){r.x=Math.max(0,Math.min(W-o.w,o.x+dx));r.y=Math.max(0,Math.min(H-o.h,o.y+dy))}
    else{let x1=o.x,y1=o.y,x2=o.x+o.w,y2=o.y+o.h;if(D2.mode.includes('w'))x1=Math.min(x2-20,Math.max(0,x1+dx));if(D2.mode.includes('e'))x2=Math.max(x1+20,Math.min(W,x2+dx));if(D2.mode.includes('n'))y1=Math.min(y2-20,Math.max(0,y1+dy));if(D2.mode.includes('s'))y2=Math.max(y1+20,Math.min(H,y2+dy));r={x:x1,y:y1,w:x2-x1,h:y2-y1};
      if(CROP.ar){r.h=r.w/CROP.ar;if(r.y+r.h>H){r.h=H-r.y;r.w=r.h*CROP.ar}}}
    CROP.r=r;drawCrop()};
  cv.onpointerup=()=>{CROP.drag=null}};
const drawCrop=()=>{const cv=$('#dzCropCv');if(!cv||!CROP)return;const c=cv.getContext('2d'),s=CROP.sc,r=CROP.r;c.drawImage(CROP.im,0,0,cv.width,cv.height);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,0,cv.width,r.y*s);c.fillRect(0,(r.y+r.h)*s,cv.width,cv.height);c.fillRect(0,r.y*s,r.x*s,r.h*s);c.fillRect((r.x+r.w)*s,r.y*s,cv.width,r.h*s);
  c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(r.x*s,r.y*s,r.w*s,r.h*s);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1;for(const f of[1/3,2/3]){c.beginPath();c.moveTo((r.x+r.w*f)*s,r.y*s);c.lineTo((r.x+r.w*f)*s,(r.y+r.h)*s);c.moveTo(r.x*s,(r.y+r.h*f)*s);c.lineTo((r.x+r.w)*s,(r.y+r.h*f)*s);c.stroke()}
  c.fillStyle='#fff';[[r.x,r.y],[r.x+r.w,r.y],[r.x,r.y+r.h],[r.x+r.w,r.y+r.h]].forEach(([a,b])=>{c.beginPath();c.arc(a*s,b*s,9,0,7);c.fill()})};
const cropClick=async e=>{const t=e.target.closest('#dzCrop button');if(!t||!CROP)return;const d=t.dataset;
  if(d.cra){const W=CROP.im.naturalWidth,H=CROP.im.naturalHeight;CROP.ar=d.cra==='free'?0:+d.cra;if(CROP.ar){let w=W*.8,h=w/CROP.ar;if(h>H*.9){h=H*.9;w=h*CROP.ar}CROP.r={x:(W-w)/2,y:(H-h)/2,w,h}}drawCrop();return}
  if('crx' in d){$('#dzCrop').hidden=true;CROP=null;return}
  if('crok' in d){const {l,im,r}=CROP,c=document.createElement('canvas');c.width=Math.round(r.w);c.height=Math.round(r.h);c.getContext('2d').drawImage(im,r.x,r.y,r.w,r.h,0,0,c.width,c.height);const u=await toUrl(c);if(!l.orig)l.orig=l.src;l.src=u;l.gbase='';l.grade='';getImg(u);await IMG[u].p;$('#dzCrop').hidden=true;CROP=null;commit();panel();draw()}};
document.addEventListener('click',cropClick);
/* brush refine */
let BR=null;
const openBrush=async l=>{getImg(l.src);const cur=await IMG[l.src].p;const osrc=l.orig||l.src;getImg(osrc);const org=await IMG[osrc].p;if(!cur)return;
  const sc=Math.min(1,2000/Math.max(cur.naturalWidth,cur.naturalHeight)),W=Math.round(cur.naturalWidth*sc),H=Math.round(cur.naturalHeight*sc);
  const work=document.createElement('canvas');work.width=W;work.height=H;work.getContext('2d').drawImage(cur,0,0,W,H);const orig=document.createElement('canvas');orig.width=W;orig.height=H;orig.getContext('2d').drawImage(org||cur,0,0,W,H);
  let m=$('#dzBrush');if(!m){m=document.createElement('div');m.id='dzBrush';m.className='pv';document.body.appendChild(m)}m.hidden=false;
  BR={l,W,H,work,orig,mode:'erase',size:Math.round(Math.max(W,H)*.03),soft:50,zoom:1,bgv:'check',undo:[],last:null};
  m.innerHTML=`<div class="pvbox" style="width:min(1200px,100%)"><div class="pvbar"><b>🖌 Brush: clean up the cut-out</b><span class="note" style="color:#cbd5e1">Paint with <b>Erase</b> to remove leftovers, <b>Restore</b> to bring parts back</span></div>
   <div class="dz-brw" id="dzBrW"><canvas id="dzBrCv"></canvas></div>
   <div class="pvbar dz-brbar"><button class="b" data-brm="erase">Erase</button><button class="b alt" data-brm="restore">Restore</button>
    <label>Size <input type="range" id="dzBrSize" min="4" max="${Math.round(Math.max(W,H)*.2)}" value="${BR.size}"></label><label>Softness <input type="range" id="dzBrSoft" min="0" max="100" value="50"></label><label>Zoom <input type="range" id="dzBrZoom" min="1" max="5" step=".25" value="1"></label>
    <span class="dz-inl">${['check','black','white','green'].map(v=>`<button class="b alt" data-brbg="${v}" title="Preview background">${v==='check'?'▦':v==='black'?'■':v==='white'?'□':'🟩'}</button>`).join('')}</span>
    <button class="b alt" data-brspots>Remove leftover spots</button><button class="b alt" data-bredge>Smooth edges</button><button class="b alt" data-brundo>Undo</button><span style="flex:1"></span><button class="b alt" data-brx>Cancel</button><button class="b" data-brok>Apply</button></div></div>`;
  const cv=$('#dzBrCv');cv.width=W;cv.height=H;brushView();
  const P=e=>{const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)/b.width*W,y:(e.clientY-b.top)/b.height*H}};
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);const x=BR.work.getContext('2d');BR.undo.push(x.getImageData(0,0,W,H));if(BR.undo.length>12)BR.undo.shift();BR.last=P(e);dab(BR.last);brushView(BR.last)};
  cv.onpointermove=e=>{const p=P(e);if(BR.last){const d=Math.hypot(p.x-BR.last.x,p.y-BR.last.y),st=Math.max(1,BR.size*.25);for(let t=st;t<=d;t+=st)dab({x:BR.last.x+(p.x-BR.last.x)*t/d,y:BR.last.y+(p.y-BR.last.y)*t/d});dab(p);BR.last=p}brushView(p)};
  cv.onpointerup=cv.onpointercancel=()=>{BR.last=null};cv.onpointerleave=()=>{if(!BR.last)brushView()}};
const dab=p=>{const r=BR.size/2,x=BR.work.getContext('2d'),hard=1-BR.soft/100;
  if(BR.mode==='erase'){x.save();x.globalCompositeOperation='destination-out';const g=x.createRadialGradient(p.x,p.y,r*hard*.95,p.x,p.y,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill();x.restore()}
  else{const s=Math.ceil(r*2)+2,t=document.createElement('canvas');t.width=s;t.height=s;const tx=t.getContext('2d');tx.drawImage(BR.orig,p.x-s/2,p.y-s/2,s,s,0,0,s,s);tx.globalCompositeOperation='destination-in';const g=tx.createRadialGradient(s/2,s/2,r*hard*.95,s/2,s/2,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');tx.fillStyle=g;tx.fillRect(0,0,s,s);x.drawImage(t,p.x-s/2,p.y-s/2)}};
const brushView=p=>{const cv=$('#dzBrCv');if(!cv||!BR)return;const c=cv.getContext('2d'),{W,H}=BR;
  if(BR.bgv==='check'){const z=Math.max(8,Math.round(Math.max(W,H)/60));for(let y=0;y<H;y+=z)for(let x=0;x<W;x+=z){c.fillStyle=((x/z+y/z)&1)?'#cbd5e1':'#f8fafc';c.fillRect(x,y,z,z)}}else{c.fillStyle={black:'#000',white:'#fff',green:'#00b140'}[BR.bgv];c.fillRect(0,0,W,H)}
  if(BR.mode==='restore'){c.globalAlpha=.25;c.drawImage(BR.orig,0,0);c.globalAlpha=1}c.drawImage(BR.work,0,0);
  if(p){c.lineWidth=Math.max(2,W/500);c.strokeStyle=BR.mode==='erase'?'#ef4444':'#22c55e';c.beginPath();c.arc(p.x,p.y,BR.size/2,0,7);c.stroke();c.setLineDash([6,6]);c.strokeStyle='#fff';c.stroke();c.setLineDash([])}};
const cleanSpots=(f=.03)=>{const {W,H}=BR,x=BR.work.getContext('2d',{willReadFrequently:true}),d=x.getImageData(0,0,W,H),p=d.data,lab=new Int32Array(W*H),sizes=[0];let n=0;
  for(let i=0;i<W*H;i++){if(lab[i]||p[i*4+3]<40)continue;n++;let cnt=0;const st=[i];lab[i]=n;while(st.length){const j=st.pop();cnt++;const a=j%W,b=(j/W)|0;for(const k of[a>0?j-1:-1,a<W-1?j+1:-1,b>0?j-W:-1,b<H-1?j+W:-1])if(k>=0&&!lab[k]&&p[k*4+3]>=40){lab[k]=n;st.push(k)}}sizes.push(cnt)}
  const big=Math.max(...sizes);for(let i=0;i<W*H;i++){const L=lab[i];if(L&&sizes[L]<big*f)p[i*4+3]=0;else if(!L&&p[i*4+3]<40)p[i*4+3]=0}x.putImageData(d,0,0)};
const smoothEdges=()=>{const {W,H}=BR,t=document.createElement('canvas');t.width=W;t.height=H;const tx=t.getContext('2d');tx.filter=`blur(${Math.max(1,Math.round(Math.max(W,H)/900))}px)`;tx.drawImage(BR.work,0,0);const x=BR.work.getContext('2d',{willReadFrequently:true}),a=tx.getImageData(0,0,W,H).data,d=x.getImageData(0,0,W,H);for(let i=3;i<a.length;i+=4)d.data[i]=Math.min(d.data[i],a[i]*1.15);x.putImageData(d,0,0)};
const brushClick=async e=>{const t=e.target.closest('#dzBrush button');if(!t||!BR)return;const d=t.dataset,x=BR.work.getContext('2d',{willReadFrequently:true}),snap=()=>{BR.undo.push(x.getImageData(0,0,BR.W,BR.H));if(BR.undo.length>12)BR.undo.shift()};
  if(d.brm){BR.mode=d.brm;document.querySelectorAll('#dzBrush [data-brm]').forEach(b=>b.className='b'+(b.dataset.brm===BR.mode?'':' alt'));brushView();return}
  if(d.brbg){BR.bgv=d.brbg;brushView();return}
  if('brspots' in d){snap();cleanSpots();brushView();return}if('bredge' in d){snap();smoothEdges();brushView();return}
  if('brundo' in d){const u=BR.undo.pop();if(u){x.putImageData(u,0,0);brushView()}return}
  if('brx' in d){$('#dzBrush').hidden=true;BR=null;return}
  if('brok' in d){const {l}=BR;const u=await toUrl(BR.work);if(!l.orig)l.orig=l.src;l.src=u;l.gbase='';l.grade='';if(l.shape!=='cutout'){Object.assign(l,{shape:'cutout',borderW:0,radius:0});if(l.outlineW==null){l.outlineW=Math.max(4,Math.round(fmt()[0]/220));l.outlineColor='#ffffff'}}getImg(u);await IMG[u].p;$('#dzBrush').hidden=true;BR=null;commit();panel();draw()}};
document.addEventListener('click',brushClick);
document.addEventListener('input',e=>{if(!BR)return;if(e.target.id==='dzBrSize')BR.size=+e.target.value;if(e.target.id==='dzBrSoft')BR.soft=+e.target.value;if(e.target.id==='dzBrZoom'){BR.zoom=+e.target.value;const cv=$('#dzBrCv');cv.style.width=(BR.zoom*100)+'%';cv.style.maxWidth='none';cv.style.maxHeight=BR.zoom>1?'none':''}});
const photoOp=async(btn,fn)=>{const l=D.layers.find(x=>x.id===SEL);if(!l||l.type!=='image'||!l.src)return;const old=btn.textContent;btn.disabled=true;btn.textContent='Working…';
  try{const u=await fn(l.src);if(!l.orig)l.orig=l.src;l.src=u;l.gbase='';l.grade='';if(fn!==enhance){Object.assign(l,{shape:'cutout',borderW:0,radius:0,shadow:true});if(l.outlineW==null){l.outlineW=Math.max(4,Math.round(fmt()[0]/220));l.outlineColor='#ffffff'}}getImg(u);await IMG[u].p;commit();panel();draw()}catch(err){U().flash((err&&err.message)||'Could not process this photo.')}btn.disabled=false;btn.textContent=old};
const EXPR=['Happy','Surprised','Shocked','Doubt','Thinking','Excited','Pointing','Thumbs up','Angry','Sad','Confused','Neutral'];
let FACES=[];
const saveProfile=async patch=>{const u=U();if(!u.S.db||!u.S.uid)throw new Error('Sign in to save');const ref=u.S.db.doc('data/users/'+u.S.uid+'/profile');let cur={};try{const s=await ref.get();if(s.exists)cur={...s.data()}}catch{}await ref.set({...cur,...patch})};
const cutFx=l=>l.shape==='cutout'?`<div class="dz-qh"><b>Cut-out effects</b><span class="note">Like pro thumbnails: outline, glow, shadow</span></div><div class="dz-qrow">
   <label>Outline (sticker edge) <span class="dz-inl">${col('outlineColor',l.outlineColor||'#ffffff')}${rng('outlineW',l.outlineW||0,0,60)}</span></label>
   <label>Glow <span class="dz-inl">${chk('useGlow',!!l.glowC)}${col('glowC',l.glowC||'#a3e635')}${rng('glowS',l.glowS??50,0,100)}</span></label>
   <label>Rim light <span class="dz-inl">${chk('useRim',!!l.rimC)}${col('rimC',l.rimC||'#fde68a')}</span></label><label>Drop shadow ${chk('shadow',l.shadow)}</label></div>
   <div class="dz-tpl">${[['white','White sticker',{outlineW:10,outlineColor:'#ffffff',glowC:'',rimC:'',shadow:true}],['glow','Neon glow',{outlineW:4,outlineColor:'#ffffff',glowC:'#22d3ee',glowS:70,shadow:false}],['yellow','Yellow pop',{outlineW:12,outlineColor:'#facc15',glowC:'',shadow:true}],['dark','Dark edge',{outlineW:6,outlineColor:'#000000',glowC:'',shadow:true}],['rim','Rim light',{outlineW:0,rimC:'#fde68a',glowC:'#fde68a',glowS:30,shadow:true}],['clean','Clean',{outlineW:0,glowC:'',rimC:'',shadow:true}]].map(([k,n])=>`<button class="chip" data-cfx="${k}">${n}</button>`).join('')}</div>`:'';
const CFX={white:{outlineW:10,outlineColor:'#ffffff',glowC:'',rimC:'',shadow:true},glow:{outlineW:4,outlineColor:'#ffffff',glowC:'#22d3ee',glowS:70,rimC:'',shadow:false},yellow:{outlineW:12,outlineColor:'#facc15',glowC:'',rimC:'',shadow:true},dark:{outlineW:6,outlineColor:'#000000',glowC:'',rimC:'',shadow:true},rim:{outlineW:0,rimC:'#fde68a',glowC:'#fde68a',glowS:30,shadow:true},clean:{outlineW:0,glowC:'',rimC:'',shadow:true}};
const roleBox=l=>`<div class="dz-qh"><b>Person + product layout</b><span class="note">Tag each photo, then pick a focus</span></div><div class="dz-tpl"><span class="note">This photo is:</span><button class="chip ${l.role==='person'?'on':''}" data-role="person">👤 Person</button><button class="chip ${l.role==='product'?'on':''}" data-role="product">📱 Product</button><button class="chip ${!l.role?'on':''}" data-role="">Other</button></div>
  <div class="dz-tpl"><button class="b alt" data-lay="human">Human focus</button><button class="b alt" data-lay="balanced">Balanced</button><button class="b alt" data-lay="product">Product focus</button></div>
  ${l.role==='person'?`<div class="dz-qh"><b>My expressions</b><span class="note">Save cut-out photos of yourself once, swap any time</span></div><div class="dz-tpl">${FACES.map((f,i)=>`<button class="dz-face" data-face="${i}" title="${esc(f.expr)}"><img src="${esc(f.url)}" alt=""><span>${esc(f.expr)}</span></button>`).join('')||'<span class="note">No saved expressions yet.</span>'}</div>
   <div class="dz-tpl"><select id="dzExpr">${EXPR.map(e=>`<option>${e}</option>`).join('')}</select><button class="b alt" data-savexpr>Save this photo as expression</button>${FACES.length?'<button class="chip" data-manfaces>Manage</button>':''}</div>`:''}`;
const photoTools=l=>`${roleBox(l)}${cutFx(l)}<div class="dz-tpl"><button class="b alt" data-ph="crop">✂ Crop</button><button class="b alt" data-ph="enhance">✨ Enhance photo</button><button class="b alt" data-ph="ai">Remove background (AI)</button><button class="b alt" data-ph="quick">Remove plain background</button><button class="b alt" data-ph="brush">🖌 Brush erase / restore</button>${l.orig?'<button class="b alt" data-ph="restore">Restore original</button>':''}</div><label class="dz-f"><span>Plain-bg tolerance</span>${rng('cutTol',l.cutTol||40,5,120)}</label>
  <div class="dz-qh"><b>Cinematic colour</b><span class="note">${l.grade?'Now: '+GRADES[l.grade][0]:'Pick a look'}</span></div>
  <div class="dz-grades">${[['none','Original'],...Object.entries(GRADES).map(([k,[n]])=>[k,n])].map(([k,n])=>`<button class="dz-gb ${(l.grade||'none')===k?'on':''}" data-grade="${k}"><canvas width="96" height="60" data-gprev="${k}"></canvas><span>${esc(n)}</span></button>`).join('')}</div>
  ${l.grade?`<label class="dz-f"><span>Look strength</span>${rng('gAmt',l.gAmt??100,10,100)}</label>`:''}`;
const layout=async mode=>{const [W,H]=fmt();const imgs=D.layers.filter(l=>l.type==='image'&&l.src);let person=imgs.find(l=>l.role==='person'),prods=imgs.filter(l=>l.role==='product');
  if(!person&&!prods.length){U().flash('Tag your photos first: select a photo and press 👤 Person or 📱 Product.');return}
  const dims=async l=>{getImg(l.src);const im=await IMG[l.src].p;return im?im.naturalWidth/im.naturalHeight:1};
  const place=async(l,hh,x,yBottom,rot)=>{const ar=await dims(l);const h2=H*hh;l.w=Math.round(h2*ar);if(l.w>W*.9){l.w=Math.round(W*.9)}const hReal=l.w/ar;l.x=W*x;l.y=yBottom-hReal/2;l.rot=rot||0};
  if(person)D.layers=D.layers.filter(l=>!l.hint);
  const n=prods.length,P={human:{ph:.98,pp:.36},balanced:{ph:.84,pp:.58},product:{ph:.7,pp:.82}}[mode];
  if(person)await place(person,P.ph,mode==='product'&&n===1?.3:.5,H*1.02,0);
  const xs=n===1?[mode==='product'?.66:(person?.76:.5)]:n===2?[.2,.8]:prods.map((_,i)=>(i+1)/(n+1));
  for(let i=0;i<n;i++){const yB=mode==='human'?H*.97:mode==='balanced'?H*.95:H*.94;await place(prods[i],P.pp,xs[i],yB,n>1?(i===0?-8:8):(mode==='product'?-4:6))}
  const order=l=>l.type==='image'&&l.role==='person'?1:l.type==='image'&&l.role==='product'?(mode==='product'?2:2):l.type==='text'||l.type==='sym'?3:0;
  D.layers.sort((a,b)=>order(a)-order(b));commit();panel();draw();U().flash({human:'Human focus',balanced:'Balanced',product:'Product focus'}[mode]+' layout applied.')};
const okC=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v)?v:null;
const num=(v,a,b,d)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):d};
const ALLF=[...FONTS_TE,...FONTS_EN];/* AI uses built-in fonts */
const clean=(raw,fk,photo)=>{const [W,H]=FORMATS[fk];const b=raw&&raw.bg||{};
  const d={format:fk,bg:{type:['gradient','solid','split'].includes(b.type)?b.type:'gradient',c1:okC(b.c1)||'#0b1437',c2:okC(b.c2)||'#1d4ed8',c3:okC(b.c3)||okC(b.c2)||'#0ea5e9',angle:num(b.angle,0,360,135),pattern:PATTERNS.includes(b.pattern)?b.pattern:'none',vignette:!!b.vignette},layers:[]};
  let usedPhoto=false;
  for(const l of (Array.isArray(raw&&raw.layers)?raw.layers:[]).slice(0,10)){
    if(l.type==='text'&&l.text){d.layers.push(T({text:String(l.text).slice(0,80),font:ALLF.includes(l.font)?l.font:'Anek Telugu',weight:[400,700,800,900].includes(+l.weight)?+l.weight:800,size:num(l.size,20,Math.round(H*.4),Math.round(H*.1)),color:okC(l.color)||'#ffffff',color2:okC(l.color2)||'',stroke:okC(l.stroke)||'#000000',strokeW:num(l.strokeW,0,20,0),effect:EFFECTS.some(e=>e[0]===l.effect)?l.effect:'none',fx1:okC(l.fx1)||'#22d3ee',box:!!l.box,boxColor:okC(l.boxColor)||'#e11d48',align:['left','center','right'].includes(l.align)?l.align:'left',x:num(l.x,0,W,W*.06),y:num(l.y,0,H,H*.1),maxW:num(l.maxW,0,W,0),rot:num(l.rot,-30,30,0),shadow:l.shadow!==false}))}
    else if(l.type==='shape'){d.layers.push(SH({kind:['bar','circle','ring','arrow','burst'].includes(l.kind)?l.kind:'bar',x:num(l.x,0,W,W/2),y:num(l.y,0,H,H/2),w:num(l.w,10,W*1.2,W*.3),h:num(l.h,10,H*1.2,H*.15),color:okC(l.color)||'#e11d48',rot:num(l.rot,-180,180,0),radius:l.kind==='bar'&&+l.w>=W*.95?0:undefined}))}
    else if(l.type==='icon'){d.layers.push({id:uid(),type:'icon',name:U().ICONS.includes(l.name)?l.name:'mobiles',pal:U().PALS.includes(l.pal)?l.pal:'mobiles',x:num(l.x,0,W,W*.7),y:num(l.y,0,H,H/2),w:num(l.w,40,W,H*.5),rot:num(l.rot,-45,45,0),shadow:true})}
    else if(l.type==='photo'&&photo&&!usedPhoto){usedPhoto=true;d.layers.push(IMGL({src:photo,x:num(l.x,0,W,W*.72),y:num(l.y,0,H,H/2),w:num(l.w,60,W,H*.6),rot:num(l.rot,-20,20,0),shape:l.shape==='circle'?'circle':'rounded',radius:28,borderW:num(l.borderW,0,30,8),borderColor:okC(l.borderColor)||'#ffffff',glowC:okC(l.glow)||''}))}
  }
  if(photo&&!usedPhoto)d.layers.unshift(IMGL({src:photo,x:W*.74,y:H*.52,w:H*.62,borderW:8}));
  return d};
const aiGen=async btn=>{const s=U().S.sample;if(!s)return;const [W,H]=fmt();const f=storyFacts(STORY),photo=aiPhoto();btn.disabled=true;btn.textContent='Designing…';
  const prompt=`You are a top YouTube thumbnail designer for "Uma Telugu Tech", a Telugu tech channel. Design 3 DIFFERENT, bold, high-contrast thumbnails on a ${W}x${H} canvas (pixels, origin top-left).
Request: ${aiPrompt||'eye-catching thumbnail for this story'}
Story facts (use only these facts, never invent prices or specs): ${JSON.stringify({headline:f.en,telugu:f.te,price:f.price,product:f.name})}
${photo?'The creator HAS a product photo: include exactly one {"type":"photo"} layer positioned well (not covering the main text).':'No photo: use an icon layer as the hero visual.'}
Rules: 1-3 short text layers (2-5 words each), mostly Telugu script mixed with English/numbers; main text huge (size ${Math.round(H*.12)}-${Math.round(H*.22)}); keep everything inside the canvas with margins; strong colour contrast; use effects and outlines like real thumbnails.
Return ONLY a JSON array of 3 objects of this shape:
{"bg":{"type":"gradient|solid|split","c1":"#rrggbb","c2":"#rrggbb","c3":"#rrggbb","angle":0-360,"pattern":"none|grid|dots|rays|lines","vignette":true},
 "layers":[{"type":"text","text":"...","font":"one of ${ALLF.join(', ')}","weight":400|700|800|900,"size":px,"color":"#rrggbb","color2":"#rrggbb or empty","stroke":"#rrggbb","strokeW":0-20,"effect":"none|double|glow|neon|3d|long|sticker","fx1":"#rrggbb","box":false,"boxColor":"#rrggbb","align":"left|center|right","x":px,"y":px (top of text; x is left edge for left align, centre for center align),"maxW":px},
  {"type":"shape","kind":"bar|circle|ring|arrow|burst","x":centre px,"y":centre px,"w":px,"h":px,"color":"#rrggbb","rot":deg},
  {"type":"icon","name":"one of ${U().ICONS.join(', ')}","pal":"one of ${U().PALS.join(', ')}","x":centre px,"y":centre px,"w":px},
  {"type":"photo","x":centre px,"y":centre px,"w":px,"shape":"rounded|circle","rot":deg,"borderW":0-20,"borderColor":"#rrggbb","glow":"#rrggbb or empty"}]}
Layers are drawn in order (first = back).`;
  try{const r=await s(prompt,{modelTier:'default',cache:false});const m=String(r.text).match(/\[[\s\S]*\]/);const arr=m?JSON.parse(m[0]):[];
    aiOut=arr.slice(0,3).map(x=>clean(x,D.format,photo));if(!aiOut.length)U().flash('The AI did not return designs — try again.');
    await Promise.all(aiOut.map(d=>Promise.all(d.layers.filter(l=>l.type==='text').map(l=>fontReady(l.font,l.weight,l.text)))))}
  catch(err){U().flash(err&&err.code==='rate_limited'?'Too many requests — try again in a minute.':'AI design failed — try again.')}
  btn.disabled=false;btn.textContent='Generate 3 designs';panel()};
const render=async()=>{const [W,H]=fmt();await allImgs(D);await preloadFonts();const c=document.createElement('canvas');c.width=W;c.height=H;drawDesign(c.getContext('2d'),D,null);return new Promise(r=>c.toBlob(r,'image/png'))};
const download=async btn=>{btn.disabled=true;btn.textContent='Preparing…';try{const b=await render();if(b)await U().saveFile((D.name||'uma-design').replace(/[^A-Za-z0-9ఀ-౿]+/g,'-').slice(0,60)+'-'+D.format+'.png',b)}catch(err){U().flash('Could not export: '+(err.message||''))}btn.disabled=false;btn.textContent='Download PNG'};
const col_=()=>{const u=U();return u.S.db.doc('data/users/'+u.S.uid+'/profile').collection('designs')};
const persistBlobs=async()=>{const a=U().S.assets;const fix=async src=>{if(!src||!src.startsWith('blob:'))return src;if(!a)return null;const b=await (await fetch(src)).blob();const r=await a.upload(b);return r.url||('/_blob/'+r.id)};
  D.bg.img=await fix(D.bg.img)||'';for(const l of D.layers)if(l.type==='image'){const n=await fix(l.src);if(n)l.src=n;l.orig=l.orig?(await fix(l.orig)||''):'';l.gbase=l.gbase?(await fix(l.gbase)||''):''}};
const save=async btn=>{const u=U();if(!u.S.db||!u.S.uid){u.flash('Sign in to save designs.');return}btn.disabled=true;btn.textContent='Saving…';
  try{await persistBlobs();const clean=JSON.parse(JSON.stringify(D,(k,v)=>k==='_box'?undefined:v));const data={name:D.name||'Untitled',format:D.format,json:JSON.stringify(clean),at:new Date().toISOString()};
    if(D.id)await col_().doc(D.id).set(data);else{const r=await col_().add(data);D.id=r.id}u.flash(u.S.assets?'Design saved.':'Saved — photos you added stay only on this device.')}catch(err){u.flash('Save failed: '+(err.message||err.code))}
  btn.disabled=false;btn.textContent='Save design'};
const keys=e=>{if(!$('#designRoot')||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();return}
  const l=D&&D.layers.find(x=>x.id===SEL);if(!l)return;const st=e.shiftKey?20:4;
  if(e.key==='Delete'||e.key==='Backspace'){D.layers=D.layers.filter(x=>x!==l);SEL=null;commit();panel();draw();e.preventDefault()}
  else if(e.key.startsWith('Arrow')){l.x+=e.key==='ArrowLeft'?-st:e.key==='ArrowRight'?st:0;l.y+=e.key==='ArrowUp'?-st:e.key==='ArrowDown'?st:0;draw();e.preventDefault();clearTimeout(keys.t);keys.t=setTimeout(commit,400)}};
let wired=false;
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.sec&&d.closest('#dzPanel'))OPEN[d.dataset.sec]=d.open},true);
window.UMA_design={refresh(){const a=document.activeElement;if($('#dzPanel')&&!(a&&a.closest&&a.closest('#dzPanel')&&['INPUT','TEXTAREA','SELECT'].includes(a.tagName)))panel()},mount(root){
  if(!D){D={id:null,name:'',format:'thumb',bg:{},layers:[]};applyTpl('launch')}
  root.innerHTML=html();bind();panel();
  [...FONTS_TE,...FONTS_EN].forEach(ensureFont);document.fonts.ready.then(draw);
  if(!wired){wired=true;document.addEventListener('input',e=>onInput(e,false));document.addEventListener('change',e=>{if(e.target.type==='file')onFile(e);else onInput(e,true)});document.addEventListener('click',onClick);document.addEventListener('keydown',keys)}
  const u0=U();if(u0.S.db&&u0.S.uid&&!CUSTOM.length)try{u0.S.db.doc('data/users/'+u0.S.uid+'/profile').get().then(async s=>{FACES=((s.exists&&s.data().faces)||[]).filter(f=>typeof f.url==='string'&&(f.url.startsWith('/_blob/')||f.url.startsWith('https://'))).slice(0,30);const fs=(s.exists&&s.data().fonts)||[];for(const f of fs){const url=String(f.url||'');if(url.startsWith('/_blob/')||url.startsWith('https://'))try{await addFontFace(String(f.name).slice(0,40),`url(${url})`)}catch{}}if(fs.length){panel();draw()}}).catch(()=>{})}catch{}
  const u=U();if(u.S.db&&u.S.uid&&!unsub)try{unsub=col_().limit(100).onSnapshot(s=>{saved=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>String(b.at).localeCompare(String(a.at)));const l=$('#dzSaved');if(l)panel()},()=>{})}catch{}
}};
})();
