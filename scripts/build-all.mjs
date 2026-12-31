import { spawnSync } from 'node:child_process';
import process from 'node:process';
const npm=process.platform==='win32'?'npm.cmd':'npm';
for(const app of ['office-course','data-analysis-course']){
 console.log('\n===== Building '+app+' =====\n');
 const result=spawnSync(npm,['run','build'],{cwd:app,stdio:'inherit',shell:process.platform==='win32'});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status??1);
}
console.log('\nBoth course platforms built successfully.');
