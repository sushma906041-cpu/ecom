import { useEffect } from 'react';

export function Page({title,intro,children,bare}){
useEffect(()=>{document.title=`${title} | EcomDive E-commerce Studio`;document.querySelector('meta[name=description]')?.setAttribute('content',intro||title)},[title,intro]);
if(bare)return <main>{children}</main>;
return <main className="max-w-6xl mx-auto px-5 py-14"><h1>{title}</h1>{intro&&<p className="lead">{intro}</p>}{children}</main>}
