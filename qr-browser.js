// QR Model 2, Version 5-L, byte mode, mask 0. 108 data + 26 ECC codewords.
'use strict';
function qrMatrix(value){
 const bytes=new TextEncoder().encode(value),n=37;if(bytes.length>106)throw Error('URL trop longue');
 const bits=[];const put=(v,k)=>{for(let i=k-1;i>=0;i--)bits.push((v>>>i)&1)};
 put(4,4);put(bytes.length,8);for(const x of bytes)put(x,8);put(0,4);while(bits.length%8)bits.push(0);
 const data=[];for(let i=0;i<bits.length;i+=8)data.push(bits.slice(i,i+8).reduce((a,b)=>a*2+b,0));for(let i=0;data.length<108;i++)data.push(i%2?17:236);
 function mul(x,y){let z=0;while(y){if(y&1)z^=x;y>>=1;x<<=1;if(x&256)x^=285}return z}
 let poly=[1],root=1;for(let i=0;i<26;i++){const out=Array(poly.length+1).fill(0);poly.forEach((p,j)=>{out[j]^=p;out[j+1]^=mul(p,root)});poly=out;root=mul(root,2)}
 const rem=data.concat(Array(26).fill(0));for(let i=0;i<108;i++){const v=rem[i];for(let j=0;j<poly.length;j++)rem[i+j]^=mul(poly[j],v)}
 const msg=data.concat(rem.slice(108)),m=Array.from({length:n},()=>Array(n).fill(null));
 const set=(x,y,v)=>{if(x>=0&&x<n&&y>=0&&y<n)m[y][x]=v?1:0};
 for(const [cx,cy] of [[3,3],[n-4,3],[3,n-4]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const d=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,d!==2&&d!==4)}
 for(let i=8;i<n-8;i++){set(i,6,i%2===0);set(6,i,i%2===0)}
 for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)set(30+x,30+y,Math.max(Math.abs(x),Math.abs(y))!==1);
 const format=0x77c4,bit=i=>(format>>>i)&1;
 for(let i=0;i<=5;i++)set(8,i,bit(i));set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8));for(let i=9;i<15;i++)set(14-i,8,bit(i));
 for(let i=0;i<8;i++)set(n-1-i,8,bit(i));for(let i=8;i<15;i++)set(8,n-15+i,bit(i));set(8,n-8,1);
 let k=0,up=true;for(let right=n-1;right>=1;right-=2){if(right===6)right--;for(let v=0;v<n;v++){const y=up?n-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(m[y][x]!==null)continue;let b=k<msg.length*8?(msg[k>>3]>>>(7-(k&7)))&1:0;k++;m[y][x]=b^((x+y)%2===0?1:0)}}up=!up}return m
}
function qrSvg(value){const m=qrMatrix(value),d=m.flatMap((row,y)=>row.map((v,x)=>v?'M'+(x+4)+' '+(y+4)+'h1v1h-1z':'')).join('');return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" shape-rendering="crispEdges"><rect width="45" height="45" fill="white"/><path d="'+d+'" fill="black"/></svg>'}
window.PogneQR={qrMatrix,qrSvg,url:value=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(qrSvg(value))};
