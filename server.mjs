import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import handler from './api/analyze.mjs';
const root = new URL('./public/',import.meta.url);
const files = {'/':['index.html','text/html'], '/app.js':['app.js','text/javascript'], '/style.css':['style.css','text/css'], '/samples.js':['samples.js','text/javascript']};
createServer(async (req,res)=>{
  const path = new URL(req.url,'http://localhost').pathname;
  if (path === '/api/analyze') {
    let body = '';
    for await (const chunk of req) {body += chunk; if (body.length > 150000) {res.writeHead(413);res.end();return;}}
    try {req.body=JSON.parse(body);} catch {res.writeHead(400);res.end('Invalid JSON');return;}
    res.status = code => {res.statusCode=code;return res;};
    res.json = value => {res.setHeader('Content-Type','application/json');res.end(JSON.stringify(value));};
    return handler(req,res);
  }
  const entry=files[path];
  if (!entry) {res.writeHead(404);res.end('Not found');return;}
  try {res.setHeader('Content-Type',entry[1]);res.end(await readFile(new URL(entry[0],root)));}
  catch {res.writeHead(500);res.end('Unable to load page');}
}).listen(process.env.PORT || 3000,()=>console.log('CareerLaunch running at http://localhost:'+(process.env.PORT || 3000)));
