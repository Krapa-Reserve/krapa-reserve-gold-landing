import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const origin = 'http://127.0.0.1:4210';
createServer(async (request, response) => {
  response.setHeader('Cache-Control', 'no-store');
  const url = new URL(request.url, origin);
  if (request.method !== 'GET' || !/^\/(?:$|krapa\/|_next\/static\/|favicon)/.test(url.pathname)) {
    response.writeHead(404).end();
    return;
  }
  try {
    const upstream = await fetch(origin + url.pathname + url.search);
    const type = upstream.headers.get('content-type') ?? 'application/octet-stream';
    if (url.pathname === '/' && upstream.ok) {
      let page = (await upstream.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace('</body>', '<script src="/krapa/review.js" defer></script></body>');
      if (url.searchParams.has('compact')) {
        const css = await readFile(new URL('compact.css', import.meta.url), 'utf8');
        page = page.replace('</head>', '<style>' + css + '</style></head>');
        page = page.replace('</body>', `<script>
addEventListener('load',()=>{
const set=(q,t)=>document.querySelector(q).textContent=t;
set('.hero-copy','Build your gold holdings at your own pace.');
set('.intro-copy','Tangible, limited and valued across generations.');
set('.product .section-intro','For individuals and businesses: hold and manage Krapa Gold through Krapa Reserve Gold.');
const ps=document.querySelectorAll('.promises li');
ps[0].querySelector('p').textContent='Start online. Track your gold.';
ps[1].querySelector('p').textContent='Free up cash when plans change.';
ps[2].querySelector('p').textContent='Request physical gold delivery.';
set('.invitation h3','Open your account.');
set('.invitation p','Start holding Krapa Gold digitally.');
set('.ecosystem .section-intro','Custody, reserve checks and delivery.');
document.querySelectorAll('.ecosystem-roles p').forEach(e=>e.remove());
const footer=document.querySelector('.footer-inner');
const links=document.createElement('nav');links.className='compact-links';links.setAttribute('aria-label','Footer');
for(const label of ['How it works','Backing','Contact']){const source=[...footer.querySelectorAll('a,button')].find(e=>e.textContent===label);links.append(source);}
footer.querySelectorAll('.footer-group').forEach(e=>e.remove());
footer.insertBefore(links,footer.querySelector('.footer-base'));
document.querySelector('.footer-brand p')?.remove();
dispatchEvent(new Event('resize'));
});
</script></body>`);
      }
      response.writeHead(200, {'Content-Type': type}).end(page);
    } else if (url.pathname === '/krapa/review.js' && upstream.ok) {
      const original = await upstream.text();
      const calculation = 'return Math.max(1, innerHeight - headerHeight());';
      if (!original.includes(calculation)) throw new Error('Unexpected baseline');
      const script = original.replace(calculation, `if (narrow.matches) {
    return Math.max(1, parseFloat(getComputedStyle(story).minHeight));
  }
  ${calculation}`);
      response.writeHead(200, {'Content-Type': type}).end(script);
    } else {
      response.writeHead(upstream.status, {'Content-Type': type}).end(Buffer.from(await upstream.arrayBuffer()));
    }
  } catch {
    if (!response.headersSent) response.writeHead(502);
    response.end('The pre-fix landing preview needs localhost:4210.');
  }
}).listen(4223, '0.0.0.0');


