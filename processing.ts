import {PDFDocument,StandardFonts,rgb,degrees} from 'pdf-lib';
const bytes=async(f:File)=>new Uint8Array(await f.arrayBuffer());
export async function processPdf(id:string,files:File[],opts:Record<string,string|number|boolean>):Promise<{blob:Blob;name:string}[]>{
 if(!files.length)throw new Error('ফাইল নির্বাচন করুন');
 if(id==='merge-pdf'){
  const out=await PDFDocument.create(); for(const f of files){const src=await PDFDocument.load(await bytes(f));const pages=await out.copyPages(src,src.getPageIndices());pages.forEach(p=>out.addPage(p))}
  return [{blob:new Blob([await out.save()],{type:'application/pdf'}),name:'merged.pdf'}];
 }
 const src=await PDFDocument.load(await bytes(files[0]),{ignoreEncryption:false});
 if(id==='split-pdf'){
  const raw=String(opts.pages||'1');const indices=new Set<number>();
  raw.split(',').forEach(part=>{const [a,b]=part.trim().split('-').map(Number);if(!a)return;if(b){for(let n=a;n<=b;n++)indices.add(n-1)}else indices.add(a-1)});
  const selected=[...indices].filter(n=>n>=0&&n<src.getPageCount());if(!selected.length)throw new Error('সঠিক পৃষ্ঠা নম্বর দিন');
  const out=await PDFDocument.create();const pages=await out.copyPages(src,selected);pages.forEach(p=>out.addPage(p));
  return [{blob:new Blob([await out.save()],{type:'application/pdf'}),name:'split-pages.pdf'}];
 }
 if(id==='rotate-pdf'){src.getPages().forEach(p=>p.setRotation(degrees((p.getRotation().angle+90)%360)))}
 else if(id==='watermark-pdf'||id==='page-numbers'){
  const font=await src.embedFont(StandardFonts.Helvetica);const text=id==='watermark-pdf'?String(opts.text||'CONFIDENTIAL'):'';
  src.getPages().forEach((p,i)=>{const {width,height}=p.getSize();if(id==='watermark-pdf')p.drawText(text,{x:width*.18,y:height*.5,size:34,font,color:rgb(.65,.12,.16),opacity:.24,rotate:degrees(-35)});else p.drawText(String(i+1),{x:width/2-4,y:18,size:10,font,color:rgb(.35,.35,.35)})});
 } else if(id==='compress-pdf'){/* pdf-lib rewrites object structure; it is not a guaranteed image-stream compressor. */}
 else throw new Error('এই PDF টুলটি এখনো সমর্থিত নয়');
 return [{blob:new Blob([await src.save({useObjectStreams:true})],{type:'application/pdf'}),name:`${id}.pdf`}];
}
function loadImage(file:File){return new Promise<HTMLImageElement>((resolve,reject)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{URL.revokeObjectURL(u);resolve(im)};im.onerror=reject;im.src=u})}
export async function processImage(id:string,file:File,opts:Record<string,string|number|boolean>){
 const im=await loadImage(file);const canvas=document.createElement('canvas');const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');
 const w=Number(opts.width)||im.naturalWidth,h=Number(opts.height)||im.naturalHeight;
 if(id==='image-crop'){canvas.width=Math.max(1,Math.min(w,im.naturalWidth));canvas.height=Math.max(1,Math.min(h,im.naturalHeight));ctx.drawImage(im,0,0,canvas.width,canvas.height)}
 else if(id==='image-rotate'){canvas.width=im.naturalHeight;canvas.height=im.naturalWidth;ctx.translate(canvas.width/2,canvas.height/2);ctx.rotate(Math.PI/2);ctx.drawImage(im,-im.naturalWidth/2,-im.naturalHeight/2)}
 else {canvas.width=w;canvas.height=h;ctx.drawImage(im,0,0,w,h)}
 if(id==='image-watermark'){ctx.font=`${Math.max(18,canvas.width*.04)}px sans-serif`;ctx.fillStyle='rgba(255,255,255,.65)';ctx.fillText(String(opts.text||'NiyonsPro'),20,canvas.height-24)}
 const type=id==='image-convert'?String(opts.format||'image/webp'):(file.type==='image/png'?'image/png':'image/jpeg');
 const quality=Math.max(.1,Math.min(1,Number(opts.quality||82)/100));
 const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Image export failed')),type,quality));
 return {blob,name:`${id}.${type.split('/')[1]==='jpeg'?'jpg':type.split('/')[1]}`};
}
export async function imagesToPdf(files:File[]){
 const pdf=await PDFDocument.create();
 for(const f of files){
  const im=await loadImage(f);const canvas=document.createElement('canvas');canvas.width=im.naturalWidth;canvas.height=im.naturalHeight;
  const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas unavailable');ctx.drawImage(im,0,0);
  const jpeg=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Image conversion failed')),'image/jpeg',.94));
  const img=await pdf.embedJpg(await jpeg.arrayBuffer());const page=pdf.addPage([img.width,img.height]);page.drawImage(img,{x:0,y:0,width:img.width,height:img.height});
 }
 return new Blob([await pdf.save()],{type:'application/pdf'});
}
