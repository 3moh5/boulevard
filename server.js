const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const PUB=path.join(__dirname,'public'),DATA=process.env.DATA_DIR||process.env.RAILWAY_VOLUME_MOUNT_PATH||path.join(__dirname,'data');
const CODE=process.env.ADMIN_CODE||'',KEY=crypto.createHash('sha256').update('s:'+CODE).digest();
fs.mkdirSync(path.join(DATA,'img'),{recursive:true});
const read=(f,d)=>{try{return JSON.parse(fs.readFileSync(path.join(DATA,f),'utf8'))}catch{return d}};
const write=(f,v)=>{const p=path.join(DATA,f);fs.writeFileSync(p+'.tmp',JSON.stringify(v));fs.renameSync(p+'.tmp',p)};
const content=()=>Object.assign({name:'بوليفارد الموصل',nameEn:'Boulevard Mosul',whatsapp:'',floorStatus:{},prices:{},towers:[],texts:{}},read('content.json',{}));
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.hdr':'application/octet-stream'};
const send=(res,status,body,type='application/json; charset=utf-8',extra={})=>{res.writeHead(status,{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache',...extra});res.end(typeof body==='string'||Buffer.isBuffer(body)?body:JSON.stringify(body))};
const body=(req,max)=>new Promise((ok,no)=>{const a=[];let n=0;req.on('data',c=>{n+=c.length;if(n>max){no(Error('الملف كبير جداً'));req.destroy()}else a.push(c)});req.on('end',()=>ok(Buffer.concat(a)));req.on('error',no)});
const sign=t=>crypto.createHmac('sha256',KEY).update(String(t)).digest('hex');
const same=(a,b)=>a.length===b.length&&crypto.timingSafeEqual(Buffer.from(a),Buffer.from(b));
const authed=req=>{const m=/(?:^|; )a=(\d+)\.([a-f0-9]{64})/.exec(req.headers.cookie||'');return !!(CODE&&m&&+m[1]>Date.now()&&same(m[2],sign(m[1])))};
const hits=new Map(),limited=(k,max)=>{const now=Date.now(),l=(hits.get(k)||[]).filter(t=>now-t<9e5);hits.set(k,l);if(l.length>=max)return true;l.push(now);return false};
const images=()=>fs.readdirSync(path.join(PUB,'img'));
const SKIES=JSON.parse(fs.readFileSync(path.join(PUB,'sky','presets.json'),'utf8')),CUSTOM=['sky.hdr','sky.jpg','sky.png'];
const custom=()=>{const n=CUSTOM.find(n=>fs.existsSync(path.join(DATA,n)));return n?n+'?v='+Math.round(fs.statSync(path.join(DATA,n)).mtimeMs):''};
const dropSky=()=>CUSTOM.forEach(n=>fs.rmSync(path.join(DATA,n),{force:true}));
const kind=b=>b.subarray(0,2).toString()==='#?'?'sky.hdr':b[0]===0xff&&b[1]===0xd8?'sky.jpg':b.subarray(1,4).toString()==='PNG'?'sky.png':'';
const ARABIC=/>([^<>]*[\u0600-\u06FF][^<>]*)</g,page=()=>fs.readFileSync(path.join(PUB,'index.html'),'utf8');
const split=h=>h.split(/(<(?:script|style)[\s\S]*?<\/(?:script|style)>)/);
const texts=()=>[...new Set(split(page()).filter((_,i)=>!(i%2)).flatMap(p=>[...p.matchAll(ARABIC)].map(m=>m[1].trim())))];
const esc=s=>String(s).replace(/&(?![a-z#0-9]+;)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function render(){const t=content().texts;return split(page()).map((p,i)=>i%2?p:p.replace(ARABIC,(m,x)=>{const k=x.trim();return Object.hasOwn(t,k)?'>'+x.replace(k,()=>esc(t[k]))+'<':m})).join('')}
function file(res,p){fs.stat(p,(e,s)=>{if(e||!s.isFile())return send(res,404,'غير موجود','text/plain; charset=utf-8');res.writeHead(200,{'Content-Type':TYPES[path.extname(p).toLowerCase()]||'application/octet-stream','Content-Length':s.size,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});fs.createReadStream(p).pipe(res)})}
http.createServer(async(req,res)=>{try{
const url=new URL(req.url,'http://x'),p=decodeURIComponent(url.pathname),M=req.method;
const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress).split(',').pop().trim();
if(p==='/'||p==='/index.html')return send(res,200,render(),TYPES['.html']);
if(p==='/config.js'){const c=content();delete c.texts;const u=custom(),mode=c.skyMode||(u?'custom':'original');if(mode==='custom'&&u)c.sky=u;else if(Object.hasOwn(SKIES,mode)){c.sky='sky/'+mode+'.jpg';c.skyLook=SKIES[mode].look}return send(res,200,'window.CONFIG='+JSON.stringify(c),TYPES['.js'])}
if(p==='/admin')return file(res,path.join(__dirname,'admin.html'));
if(p==='/api/lead'&&M==='POST'){if(limited('lead'+ip,5))return send(res,429,{});const d=JSON.parse(await body(req,4000)),s=v=>String(v||'').slice(0,200);const l=read('leads.json',[]);l.unshift({at:new Date().toISOString(),name:s(d.name),phone:s(d.phone),interest:s(d.interest)});write('leads.json',l.slice(0,2000));return send(res,200,{})}
if(p==='/api/login'&&M==='POST'){if(!CODE)return send(res,503,{error:'لم يُضبط المتغير ADMIN_CODE'});if(limited(ip,5)||limited('all',30))return send(res,429,{error:'محاولات كثيرة، انتظر ربع ساعة'});const d=JSON.parse(await body(req,1000));if(!same(sign('c'+d.code),sign('c'+CODE)))return send(res,401,{error:'الرمز غير صحيح'});hits.delete(ip);const x=Date.now()+288e5;return send(res,200,{},undefined,{'Set-Cookie':`a=${x}.${sign(x)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800`+(req.headers['x-forwarded-proto']==='https'?'; Secure':'')})}
if(p.startsWith('/api/')){if(!authed(req))return send(res,401,{error:'سجّل الدخول'});
 if(p==='/api/admin'&&M==='GET')return send(res,200,{content:content(),texts:texts(),images:images(),leads:read('leads.json',[]),sky:custom(),skies:SKIES});
 if(p==='/api/content'&&M==='PUT'){const d=JSON.parse(await body(req,5e5));write('content.json',d);return send(res,200,{})}
 if(p==='/api/logout'&&M==='POST')return send(res,200,{},undefined,{'Set-Cookie':'a=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0'});
 if(p==='/api/sky'){if(M==='DELETE'){dropSky();return send(res,200,{})}
  if(M==='PUT'){const b=await body(req,4e7),n=kind(b);if(!n)return send(res,400,{error:'الصيغة غير مدعومة. ارفع HDR أو JPG أو PNG'});dropSky();fs.writeFileSync(path.join(DATA,n),b);return send(res,200,{sky:custom()})}}
 if(p==='/api/file'){const n=url.searchParams.get('name')||'';const ok=(n.startsWith('img/')&&images().includes(n.slice(4)));if(!ok)return send(res,400,{error:'اسم غير مسموح'});const dst=path.join(DATA,n);
  if(M==='DELETE'){fs.rmSync(dst,{force:true});return send(res,200,{})}
  if(M==='PUT'){fs.writeFileSync(dst,await body(req,4e7));return send(res,200,{})}}
 return send(res,404,{})}
const rel=path.normalize(p).replace(/^[/\\]+/,'');
if(CUSTOM.includes(rel))return file(res,path.join(DATA,rel));
const own=path.join(DATA,rel);if(rel.startsWith('img'+path.sep)&&own.startsWith(path.join(DATA,'img')+path.sep)&&fs.existsSync(own))return file(res,own);
const f=path.join(PUB,rel);if(!f.startsWith(PUB+path.sep))return send(res,403,{});file(res,f);
}catch(e){if(!res.headersSent)send(res,400,{error:e.message})}}).listen(process.env.PORT||3000,'0.0.0.0',()=>console.log('ready'));
