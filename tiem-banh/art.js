// Hình vẽ: mọi thứ là SVG. Món nhỏ vẽ quanh gốc (0,0), khung -24..24. Bánh vẽ trong khung 200x200.
const INK='#4a3526';
const CREAM=['#ff9eb8','#83451f','#ffdf7d','#87e7bd','#c1a4ff','#fff9eb','#85d7ff','#ffb67e'];
const BASE=['#ffc465','#955523','#ffb8c6','#b8e065','#f2ad60'];
// Pizza không có kem: lớp phủ là phô mai (vàng, trắng ngà, cam), đế bánh luôn màu vàng nướng
const PZC=['#ffe07a','#fff3c4','#ffc04d'],topCol=o=>o.t=='pizza'?PZC[(o.c||0)%3]:CREAM[o.c]||CREAM[0],baseCol=o=>o.t=='pizza'?(o.f==4?BASE[4]:BASE[0]):BASE[o.f]||BASE[0];
const dk=(h,k=.82)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const star=(r,q=.5,n=5)=>Array.from({length:n*2},(_,i)=>{const a=Math.PI*i/n-Math.PI/2,k=i%2?r*q:r;return(k*Math.cos(a)).toFixed(1)+','+(k*Math.sin(a)).toFixed(1)}).join(' ');
const HEART='M0 15C-22 0-17-15-8-15-3-15 0-11 0-8 0-11 3-15 8-15 17-15 22 0 0 15Z';
const ITEM={
 flour:()=>`<rect x="6" y="2" width="17" height="6" rx="3" fill="#a66d37" transform="rotate(-20 6 5)"/><path d="M-20 3H12C11 15 3 19-4 19S-19 15-20 3Z" fill="#df9e57"/><path d="M-19 3C-17-9-9-14-4-14S9-9 11 3Z" fill="#fff"/><path d="M-4-14C3-14 9-9 11 3H1C2-5 0-11-4-14Z" fill="#f0e5d0"/><path d="M-19 3H11" stroke="#e3cdb7" stroke-width="2"/>`,
 cup:()=>`<path d="M14-6h6a4 4 0 014 4v6a6 6 0 01-6 6h-5" fill="none" stroke="#2793cf" stroke-width="4"/><path d="M-18-10H16L13 20H-15Z" fill="#57b4e9"/><path d="M6-10H16L13 20H4Z" fill="#2793cf"/><path d="M-18-10C-14-20-6-22-1-22S12-20 16-10Z" fill="#fff"/><text y="12" x="-2" font-size="17" font-weight="800" text-anchor="middle" fill="#fff" font-family="Baloo 2">10</text>`,
 crate:()=>`<path d="M-21-8H21L18 20H-18Z" fill="#df9e57"/><path d="M10-8H21L18 20H8Z" fill="#a66d37"/><path d="M-20 1H20M-19 10H19" stroke="#a66d37" stroke-width="2"/><rect x="-23" y="-13" width="46" height="8" rx="3" fill="#edb370"/><circle cy="6" r="11" fill="#fff"/><text y="12" font-size="16" font-weight="800" text-anchor="middle" fill="${INK}" font-family="Baloo 2">10</text>`,
 egg:()=>`<path d="M0-19C9-19 15-5 15 4A15 15 0 01-15 4C-15-5-9-19 0-19Z" fill="#ffe6ca"/><path d="M4-18C11-14 15-4 15 4A15 15 0 01-3 19C9 14 11-4 4-18Z" fill="#ffca95"/><circle cx="-5" cy="3" r="1.8" fill="${INK}"/><circle cx="5" cy="3" r="1.8" fill="${INK}"/><path d="M-3 7Q0 10 3 7" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,
 sugar:()=>`<path d="M-15-7L0-15 15-7V9L0 17-15 9Z" fill="#fff"/><path d="M0 1L15-7V9L0 17Z" fill="#d6e5f0"/><path d="M-15-7L0 1V17L-15 9Z" fill="#e8f4fc"/><path d="M-15-7L0-15 15-7 0 1Z" fill="#fff" stroke="#d6e5f0"/>`,
 butter:()=>`<path d="M-19-4L-8-12H19V6L10 14H-19Z" fill="#ffdc68"/><path d="M10-4L19-12V6L10 14Z" fill="#f2b400"/><path d="M-19-4L-8-12H19L10-4Z" fill="#fff2b1"/>`,
 milk:()=>`<path d="M-10-20H10V-13L15-4V20H-15V-4L-10-13Z" fill="#fff"/><path d="M3-13H10L15-4V20H5V-4Z" fill="#d2ecfd"/><rect x="-10" y="-21" width="20" height="8" rx="2" fill="#57b4e9"/><path d="M-15 4H15V15H-15Z" fill="#a3d8f6"/><circle cx="-5" cy="8" r="1.6" fill="${INK}"/><circle cx="4" cy="8" r="1.6" fill="${INK}"/>`,
 straw:()=>`<path d="M0 20C-12 13-18 2-16-6-14-13-5-13 0-10 5-13 14-13 16-6 18 2 12 13 0 20Z" fill="#ff3f57"/><path d="M8-12C14-12 16-8 16-6 18 2 12 13 0 20 9 9 12-3 8-12Z" fill="#d10038"/><path d="M0-9L-12-14-3-15 0-21 4-15 12-14Z" fill="#53b022"/><g fill="#ffe397"><circle cx="-8" cy="-2" r="1.4"/><circle cx="1" cy="1" r="1.4"/><circle cx="-3" cy="9" r="1.4"/><circle cx="8" cy="3" r="1.4"/></g>`,
 blue:()=>`<circle r="15" fill="#495fff"/><path d="M4-14.500A15 15 0 01-6 13.700C8 11 11-4 4-14.500Z" fill="#302fe3"/><polygon points="${star(6,.5)}" transform="translate(-2 -5)" fill="#25309a"/><circle cx="-8" cy="2" r="2.500" fill="#b2bdff"/>`,
 cherry:()=>`<path d="M0 0Q-2-14 9-20" fill="none" stroke="#53b022" stroke-width="3" stroke-linecap="round"/><circle cy="6" r="13" fill="#f2003d"/><path d="M5-6A13 13 0 01-3 18.700C8 15 10 3 5-6Z" fill="#b1002d"/><circle cx="-5" cy="2" r="3" fill="#ffb8c4"/>`,
 star:()=>`<polygon points="${star(20,.52)}" fill="#ffd048" stroke="#e0a800" stroke-width="2.500" stroke-linejoin="round"/><circle cx="-4" r="1.700" fill="${INK}"/><circle cx="4" r="1.700" fill="${INK}"/><path d="M-3 4Q0 7 3 4" fill="none" stroke="${INK}" stroke-width="1.500"/>`,
 heart:()=>`<path d="${HEART}" fill="#ff7292"/><path d="M8-15C17-15 22 0 0 15 12 2 13-8 8-15Z" fill="#f90064"/>`,
 choco:()=>`<rect x="-16" y="-16" width="32" height="32" rx="5" fill="#815531"/><path d="M-16 0H16M0-16V16" stroke="#592707" stroke-width="3"/><path d="M-13-12H-4M4-12h9" stroke="#c46d30" stroke-width="3" stroke-linecap="round"/>`,
 candle:()=>`<rect x="-5" y="-6" width="10" height="27" rx="3" fill="#a3d8f6"/><path d="M-5 2L5-4M-5 11L5 5M-5 19L5 13" stroke="#fff" stroke-width="3"/><path d="M0-23C6-16 5-9 0-9S-6-16 0-23Z" fill="#ffa634"/><path d="M0-17C3-13 2-10 0-10S-3-13 0-17Z" fill="#fff2b1"/>`,
 flower:()=>[0,72,144,216,288].map(a=>`<circle cy="-10" r="8" fill="#fff" stroke="#efd4fe" transform="rotate(${a})"/>`).join('')+`<circle r="7" fill="#ffd048"/>`,
 mint:()=>`<path d="M0 16C-20 8-18-10-2-18 2-6 2 4 0 16Z" fill="#6bbf2e"/><path d="M0 16C16 10 20-6 10-14 2-8 0 4 0 16Z" fill="#3a9c15"/>`,
 sprinkle:()=>[[-10,-8,20,'#ff7292'],[7,-11,70,'#57b4e9'],[-2,2,-40,'#ffd048'],[11,5,10,'#6bbf2e'],[-9,12,80,'#c1a4ff'],[5,14,-20,'#ffb67e']].map(([x,y,r,c])=>`<rect x="-6" y="-2.500" width="12" height="5" rx="2.500" fill="${c}" transform="translate(${x} ${y}) rotate(${r})"/>`).join(''),
 bow:()=>`<path d="M0 0L-21-12V12ZM0 0L21-12V12Z" fill="#ff7292" stroke="#ff7292" stroke-width="5" stroke-linejoin="round"/><path d="M0 0L21 12V2Z" fill="#f90064"/><circle r="6.500" fill="#f90064"/>`,
 crown:()=>`<path d="M-19 13L-21-11-9 0 0-16 9 0 21-11 19 13Z" fill="#ffd048" stroke="#e0a800" stroke-width="2.500" stroke-linejoin="round"/><circle cy="7" r="3.500" fill="#ff7291"/><circle cx="-11" cy="7" r="2.500" fill="#57b4e9"/><circle cx="11" cy="7" r="2.500" fill="#57b4e9"/>`,
 ears:()=>`<ellipse cx="-10" cy="-4" rx="7" ry="18" fill="#fff" transform="rotate(-12)"/><ellipse cx="-10" cy="-4" rx="3.500" ry="12" fill="#ffbfcc" transform="rotate(-12)"/><ellipse cx="10" cy="-4" rx="7" ry="18" fill="#fff" transform="rotate(12)"/><ellipse cx="10" cy="-4" rx="3.500" ry="12" fill="#ffbfcc" transform="rotate(12)"/>`,
 hat:()=>`<path d="M0-22L15 16H-15Z" fill="#8fe4be"/><path d="M-6-6L5-9M-10 4L10-1M-14 13L13 7" stroke="#ff7291" stroke-width="4"/><circle cy="-20" r="5" fill="#ffd048"/>`,
 cloud:()=>`<rect x="-2" y="6" width="4" height="17" rx="2" fill="#fff"/><circle cx="-10" cy="-2" r="11" fill="#ffcade"/><circle cx="9" cy="-3" r="12" fill="#ffb1cd"/><circle cy="-11" r="11" fill="#ffdde9"/><circle cy="3" r="9" fill="#ffcade"/>`,
 sack:()=>`<path d="M-14-16Q0-10 14-16L19 14Q19 21 0 21T-19 14Z" fill="#fcedca"/><path d="M6-13L14-16 19 14Q19 21 4 21 14 8 6-13Z" fill="#efc780"/><path d="M-15-13Q0-7 15-13" stroke="#a66d37" stroke-width="4" fill="none"/><path d="M0 0Q8 6 0 14-8 6 0 0Z" fill="#f1a900"/>`,
 melon:()=>`<circle r="21" fill="#6bbf2e"/><path d="M-9-19Q-15 0-9 19M0-21V21M9-19Q15 0 9 19" stroke="#3a9c15" stroke-width="5" fill="none"/>`,
 balloon:()=>`<path d="M0 12Q5 17 0 23" stroke="${INK}" stroke-width="1.500" fill="none"/><ellipse cy="-5" rx="15" ry="18" fill="#c1a4ff"/><ellipse cx="-6" cy="-12" rx="3" ry="5" fill="#dfd9ff"/>`,
 moon:()=>`<path d="M6-20A20 20 0 1016 13 16 16 0 016-20Z" fill="#ffe37f" stroke="#e0a800" stroke-width="2"/><circle cx="-7" cy="0" r="1.800" fill="${INK}"/><path d="M-6 7Q-2 10 2 8" fill="none" stroke="${INK}" stroke-width="1.800" stroke-linecap="round"/>`,
 butter2:()=>`<path d="M0 0C-8-20-24-16-21-3-20 5-8 5 0 0-10 4-16 16-8 18-2 18 0 8 0 0Z" fill="#c1a4ff"/><path d="M0 0C8-20 24-16 21-3 20 5 8 5 0 0 10 4 16 16 8 18 2 18 0 8 0 0Z" fill="#9177ff"/><circle cx="-13" cy="-6" r="3" fill="#fff"/><circle cx="13" cy="-6" r="3" fill="#fff"/><path d="M0-9V12" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`,
 chef:()=>`<path d="M-13 2C-26-4-18-20-8-15-4-25 8-24 9-15 20-19 25-3 13 2V15H-13Z" fill="#fff" stroke="#e3cdb7" stroke-width="2"/><path d="M-13 8H13V15H-13Z" fill="#d6e5f0"/>`,
 lock:()=>`<path d="M-8 0V-8a8 8 0 0116 0V0" fill="none" stroke="#6d7f6c" stroke-width="5"/><rect x="-14" y="-2" width="28" height="21" rx="6" fill="#6d7f6c"/><circle cy="7" r="3.500" fill="#fff"/>`,
 home:()=>`<path d="M-20-1L0-19 20-1H14V18H5V5H-5V18H-14V-1Z" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
 ear:()=>`<path d="M-19-7H-9L3-18V18L-9 7H-19Z" fill="${INK}"/><path d="M9-8Q15 0 9 8M14-14Q24 0 14 14" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
 mute:()=>`<path d="M-19-7H-9L3-18V18L-9 7H-19Z" fill="${INK}"/><path d="M9-7L21 7M21-7L9 7" stroke="#ff7291" stroke-width="5" stroke-linecap="round"/>`,
 ok:()=>`<path d="M-16 1L-5 12 17-12" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
 go:()=>`<path d="M-16 0H12M2-12L15 0 2 12" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
 undo:()=>`<path d="M-13-8H5A11 11 0 015 14H-8M-6-17L-15-8-6 1" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
 pen:()=>`<path d="M-16 16L-12 3 7-16 16-7-3 12Z" fill="#ffd048"/><path d="M7-16L16-7 11-2 2-11Z" fill="#ff7291"/><path d="M-16 16L-12 3-3 12Z" fill="${INK}"/>`,
 yeast:()=>`<path d="M-14-15l3.5-3 3.5 3 3.5-3L0-15l3.5-3 3.5 3 3.5-3 3.5 3V15Q14 20 0 20T-14 15Z" fill="#f2c26d"/><path d="M7-15l3.5-3 3.5 3V15Q14 20 5 20 11 6 7-15Z" fill="#deac60"/><circle cy="3" r="9" fill="#fffcf3"/><path d="M-6 7C-7 1-3-3 0-3S7 1 6 7Z" fill="#ffbb38"/><circle cx="-2" cy="1.5" r="1.2" fill="#fffcf3"/><circle cx="2.5" cy="3.5" r="1" fill="#fffcf3"/>`,
 stall:()=>`<path d="M-17-8V18M17-8V18" stroke="#a66d37" stroke-width="3.5" stroke-linecap="round"/><rect x="-20" y="3" width="40" height="15" rx="2.5" fill="#df9e57"/><rect x="-20" y="3" width="40" height="4.5" rx="2" fill="#f8bf73"/><circle cx="-9" cy="-1" r="4.5" fill="#ffd856"/><rect x="1" y="-5" width="8.5" height="8" rx="1.5" fill="#fffdf7"/><path d="M-21-19H21L23-8Q17.25-4 11.5-8 5.75-4 0-8-5.75-4-11.5-8-17.25-4-23-8Z" fill="#fffcf3"/><path d="M-21-19h10.5L-11.5-8Q-17.25-4-23-8ZM0-19h10.5L11.5-8Q5.75-4 0-8Z" fill="#48c0e7"/>`,
 pip:()=>`<path d="M-13 3H13L9 19H-9Z" fill="#df9e57"/><path d="M-16 3C-18-8-8-8-8-11-6-19 6-19 8-11 8-8 18-8 16 3Z" fill="#fff"/><circle cy="-17" r="5" fill="#ff7291"/>`,
 pip0:()=>`<path d="M-13 3H13L9 19H-9ZM-16 3C-18-8-8-8-8-11-6-19 6-19 8-11 8-8 18-8 16 3Z" fill="#4a352626"/>`
};
// Món mặn cho pizza và bánh mì, và cây mía ở nông trại
Object.assign(ITEM,{
 tomato:()=>`<circle cy="3" r="17" fill="#ff4a2e"/><path d="M5.300-13.200A17 17 0 01-5.800 19C9 15 12 0 5.300-13.200Z" fill="#d92612"/><ellipse cx="-8" cy="0" rx="3" ry="4.500" fill="#ffa08e"/><path d="M0-9L-11-16-5-8-13-4-3-6 0 1 3-6 13-4 5-8 11-16Z" fill="#53b022"/><rect x="-1.500" y="-21" width="3" height="10" rx="1.500" fill="#3a9c15"/>`,
 cheese:()=>`<path d="M-21 5L17-14 21-9V16H-21Z" fill="#ffd23f"/><path d="M-21 5L17-14 21-9-21 9Z" fill="#fff0a8"/><circle cx="-9" cy="11" r="3.200" fill="#eaa900"/><circle cx="5" cy="6" r="4" fill="#eaa900"/><circle cx="14" cy="11" r="2.400" fill="#eaa900"/><circle cx="13" cy="0" r="2" fill="#eaa900"/>`,
 sausage:()=>`<circle r="16" fill="#e8553d"/><path d="M4.300-15.400A16 16 0 01-6.400 14.700C8.500 12 11.700-4.300 4.300-15.400Z" fill="#c93a26"/><circle cx="-6" cy="-5" r="2.600" fill="#ffb3a1"/><circle cx="3" cy="4" r="2.200" fill="#ffb3a1"/><circle cx="-7" cy="6" r="1.800" fill="#ffb3a1"/><circle cx="4" cy="-8" r="1.600" fill="#ffb3a1"/>`,
 mushroom:()=>`<path d="M-7 2H7V15Q7 19 0 19T-7 15Z" fill="#fff2d9"/><path d="M2 2H7V15Q7 19 0 19 4 12 2 2Z" fill="#ecd8b4"/><path d="M-19 4C-19-10-9-17 0-17S19-10 19 4Q19 7 14 7H-14Q-19 7-19 4Z" fill="#e8b98a"/><path d="M6-16C14-12 19-4 19 4Q19 7 14 7H8C12 0 11-9 6-16Z" fill="#c9925e"/><circle cx="-8" cy="-6" r="2.500" fill="#fff2d9"/><circle cx="1" cy="-11" r="1.800" fill="#fff2d9"/>`,
 corn:()=>`<path d="M0-20C9-20 12-8 12 2S7 19 0 19-12 12-12 2-9-20 0-20Z" fill="#ffd23f"/><path d="M4-19C10-15 12-6 12 2S8 17 2 19C8 10 9-8 4-19Z" fill="#f2b400"/><g fill="#fff2b1"><circle cx="-5" cy="-11" r="2"/><circle cx="1" cy="-13" r="2"/><circle cx="-6" cy="-4" r="2"/><circle cx="0" cy="-6" r="2"/><circle cx="-5" cy="3" r="2"/><circle cx="1" cy="1" r="2"/></g><path d="M-13 3C-19 7-19 15-13 21-6 21-2 17 0 11 2 17 6 21 13 21 19 15 19 7 13 3 11 11 6 15 0 11-6 15-11 11-13 3Z" fill="#6bbf2e"/>`,
 cane:()=>`<path d="M-2-9C-9-19-17-19-22-15-14-14-9-10-4-3ZM2-9C9-19 17-19 22-15 14-14 9-10 4-3Z" fill="#53b022"/><path d="M0-10C-3-18-2-21 0-23 2-21 3-18 0-10Z" fill="#6bbf2e"/><rect x="-6" y="-12" width="12" height="34" rx="4.500" fill="#a66cf0"/><path d="M1-12h.500a4.500 4.500 0 014.500 4.500v25a4.500 4.500 0 01-4.500 4.500H1Z" fill="#8246dc"/><path d="M-6-1H6M-6 10H6" stroke="#5b2aa8" stroke-width="2.500"/><rect x="-3.500" y="-8" width="2.500" height="5" rx="1.200" fill="#d3b5ff"/>`
});
const g=(n,x,y,s=1,ex='')=>`<g transform="translate(${x} ${y}) scale(${s})" ${ex}>${ITEM[n]()}</g>`;
const icSvg=(n,c='')=>`<svg viewBox="-24 -24 48 48" class="${c}" aria-hidden="true">${ITEM[n]()}</svg>`;

