(() => {
"use strict";
const $ = (id) => document.getElementById(id);
const state = { photos: [], selectedId: null, page: {w:101.6,h:152.4}, dragging:null, nextId:1 };
const presets = { "4x6":{w:101.6,h:152.4}, "5x7":{w:127,h:177.8}, a4:{w:210,h:297} };
const canvas=$("sheetCanvas"), ctx=canvas.getContext("2d");
const mmToPx=(mm,dpi=300)=>Math.round(mm/25.4*dpi);
const selected=()=>state.photos.find(p=>p.id===state.selectedId)||null;
const safeNum=(v,min,max,fallback)=>{const n=Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;};
function dimensions(p){return p.size==="2x2"?{w:50.8,h:50.8}:p.size==="custom"?{w:p.customW,h:p.customH}:{w:35,h:45};}
function makeMask(img){const mask=document.createElement("canvas");mask.width=img.naturalWidth;mask.height=img.naturalHeight;const m=mask.getContext("2d");m.fillStyle="#fff";m.fillRect(0,0,mask.width,mask.height);return mask;}
function maskedPhoto(p){const base=p.aiImg||p.img;if(!p.maskCanvas)return base;if(!p.maskedCanvas){const out=document.createElement("canvas");out.width=p.img.naturalWidth;out.height=p.img.naturalHeight;const o=out.getContext("2d");o.drawImage(base,0,0);o.globalCompositeOperation="destination-in";o.drawImage(p.maskCanvas,0,0);p.maskedCanvas=out;}return p.maskedCanvas;}
function drawBackgroundEditor(){const p=selected();if(!p||!p.maskCanvas)return;const c=$("backgroundCanvas"),max=640,scale=Math.min(1,max/p.img.naturalWidth,max/p.img.naturalHeight);const nextW=Math.max(1,Math.round(p.img.naturalWidth*scale)),nextH=Math.max(1,Math.round(p.img.naturalHeight*scale));if(c.width!==nextW)c.width=nextW;if(c.height!==nextH)c.height=nextH;const x=c.getContext("2d");x.clearRect(0,0,c.width,c.height);x.drawImage(p.aiImg||p.img,0,0,c.width,c.height);x.globalCompositeOperation="destination-in";x.drawImage(p.maskCanvas,0,0,c.width,c.height);x.globalCompositeOperation="source-over";}
function updateCount(){ $("photoCount").textContent=state.photos.length+" photo"+(state.photos.length===1?"":"s");}
function loadFiles(files){
 const valid=[...files].filter(f=>/^image\/(jpeg|png|webp)$/.test(f.type));
 if(!valid.length){if(files.length)alert("Please choose JPG, PNG or WebP image files.");return;}
 valid.forEach(file=>{
  if(file.size>25*1024*1024){alert(file.name+" is larger than 25 MB and was skipped.");return;}
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{state.photos.push({id:state.nextId++,file,url,img,name:file.name,job:$("jobName").value.trim()||"Customer job",copies:4,size:"35x45",customW:35,customH:45,zoom:1,brightness:100,contrast:100,rotation:0,maskCanvas:makeMask(img),maskedCanvas:null,aiImg:null,aiUrl:null,aiBgColor:"transparent",aiStatus:"Ready",aiProcessing:false,x:null,y:null});if(!state.selectedId)state.selectedId=state.photos.at(-1).id;renderAll();};
  img.onerror=()=>{URL.revokeObjectURL(url);alert("Could not open "+file.name);};img.src=url;
 });
}
function renderList(){
 const host=$("photoList");host.innerHTML="";
 if(!state.photos.length){host.innerHTML='<div class="pps-empty">No photos added yet.</div>';return;}
 state.photos.forEach(p=>{
  const row=document.createElement("div");row.className="pps-photo-item"+(p.id===state.selectedId?" active":"");row.tabIndex=0;row.setAttribute("role","button");row.setAttribute("aria-label","Select "+p.name);
  const img=document.createElement("img");img.src=p.aiUrl||p.url;img.alt="";
  const meta=document.createElement("div");meta.className="pps-photo-meta";const name=document.createElement("strong");name.textContent=p.name;const sub=document.createElement("small");sub.textContent=p.job+" · "+p.copies+" copies";meta.append(name,sub);
  const remove=document.createElement("button");remove.type="button";remove.textContent="×";remove.setAttribute("aria-label","Remove "+p.name);remove.addEventListener("click",e=>{e.stopPropagation();removePhoto(p.id);});
  row.append(img,meta,remove);row.addEventListener("click",()=>selectPhoto(p.id));row.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectPhoto(p.id);}});host.append(row);
 });
}
function selectPhoto(id){state.selectedId=id;syncEditor();renderList();drawSheet();}
function syncEditor(){
 const p=selected();$("photoEditor").hidden=!p;$("noSelection").hidden=!!p;if(!p)return;
 $("selectedPreview").src=p.aiUrl||p.url;$("aiBgColor").value=p.aiBgColor||"transparent";$("aiBgStatus").textContent=p.aiStatus||"Ready";$("aiRemoveBgBtn").disabled=!!p.aiProcessing;$("backgroundEditor").hidden=true;$("backgroundToggleBtn").setAttribute("aria-expanded","false");drawBackgroundEditor();$("jobName").value=p.job;$("photoSize").value=p.size;$("customPhotoFields").hidden=p.size!=="custom";$("photoWidth").value=p.customW;$("photoHeight").value=p.customH;$("customSizeReadout").textContent=p.customW+" × "+p.customH+" mm";$("copies").value=p.copies;$("zoom").value=p.zoom;$("zoomValue").textContent=p.zoom.toFixed(1)+"×";$("brightness").value=p.brightness;$("brightnessValue").textContent=p.brightness+"%";$("contrast").value=p.contrast;$("contrastValue").textContent=p.contrast+"%";
}
function paper(){
 const key=$("paperSize").value;let d=key==="custom"?{w:safeNum($("paperWidth").value,30,500,102),h:safeNum($("paperHeight").value,30,500,152)}:{...presets[key]};
 if($("orientation").value==="landscape"&&d.h>d.w||$("orientation").value==="portrait"&&d.w>d.h)d={w:d.h,h:d.w};
 return d;
}
function setPage(){state.page=paper();const ratio=state.page.w/state.page.h;const base=900;canvas.width=ratio>=1?base:Math.round(base*ratio);canvas.height=ratio>=1?Math.round(base/ratio):base;drawSheet();}
function autoPlace(){
 state.photos.forEach(p=>{p.manual=null;});
 const margin=safeNum($("margin").value,0,20,4),gap=safeNum($("gap").value,0,15,2),page=state.page;
 let cursorX=margin,cursorY=margin,rowH=0;
 state.photos.forEach(p=>{const d=dimensions(p);let w=d.w,h=d.h;if(w>page.w-2*margin||h>page.h-2*margin){p.x=null;p.y=null;return;}if(cursorX+w>page.w-margin){cursorX=margin;cursorY+=rowH+gap;rowH=0;}if(cursorY+h>page.h-margin){p.x=null;p.y=null;return;}p.x=cursorX;p.y=cursorY;cursorX+=w+gap;rowH=Math.max(rowH,h);});
 drawSheet();
}
function drawPhoto(target,p,x,y,w,h,dpiScale){
 const c=target,ct=c.getContext("2d"),ratio=c.width/state.page.w;
 const dx=x*ratio,dy=y*ratio,dw=w*ratio,dh=h*ratio;
 ct.save();ct.beginPath();ct.rect(dx,dy,dw,dh);ct.clip();ct.filter="brightness("+p.brightness+"%) contrast("+p.contrast+"%)";
 const rot=((p.rotation%360)+360)%360*Math.PI/180,zoom=p.zoom;
 ct.translate(dx+dw/2,dy+dh/2);ct.rotate(rot);
 const iw=p.img.naturalWidth,ih=p.img.naturalHeight;
 const fit=Math.max(dw/iw,dh/ih)*zoom;const sw=iw*fit,sh=ih*fit;
 const source=maskedPhoto(p);
 if(p.aiImg&&p.aiBgColor!=="transparent"){ct.fillStyle=p.aiBgColor;ct.fillRect(-dw/2,-dh/2,dw,dh);}
 ct.drawImage(source,-sw/2,-sh/2,sw,sh);ct.restore();
 if($("cutMarks").checked){ct.save();ct.strokeStyle="#64748b";ct.lineWidth=Math.max(1,ratio*.12);ct.setLineDash([ratio*.6,ratio*.6]);ct.strokeRect(dx,dy,dw,dh);ct.restore();}
}
function layoutItems(){
 const items=[];state.photos.forEach(p=>{const d=dimensions(p);for(let i=0;i<p.copies;i++)items.push({p,w:d.w,h:d.h,index:i});});
 const margin=safeNum($("margin").value,0,20,4),gap=safeNum($("gap").value,0,15,2);let x=margin,y=margin,rowH=0;
 items.forEach(item=>{
  if(item.index===0&&item.p.manual){item.x=item.p.manual.x;item.y=item.p.manual.y;x=item.x+item.w+gap;y=item.y;rowH=Math.max(rowH,item.h);return;}
  if(x+item.w>state.page.w-margin){x=margin;y+=rowH+gap;rowH=0;}
  if(y+item.h>state.page.h-margin){item.overflow=true;return;}
  item.x=x;item.y=y;x+=item.w+gap;rowH=Math.max(rowH,item.h);
 });
 return items;
}
function drawSheet(){
 const ratio=canvas.width/state.page.w;ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
 if(!state.photos.length){$("canvasEmpty").hidden=false;$("sheetSummary").textContent="No photos on sheet";$("exportJpgBtn").disabled=$("exportPdfBtn").disabled=$("printBtn").disabled=true;return;}
 $("canvasEmpty").hidden=true;
 const items=layoutItems();items.forEach(it=>{if(!it.overflow)drawPhoto(canvas,it.p,it.x,it.y,it.w,it.h);});
 const overflow=items.filter(i=>i.overflow).length;
 $("sheetSummary").textContent=items.length-overflow+" / "+items.length+" copies placed"+(overflow?" · "+overflow+" do not fit — reduce copies or change paper":"");
 $("exportJpgBtn").disabled=$("exportPdfBtn").disabled=$("printBtn").disabled=overflow>0;
}
function renderAll(){updateCount();renderList();syncEditor();setPage();}
function removePhoto(id){const p=state.photos.find(x=>x.id===id);if(p){URL.revokeObjectURL(p.url);if(p.aiUrl)URL.revokeObjectURL(p.aiUrl);}state.photos=state.photos.filter(x=>x.id!==id);if(state.selectedId===id)state.selectedId=state.photos[0]?.id??null;renderAll();}
function clearAll(){state.photos.forEach(p=>{URL.revokeObjectURL(p.url);if(p.aiUrl)URL.revokeObjectURL(p.aiUrl);});state.photos=[];state.selectedId=null;renderAll();}
function changeSelected(fn){const p=selected();if(!p)return;fn(p);syncEditor();renderList();drawSheet();}
function exportCanvas(){
 const dpi=300,out=document.createElement("canvas");out.width=mmToPx(state.page.w,dpi);out.height=mmToPx(state.page.h,dpi);
 const c=out.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,out.width,out.height);
 const items=layoutItems();items.forEach(it=>{if(!it.overflow)drawPhoto(out,it.p,it.x,it.y,it.w,it.h);});
 return out;
}
function download(data,name){const a=document.createElement("a");a.href=data;a.download=name;a.click();}
function jpegWithDpi(dataUrl,dpi=300){
 const raw=atob(dataUrl.split(",")[1]),bytes=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 const app0=new Uint8Array([255,224,0,16,74,70,73,70,0,1,1,1,(dpi>>8)&255,dpi&255,(dpi>>8)&255,dpi&255,0,0]);
 let out;
 if(bytes[2]===255&&bytes[3]===224&&bytes[6]===74&&bytes[7]===70&&bytes[8]===73&&bytes[9]===70){
  out=bytes.slice();out[13]=1;out[14]=(dpi>>8)&255;out[15]=dpi&255;out[16]=(dpi>>8)&255;out[17]=dpi&255;
 }else{out=new Uint8Array(bytes.length+app0.length);out.set(bytes.slice(0,2),0);out.set(app0,2);out.set(bytes.slice(2),2+app0.length);}
 let binary="";for(let i=0;i<out.length;i+=0x8000)binary+=String.fromCharCode(...out.subarray(i,Math.min(i+0x8000,out.length)));
 return "data:image/jpeg;base64,"+btoa(binary);
}
function exportJpg(){const c=exportCanvas();download(jpegWithDpi(c.toDataURL("image/jpeg",.96),300),"infojano-photo-print-300dpi.jpg");}
function exportPdf(){
 if(!window.jspdf?.jsPDF){alert("PDF library is not ready. Please reload the page and try again.");return;}
 const c=exportCanvas(),{jsPDF}=window.jspdf;const pdf=new jsPDF({orientation:state.page.w>state.page.h?"landscape":"portrait",unit:"mm",format:[state.page.w,state.page.h],compress:true});
 pdf.addImage(c.toDataURL("image/jpeg",.96),"JPEG",0,0,state.page.w,state.page.h,undefined,"FAST");pdf.save("infojano-photo-print.pdf");
}
function printSheet(){
 const c=exportCanvas(),url=c.toDataURL("image/jpeg",.96),w=window.open("","_blank");if(!w){alert("Please allow pop-ups to open the print sheet.");return;}
 w.document.write('<!doctype html><html><head><title>Print photo sheet</title><style>@page{size:'+state.page.w+'mm '+state.page.h+'mm;margin:0}html,body{margin:0;padding:0}img{display:block;width:'+state.page.w+'mm;height:'+state.page.h+'mm}</style></head><body><img src="'+url+'" alt="Photo print sheet"><script>window.onload=()=>{window.print()}<\/script></body></html>');w.document.close();
}
$("addPhotosBtn").addEventListener("click",()=>$("photoFiles").click());$("dropZone").addEventListener("click",()=>$("photoFiles").click());$("dropZone").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("photoFiles").click();}});
$("photoFiles").addEventListener("change",e=>{loadFiles(e.target.files);e.target.value="";});
["dragenter","dragover"].forEach(type=>$("dropZone").addEventListener(type,e=>{e.preventDefault();$("dropZone").classList.add("dragover");}));
["dragleave","drop"].forEach(type=>$("dropZone").addEventListener(type,e=>{e.preventDefault();$("dropZone").classList.remove("dragover");if(type==="drop")loadFiles(e.dataTransfer.files);}));
$("newJobBtn").addEventListener("click",()=>{$("jobName").value="";$("jobName").focus();});
$("clearAllBtn").addEventListener("click",()=>{if(state.photos.length&&confirm("Remove all photos from this session?"))clearAll();});
$("removePhotoBtn").addEventListener("click",()=>{const p=selected();if(p)removePhoto(p.id);});
$("photoSize").addEventListener("change",e=>changeSelected(p=>{p.size=e.target.value;$("customPhotoFields").hidden=p.size!=="custom";autoPlace();}));
function applyCustomDimension(id,commit=false){
 const p=selected();if(!p)return;
 const field=$(id),raw=field.value.trim().replace(",",".");
 if(raw===""||raw==="."||!/^\d+(\.\d*)?$/.test(raw))return;
 const value=Number(raw);if(!Number.isFinite(value))return;
 p[id==="photoWidth"?"customW":"customH"]=Math.min(500,Math.max(1,value));
 $("customSizeReadout").textContent=p.customW+" × "+p.customH+" mm";
 drawSheet();
 if(commit){field.value=String(p[id==="photoWidth"?"customW":"customH"]);autoPlace();}
}
["photoWidth","photoHeight"].forEach(id=>{
 $(id).addEventListener("focus",()=>$(id).select());
 $(id).addEventListener("input",()=>applyCustomDimension(id,false));
 $(id).addEventListener("keyup",()=>applyCustomDimension(id,false));
 $(id).addEventListener("change",()=>applyCustomDimension(id,true));
 $(id).addEventListener("blur",()=>applyCustomDimension(id,true));
});
let bgModulePromise=null;
async function getBgModule(){if(!bgModulePromise)bgModulePromise=import("https://esm.sh/@bg0/browser@0.1.1");return bgModulePromise;}
$("aiRemoveBgBtn").addEventListener("click",async()=>{
 const p=selected();if(!p)return;
 const btn=$("aiRemoveBgBtn");p.aiProcessing=true;p.aiStatus="AI engine loading… first use downloads the model.";syncEditor();
 try{
  const {removeBackground}=await getBgModule();
  const result=await removeBackground(p.file,{quality:"quality",onProgress:({progress,message})=>{p.aiStatus=message||("Processing "+Math.round((progress||0)*100)+"%");if(selected()?.id===p.id)$("aiBgStatus").textContent=p.aiStatus;}});
  if(p.aiUrl)URL.revokeObjectURL(p.aiUrl);
  p.aiUrl=URL.createObjectURL(result.blob);p.aiImg=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=reject;image.src=p.aiUrl;});
  p.maskedCanvas=null;p.aiStatus="Background removed. Choose a background colour or keep transparent.";if(selected()?.id===p.id){$("selectedPreview").src=p.aiUrl;$("aiBgStatus").textContent=p.aiStatus;}drawSheet();renderList();
 }catch(error){p.aiStatus="Could not remove background: "+(error?.message||"Please try again or use a supported browser.");if(selected()?.id===p.id)$("aiBgStatus").textContent=p.aiStatus;}
 finally{p.aiProcessing=false;if(selected()?.id===p.id)btn.disabled=false;}
});
$("aiBgColor").addEventListener("change",e=>{const p=selected();if(!p)return;p.aiBgColor=e.target.value;drawSheet();});
$("aiResetBgBtn").addEventListener("click",()=>{const p=selected();if(!p)return;if(p.aiUrl)URL.revokeObjectURL(p.aiUrl);p.aiUrl=null;p.aiImg=null;p.aiBgColor="transparent";p.aiStatus="Original photo restored.";$("selectedPreview").src=p.url;$("aiBgStatus").textContent=p.aiStatus;drawSheet();});
$("backgroundToggleBtn").addEventListener("click",()=>{const panel=$("backgroundEditor"),open=panel.hidden;panel.hidden=!open;$("backgroundToggleBtn").setAttribute("aria-expanded",String(open));if(open)drawBackgroundEditor();});
$("brushSize").addEventListener("input",e=>$("brushValue").textContent=e.target.value+" px");
let maskDrawing=false,restoreMask=false;
function paintMask(e){const p=selected(),c=$("backgroundCanvas");if(!p||!p.maskCanvas)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*p.maskCanvas.width,y=(e.clientY-r.top)/r.height*p.maskCanvas.height,scale=p.maskCanvas.width/c.width,brush=Number($("brushSize").value)*scale,m=p.maskCanvas.getContext("2d");m.save();m.lineCap="round";m.lineJoin="round";m.lineWidth=brush;m.strokeStyle="#fff";m.fillStyle="#fff";m.globalCompositeOperation=restoreMask?"source-over":"destination-out";if(!paintMask.last){m.beginPath();m.arc(x,y,brush/2,0,Math.PI*2);m.fill();}else{m.beginPath();m.moveTo(paintMask.last.x,paintMask.last.y);m.lineTo(x,y);m.stroke();}m.restore();paintMask.last={x,y};p.maskedCanvas=null;drawBackgroundEditor();drawSheet();}
$("backgroundCanvas").addEventListener("pointerdown",e=>{maskDrawing=true;paintMask.last=null;$("backgroundCanvas").setPointerCapture(e.pointerId);paintMask(e);});
$("backgroundCanvas").addEventListener("pointermove",e=>{if(maskDrawing)paintMask(e);});
["pointerup","pointercancel","lostpointercapture"].forEach(type=>$("backgroundCanvas").addEventListener(type,()=>{maskDrawing=false;paintMask.last=null;}));
$("restoreBrushBtn").addEventListener("click",e=>{restoreMask=!restoreMask;e.currentTarget.classList.toggle("active",restoreMask);e.currentTarget.textContent=restoreMask?"Restore brush ON":"Restore brush";});
$("resetBackgroundBtn").addEventListener("click",()=>{const p=selected();if(!p)return;const m=p.maskCanvas.getContext("2d");m.globalCompositeOperation="source-over";m.fillStyle="#fff";m.fillRect(0,0,p.maskCanvas.width,p.maskCanvas.height);p.maskedCanvas=null;drawBackgroundEditor();drawSheet();});
$("copies").addEventListener("input",e=>changeSelected(p=>{p.copies=Math.round(safeNum(e.target.value,1,200,1));drawSheet();}));
$("copiesMinus").addEventListener("click",()=>changeSelected(p=>{p.copies=Math.max(1,p.copies-1);syncEditor();drawSheet();}));
$("copiesPlus").addEventListener("click",()=>changeSelected(p=>{p.copies=Math.min(200,p.copies+1);syncEditor();drawSheet();}));
$("zoom").addEventListener("input",e=>changeSelected(p=>{p.zoom=Number(e.target.value);$("zoomValue").textContent=p.zoom.toFixed(1)+"×";}));
$("brightness").addEventListener("input",e=>changeSelected(p=>{p.brightness=Number(e.target.value);$("brightnessValue").textContent=p.brightness+"%";}));
$("contrast").addEventListener("input",e=>changeSelected(p=>{p.contrast=Number(e.target.value);$("contrastValue").textContent=p.contrast+"%";}));
$("rotateBtn").addEventListener("click",()=>changeSelected(p=>{p.rotation=(p.rotation+90)%360;}));
$("resetPhotoBtn").addEventListener("click",()=>changeSelected(p=>{p.zoom=1;p.brightness=100;p.contrast=100;p.rotation=0;syncEditor();}));
$("paperSize").addEventListener("change",()=>{$("customPaperFields").hidden=$("paperSize").value!=="custom";setPage();});
["paperWidth","paperHeight","orientation","margin","gap","cutMarks"].forEach(id=>$(id).addEventListener("input",()=>{setPage();}));
$("autoArrangeBtn").addEventListener("click",autoPlace);
$("exportJpgBtn").addEventListener("click",exportJpg);$("exportPdfBtn").addEventListener("click",exportPdf);$("printBtn").addEventListener("click",printSheet);
canvas.addEventListener("pointerdown",e=>{
 const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*state.page.w,y=(e.clientY-r.top)/r.height*state.page.h;
 const items=layoutItems();const hit=items.find(it=>!it.overflow&&x>=it.x&&x<=it.x+it.w&&y>=it.y&&y<=it.y+it.h);
 if(hit){selectPhoto(hit.p.id);state.dragging={id:hit.p.id,dx:x-hit.x,dy:y-hit.y};canvas.setPointerCapture(e.pointerId);}
});
canvas.addEventListener("pointermove",e=>{
 if(!state.dragging)return;const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*state.page.w,y=(e.clientY-r.top)/r.height*state.page.h,p=selected();if(!p)return;
 const d=dimensions(p);const margin=safeNum($("margin").value,0,20,4);p.manual={x:Math.max(margin,Math.min(state.page.w-margin-d.w,x-state.dragging.dx)),y:Math.max(margin,Math.min(state.page.h-margin-d.h,y-state.dragging.dy))};drawSheet();
});
canvas.addEventListener("pointerup",()=>{if(state.dragging){const p=selected();if(p?.manual){p.x=p.manual.x;p.y=p.manual.y;}state.dragging=null;drawSheet();}});
$("jobName").addEventListener("change",()=>{const p=selected();if(p){p.job=$("jobName").value.trim()||"Customer job";renderList();}});
renderAll();
})();