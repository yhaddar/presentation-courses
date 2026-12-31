import { spawn } from 'node:child_process';
import process from 'node:process';
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const apps = [{name:'OFFICE',cwd:'office-course',port:5176},{name:'DATA ANALYST',cwd:'data-analysis-course',port:5174}];
const children=[]; let stopping=false;
for (const app of apps) {
 const child=spawn(npm,['run','dev','--','--host','127.0.0.1','--port',String(app.port),'--strictPort'],{cwd:app.cwd,stdio:'inherit',shell:process.platform==='win32'});
 children.push(child);
 child.on('error',error=>{console.error('['+app.name+'] '+error.message);stop(1)});
 child.on('exit',code=>{if(!stopping&&code!==0)stop(code??1)});
}
console.log('\nOffice & Bureautique : http://localhost:5176');
console.log('Data Analyst         : http://localhost:5174');
console.log('Press Ctrl+C to stop both servers.\n');
function stop(code=0){if(stopping)return;stopping=true;for(const child of children)if(!child.killed)child.kill('SIGTERM');process.exitCode=code;}
process.on('SIGINT',()=>stop(0));
process.on('SIGTERM',()=>stop(0));