function face(x,y,s,k){
 const e=(d)=>`<circle cx="${d*15}" r="4.500" fill="${INK}"/><circle cx="${d*15-1.500}" cy="-1.500" r="1.500" fill="#fff"/>`,
 arc=(d,u)=>`<path d="M${d*15-6} ${u}Q${d*15} ${-u*2} ${d*15+6} ${u}" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`,
 smile=`<path d="M-7 6Q0 14 7 6" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`;
 const f=[e(-1)+e(1)+smile, arc(-1,-2)+arc(1,-2)+smile, e(-1)+arc(1,2)+`<path d="M-8 5H8Q7 15 0 15T-8 5Z" fill="#d10038"/>`,
  e(-1)+e(1)+`<ellipse cy="9" rx="4.500" ry="5.500" fill="#d10038"/>`,
  [-1,1].map(d=>`<path d="${HEART}" transform="translate(${d*15} 0) scale(.45)" fill="#ff7291"/>`).join('')+smile,
  e(-1)+e(1)+`<path d="M-9 6Q-4 12 0 6 4 12 9 6" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`][k]||'';
 return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-24" cy="8" rx="5.500" ry="3.500" fill="#ff93a4" opacity=".7"/><ellipse cx="24" cy="8" rx="5.500" ry="3.500" fill="#ff93a4" opacity=".7"/>${f}</g>`;
}
const CAKES={cookie:'bánh quy',cupcake:'bánh cốc',donut:'bánh vòng',cake:'bánh kem',bread:'bánh mì gối',pizza:'bánh pizza',tart:'bánh tart'};
const CAKES_EN={cookie:'cookie',cupcake:'cupcake',donut:'donut',cake:'cream cake',bread:'bread loaf',pizza:'pizza',tart:'tart'};
const HATY={cookie:26,cupcake:22,donut:28,cake:24,bread:38,pizza:26,tart:46};
function cakeIn(o){
 const b=baseCol(o),bd=dk(b),c=topCol(o),cd=dk(c,.86),F=(x,y,s)=>face(x,y,s,o.face);
 const body={
 cookie:()=>`<circle cx="100" cy="106" r="76" fill="${bd}"/><circle cx="98" cy="102" r="74" fill="${b}"/><path d="M98 38C118 36 124 46 138 50 156 56 154 74 160 88 166 104 154 116 150 130 144 148 126 146 112 156 96 164 84 152 68 150 50 146 50 128 40 114 32 100 44 86 48 72 54 54 78 58 98 38Z" fill="${c}"/>`+F(98,106,1.25),
 cupcake:()=>`<path d="M44 112H156L140 184H60Z" fill="${b}"/><path d="M122 112H156L140 184H116Z" fill="${bd}"/><path d="M66 112L76 184M89 112L93 184M112 112L108 184M134 112L124 184" stroke="${bd}" stroke-width="4"/><path d="M34 116C24 92 46 84 52 82 48 58 72 54 78 54 80 30 118 26 124 52 146 52 152 72 148 82 172 86 176 106 166 116 150 126 50 126 34 116Z" fill="${c}"/><path d="M124 52C146 52 152 72 148 82 172 86 176 106 166 116 156 122 138 123 120 124 150 112 140 90 122 84 136 72 130 58 124 52Z" fill="${cd}"/>`+F(98,98,1.05),
 donut:()=>`<circle cx="100" cy="108" r="76" fill="${bd}"/><circle cx="100" cy="102" r="76" fill="${b}"/><path d="M100 30C146 30 172 62 172 100 172 122 160 122 158 138 154 152 140 146 130 160 118 172 106 160 96 166 80 172 74 158 60 154 42 148 46 134 36 124 28 116 28 104 28 98 30 60 58 30 100 30Z" fill="${c}"/><circle cx="100" cy="92" r="24" fill="${bd}"/><circle cx="100" cy="95" r="20" fill="#fff"/>`+F(100,136,.95),
 cake:()=>`<ellipse cx="100" cy="176" rx="90" ry="14" fill="#fff"/><ellipse cx="100" cy="180" rx="90" ry="10" fill="#d6e5f0"/><path d="M28 98V168Q100 190 172 168V98Z" fill="${b}"/><path d="M136 98H172V168Q156 174 136 177Z" fill="${bd}"/><path d="M48 50V100H152V50Z" fill="${b}"/><path d="M128 50H152V100H128Z" fill="${bd}"/><path d="M24 98C24 84 176 84 176 98V112Q170 128 160 114 150 134 138 116 124 136 112 118 98 138 86 118 74 136 62 116 50 132 40 114 30 126 24 110Z" fill="${c}"/><path d="M44 50C44 36 156 36 156 50V60Q148 76 138 62 126 80 114 64 100 82 88 64 76 80 64 62 52 76 44 60Z" fill="${c}"/><ellipse cx="100" cy="48" rx="54" ry="9" fill="${cd}"/>`+F(100,148,1.1),
 bread:()=>`<path d="M30 92C10 60 40 40 100 40S190 60 170 92V160Q170 174 156 174H44Q30 174 30 160Z" fill="${bd}"/><path d="M42 94C24 68 48 52 100 52S176 68 158 94V154Q158 162 150 162H50Q42 162 42 154Z" fill="#fff2d6"/><path d="M52 92C40 72 62 62 100 62S160 72 148 92C152 112 138 104 130 118 120 130 112 112 100 120 88 130 82 112 70 116 54 120 52 106 52 92Z" fill="${c}"/>`+F(100,136,1.15),
 pizza:()=>`<circle cx="100" cy="108" r="80" fill="${bd}"/><circle cx="100" cy="103" r="80" fill="${b}"/><circle cx="100" cy="103" r="65" fill="#ff4c1c"/><path d="M100 42C130 40 156 62 160 92 166 120 148 140 134 156 112 170 84 168 64 152 44 140 36 116 42 90 48 60 72 44 100 42Z" fill="${c}"/>`+F(100,108,1.2),
 tart:()=>`<path d="M18 92H182L160 164Q100 184 40 164Z" fill="${b}"/><path d="M136 92H182L160 164Q148 169 130 172Z" fill="${bd}"/><ellipse cx="100" cy="92" rx="86" ry="27" fill="${bd}"/><ellipse cx="100" cy="89" rx="86" ry="25" fill="${b}"/><ellipse cx="100" cy="89" rx="72" ry="18" fill="${c}"/>`+F(100,138,1.15)}[o.t]();
 return body+(o.tops||[]).map(t=>g(t[0],t[1],t[2],.72)).join('')+(o.hat?g(o.hat,100,HATY[o.t]-4,1.05):'');
}
const cakeSvg=(o,c='')=>`<svg viewBox="0 -12 200 206" class="${c}" aria-hidden="true">${cakeIn(o)}</svg>`;
const mini=(t,i=0)=>({t,f:0,c:i%CREAM.length,face:0,tops:[],hat:''});

