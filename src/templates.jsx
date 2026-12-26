import {useState} from 'react';import {Link} from 'react-router-dom';
// Original design concepts. Sample names and products, no live checkout.
const T=[
['Fashion','Atelier Row','editorial','#f1ece8','#2b1d24',['Linen overshirt','Wide trousers','Day dress','Wool coat'],'Clothes cut for everyday wear'],
['Beauty and Cosmetics','Dew Theory','centered','#fde8ee','#7a2448',['Gel cleanser','Face serum','Lip tint','Day cream'],'A simple routine for your skin'],
['Electronics','Circuit Bay','catalogue','#101b33','#7fe3ff',['Headphones','Keyboard','Smart speaker','Charger'],'Gear for your desk and travel'],
['Lifestyle','Trail & Table','editorial','#e4efe2','#1f4d32',['Steel bottle','Canvas tote','Journal','Picnic mat'],'Useful things for days out'],
['Home and Living','Clay House','centered','#eee0d0','#5b3a24',['Stoneware vase','Table lamp','Throw','Serving bowl'],'Quiet pieces for lived-in rooms'],
['General Retail','Corner Cart','catalogue','#fff3c4','#1d2a5b',['Stationery set','Lunch box','Toy blocks','Umbrella'],'Everyday needs in one place'],
['Food and Beverage','Morning Crate','banner','#e9552f','#fff8e7',['Coffee beans','Granola','Wild honey','Loose tea'],'Breakfast, packed fresh']];
const widths={Laptop:1024,Tablet:700,Mobile:360};
function Mock([,name,layout,bg,fg,items,line]){const invert={background:fg,color:bg};
return <div className="@container bg-white text-ink"><div className="flex justify-between p-4 border-b"><b>{name}</b><span className="hidden @md:inline">Shop · New · About</span><span>Cart (0)</span></div>
<div style={{background:bg,color:fg}} className={`p-8 grid gap-4 ${layout==='editorial'?'@md:grid-cols-2 items-end':layout==='centered'?'text-center justify-items-center':layout==='banner'?'py-16':''}`}><p className={`font-extrabold text-3xl @3xl:text-5xl ${layout==='editorial'?'font-serif':''}`}>{line}</p>{layout==='editorial'?<div style={invert} className="h-44 rounded-t-full"/>:<span style={invert} className="justify-self-start px-4 py-2 rounded-full font-bold">Shop now</span>}</div>
<div className={layout==='catalogue'?'@md:flex':''}>{layout==='catalogue'&&<div className="p-4 flex @md:flex-col gap-3 text-sm flex-wrap"><b>Categories</b><span>Popular</span><span>New</span><span>Offers</span></div>}<div className="flex-1 grid grid-cols-2 @3xl:grid-cols-4 gap-3 p-4">{items.map((p,i)=><div key={p}><div style={{background:bg}} className="h-28 grid place-items-center rounded"><div style={invert} className={`w-12 ${['h-16 rounded-t-full','h-12 rounded-full','h-14 rounded','h-10 rounded-lg'][i]}`}/></div><p className="text-sm mt-1">{p}</p></div>)}</div></div></div>}
export function Templates({limit}){const[i,set]=useState(0);const[d,setD]=useState('Laptop');
const pill=(on)=>`box !py-2 !px-3 ${on?'!bg-tape':''}`;
return <section id="templates"><h2>Template designs by category</h2><p className="mb-4">Design concepts with sample content. We build the one you choose around your products.</p><div className="flex flex-wrap gap-2">{T.slice(0,limit).map((t,n)=><button key={t[1]} aria-pressed={i===n} className={pill(i===n)} onClick={()=>set(n)}>{t[0]}</button>)}</div><div className="flex gap-2 my-3">{Object.keys(widths).map(k=><button key={k} aria-pressed={d===k} className={pill(d===k)} onClick={()=>setD(k)}>{k}</button>)}</div><div className="overflow-x-auto bg-ink/10 rounded-xl p-3"><div style={{width:widths[d]}} className="mx-auto border-8 border-ink rounded-2xl overflow-hidden">{Mock(T[i])}</div></div><Link className="btn mt-4" to={`/start-project?template=${encodeURIComponent(T[i][1])}`}>Choose {T[i][1]}</Link></section>}
