const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
let elements={},store={};
function el(id){return elements[id]??={}}
vm.runInNewContext(code+`
assert(!archivesDJ[5][3]);annalesDJ();assert.equal(archivesDJ.length,6);assert.equal(app.innerHTML.match(/<details>/g).length,160);
assert.equal(numeroDJ(3,19),'19a');assert.equal(numeroDJ(3,22),'20b');assert.equal(numeroDJ(3,40),38);
annalesDJ('Chimie');assert.equal(app.innerHTML.match(/<details>/g).length,120);
annalesDJ('SVT');assert.equal(app.innerHTML.match(/<details>/g).length,40);
annalesDJ('Français');assert(!app.innerHTML.includes('<details>'));home();
assert.equal(bank.length,60);
assert.equal(new Set(bank.map(x=>x[2])).size,60);
for(let [m,t,q,o,k,e] of bank){assert.equal(new Set(o).size,4);assert(o[k]&&q&&t&&e)}
for(let m of ['SVT','Chimie','Français','Toutes']){
 el('#mat').value=m;el('#size').value=40;start(false);
 assert.equal(ids.length,m==='Toutes'?40:20);
 assert.equal(new Set(ids).size,ids.length);
 ans=ids.map(id=>bank[id][4]);ans[1]=-1;finish();assert.equal(errors.length,1);
 start(true);assert.equal(ids.length,1);ans[0]=bank[ids[0]][4];finish();assert.equal(errors.length,0);
 assert(app.innerHTML.includes('20 / 20'));
}
el('#timed').checked=true;start(false);end=Date.now()-1;tick();assert(!active);assert.equal(errors.length,40);
resetAll();assert.equal(errors.length,0);
for(let j=0;j<6;j++){writeTask(j);assert(app.innerHTML.includes(written[j][3]))}
`,{assert,el,document:{querySelector:el,getElementById:el},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},confirm:()=>true,scrollTo(){},clearInterval(){},setInterval(){}});
console.log('OK : banque, matières, série mixte, correction, reprise, temps écoulé, remise à zéro, écrits.');
vm.runInNewContext(code+`
for(const m of ['SVT','Chimie','Français']){
 study(m);assert.equal(app.innerHTML.split('<details>').length-1,20);
 const items=bank.filter(x=>x[0]===m),tasks=written.filter(x=>x[0]===m);
 assert.equal(tasks.length,2);
 assert.equal(items.length,20);
 if(typeof exportSubject==='function')exportSubject(m,items,tasks)
}
`,{assert,el,document:{querySelector:el,getElementById:el},scrollTo(){},clearInterval(){},exportSubject:global.exportSubject});
const tutor=require('./api/tutor.js');
const fake={setHeader(){},status(s){this.s=s;return this},json(obj){return this.s}};
(async()=>{
 assert.equal(await tutor({method:'GET'},fake),405);
 assert.equal(await tutor({method:'POST',body:{id:99,choice:0}},fake),400);
 assert.equal(await tutor({method:'POST',headers:{},body:{id:1,choice:0}},fake),401);
 console.log('OK : contrôles de la route du tuteur');
})().catch(err=>{console.error(err);process.exitCode=1});
