import { useState } from 'react';

export function Shot({slug,file='desktop',label,className='aspect-video'}){const[bad,set]=useState(false);
return bad?<div className={`${className} grid place-items-center text-center bg-sea/10 rounded-lg p-3 text-sm`}>Screenshot placeholder<br/>{label}</div>:<img src={`/assets/storefronts/${slug}/${file}.webp`} alt={label} loading="lazy" onError={()=>set(true)} className={`${className} w-full object-cover object-top rounded-lg`}/>}