const PALS=[['Thỏ','#fff5ef','#ffbfcc'],['Gấu','#dc8541','#ffbc7b'],['Mèo','#ffb973','#fff2dd'],['Ếch','#78dd43','#b8fb99'],['Cáo','#ff823e','#fff1e3'],['Gấu Trúc','#ffffff','#3b3038'],['Heo','#ffb8c7','#ff91aa'],['Vịt','#ffe06c','#ffa634'],['Cừu','#fff7ee','#ffd6bd']];
const PALS_EN=['Bunny','Bear','Kitty','Froggy','Foxy','Panda','Piggy','Ducky','Sheep'];
// Số 9 là bạn Hana ở Nhật Bản: vẽ như bạn mèo, lông trắng có đốm cam, cổ đeo vòng đỏ có chuông vàng. Hana không nằm trong PALS nên không lẫn vào các bạn khách.
const HANAC=['Hana','#fffaf2','#ffdfe5'];
// Bạn thú của các nước khác: file của nước đó thêm PALX.<khoá>={svg(mood,c),m3(B,mood),name:[vi,en]}; pal('<khoá>') và tell('<khoá>',…) dùng nó. Thiếu m3 thì dùng hình phẳng.
const PALX={};
function palSvg(i,mood=0,c=''){
 if(PALX[i])return PALX[i].svg(mood,c);
 const hana=i==9,[,a,b]=hana?HANAC:PALS[i],d=dk(a,.88);if(hana)i=2;let ears='',m='';
 const two=(f)=>f(-1)+f(1);
 if(i==0)ears=two(s=>`<ellipse cx="${60+s*17}" cy="22" rx="11" ry="27" fill="${a}" transform="rotate(${s*9} ${60+s*17} 40)"/><ellipse cx="${60+s*17}" cy="24" rx="5" ry="18" fill="${b}" transform="rotate(${s*9} ${60+s*17} 40)"/>`);
 if(i==1||i==5)ears=two(s=>`<circle cx="${60+s*30}" cy="38" r="14" fill="${i==5?b:a}"/>`+(i==1?`<circle cx="${60+s*30}" cy="38" r="7" fill="${b}"/>`:''));
 if(i==2||i==4||i==6)ears=two(s=>`<path d="M${60+s*12} 40L${60+s*37} ${i==6?22:12} ${60+s*42} 60Z" fill="${a}" stroke="${a}" stroke-width="6" stroke-linejoin="round"/><path d="M${60+s*22} 40L${60+s*34} ${i==6?30:24} ${60+s*37} 50Z" fill="${i==4?INK:b}"/>`);
 if(i==3)ears=two(s=>`<circle cx="${60+s*22}" cy="38" r="15" fill="${a}"/>`);
 if(i==7)ears=`<path d="M58 34Q50 14 62 12 58 20 70 18 64 26 66 34Z" fill="${b}"/>`;
 // Cừu: tai cụp sang hai bên, lông xoăn trắng viền quanh đầu, mặt màu đào, một chỏm lông trên trán
 const curl=(L)=>L.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#eadfd3" stroke-width="2"/>`).join('');let wool='',tuft='';
 if(i==8){ears=two(s=>`<ellipse cx="${60+s*44}" cy="64" rx="14" ry="8" fill="${b}" transform="rotate(${s*24} ${60+s*44} 64)"/><ellipse cx="${60+s*45}" cy="65" rx="8" ry="4" fill="#ff9fb4" transform="rotate(${s*24} ${60+s*45} 65)"/>`);
  wool=curl([[24,60,12],[30,44,15],[45,32,16],[63,27,17],[81,33,15],[92,46,14],[97,61,12]]);tuft=curl([[49,48,10],[62,44,11],[75,49,10]]);m=`<ellipse cx="60" cy="83" rx="33" ry="30" fill="${b}"/>`}
 const ey=i==3?38:70,ex=i==3?22:17;
 if(i==5)m=two(s=>`<ellipse cx="${60+s*17}" cy="70" rx="11" ry="13" fill="${b}" transform="rotate(${s*20} ${60+s*17} 70)"/>`);
 if([1,2,4].includes(i))m=`<ellipse cx="60" cy="86" rx="20" ry="14" fill="${b}"/>`;
 const eye=two(s=>mood==1?`<path d="M${60+s*ex-6} ${ey+2}Q${60+s*ex} ${ey-7} ${60+s*ex+6} ${ey+2}" fill="none" stroke="${i==5?'#fff':INK}" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="${60+s*ex}" cy="${ey}" r="${i==3?8:0}" fill="#fff"/><circle cx="${60+s*ex}" cy="${ey}" r="5" fill="${i==5?'#fff':INK}"/><circle cx="${60+s*ex-1.500}" cy="${ey-1.500}" r="1.800" fill="${i==5?INK:'#fff'}"/>`);
 const snout=i==6?`<ellipse cx="60" cy="82" rx="13" ry="9" fill="${b}"/><circle cx="55" cy="82" r="2.500" fill="${INK}"/><circle cx="65" cy="82" r="2.500" fill="${INK}"/>`:i==7?`<path d="M42 82Q60 72 78 82 60 98 42 82Z" fill="${b}"/>`:i==3?'':`<ellipse cx="60" cy="80" rx="4.500" ry="3.500" fill="${i==8?'#ef5f7e':INK}"/>`;
 const mouth=i==7?'':mood==1?`<path d="M51 ${i==6?92:86}H69Q68 98 60 98T51 ${i==6?92:86}Z" fill="#d10038"/>`:mood==2?`<path d="M53 ${i==6?99:93}Q60 ${i==6?92:86} 67 ${i==6?99:93}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`:`<path d="M53 ${i==6?94:87}Q60 ${i==6?100:94} 67 ${i==6?94:87}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
 // mood 2: bạn đang buồn (chưa vừa ý): lông mày chếch xuống hai bên, miệng mếu
 const brow=mood==2?two(s=>`<path d="M${60+s*(ex-8)} ${ey-(i==3?17:13)}L${60+s*(ex+6)} ${ey-(i==3?12:8)}" stroke="${i==5?'#fff':INK}" stroke-width="3.500" stroke-linecap="round"/>`):'';
 return `<svg viewBox="0 -6 120 126" class="${c}" aria-hidden="true">${ears}<path d="M60 32C92 32 106 52 106 76S90 116 60 116 14 100 14 76 28 32 60 32Z" fill="${a}"/><path d="M84 38C100 46 106 60 106 76 106 100 90 116 60 116 96 104 98 66 84 38Z" fill="${d}"/>${hana?'<path d="M22 58C24 44 34 36 46 34 50 44 46 54 36 58 30 60 25 60 22 58Z" fill="#ffa64d"/><path d="M82 40C90 44 97 50 101 58 94 60 86 56 82 48Z" fill="#5d4a44"/>':''}${wool}${m}${tuft}${eye}${brow}<ellipse cx="29" cy="86" rx="7" ry="5" fill="#ff93a4" opacity=".6"/><ellipse cx="91" cy="86" rx="7" ry="5" fill="#ff93a4" opacity=".6"/>${snout}${mouth}${hana?'<path d="M30 107Q60 121 90 107" fill="none" stroke="#e8203f" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="114" r="6.500" fill="#ffc500" stroke="#c48700" stroke-width="1.500"/><path d="M60 114V119" stroke="#c48700" stroke-width="1.500"/>':''}</svg>`;
}
// Bánh tròn cắt theo các góc (độ). fly: đẩy miếng ra; tops: miếng nào có món top (dâu, việt quất, cà chua...); tap: bấm được; pz: vẽ kiểu pizza
function pie(ang,{fly=0,tops=[],tap=false,lab=false,c=1,top='straw',pz=false}={}){
 const n=ang.length,pt=(a,r)=>[Math.sin(a*Math.PI/180)*r,-Math.cos(a*Math.PI/180)*r],col=pz?PZC[c%3]:CREAM[c],P=[];
 for(let i=0;i<n;i++){const a=ang[i],b=n>1?ang[(i+1)%n]+(i==n-1?360:0):a+359.99,mid=(a+b)/2,big=b-a>180?1:0;
  const seg=(r)=>{const[p,q]=pt(a,r),[s,t]=pt(b,r);return`M0 0L${p} ${q}A${r} ${r} 0 ${big} 1 ${s} ${t}Z`};
  const[fx,fy]=pt(mid,fly),[tx,ty]=pt(mid,n==1?0:52);
  P.push(`<g class="s" data-i="${i}" ${tap?`role="button" tabindex="0" aria-label="${U('Miếng','Slice')} ${i+1}"`:''} style="transform:translate(${fx}px,${fy}px)"><path d="${seg(92)}" fill="${pz?'#f2a53a':'#ffa602'}"/>${pz?`<path d="${seg(81)}" fill="#ff4c1c"/>`:''}<path d="${seg(pz?73:78)}" fill="${col}"/>${n>1?`<path d="${seg(92)}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`:''}${tops[i]?g(top,tx,ty,1.1):''}${lab?`<circle cx="${tx}" cy="${ty}" r="21" fill="#fff"/><text x="${tx}" y="${ty-1}" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}" font-family="Baloo 2">1</text><path d="M${tx-9} ${ty+2}h18" stroke="${INK}" stroke-width="2.500"/><text x="${tx}" y="${ty+16}" text-anchor="middle" font-size="17" font-weight="800" fill="${INK}" font-family="Baloo 2">${n}</text>`:''}</g>`)}
 return`<svg class="pie" viewBox="-116 -116 232 232"><circle r="112" fill="#fff"/><circle r="112" fill="none" stroke="#57b4e9" stroke-width="6"/>${P.join('')}</svg>`;
}
const even=n=>Array.from({length:n},(_,i)=>i*360/n);

// Có 3D thì dùng ảnh chụp món nặn 3D, không thì dùng hình vẽ phẳng ở trên
const has3=()=>typeof SPR!='undefined'&&W3.ok;
const ic=(n,c='')=>(has3()&&SPR.ic(n,c))||icSvg(n,c);
const cake=(o,c='',px)=>(has3()&&SPR.cake(o,c,px))||cakeSvg(o,c);
const pal=(i,mood=0,c='')=>(has3()&&SPR.pal(i,mood,c))||palSvg(i,mood,c);
