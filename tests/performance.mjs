import {readFileSync} from 'node:fs'
import {performance} from 'node:perf_hooks'
import assert from 'node:assert/strict'
import {normalizeItems,visibleItems,counts} from '../src/taskLogic.js'
const read=n=>JSON.parse(readFileSync(new URL('../src/data/'+n+'.json',import.meta.url)))
const seed=normalizeItems(read('items'))
for(const c of read('performance_cases')) {
 const items=Array.from({length:c.items??1000},(_,i)=>({...seed[i%seed.length],id:i+1})); const switches=c.switches??1
 let before=0,after=0; const times=[]
 for(const optimized of [false,true]) {const start=performance.now();for(let j=0;j<switches;j++){const f=j%2?'doing':'all';let list; if(optimized){list=visibleItems(items,f);after+=items.length;const stats=counts(items);after+=items.length;assert.equal(stats.all,items.length)}else{list=visibleItems(items,f);visibleItems(items,f);before+=items.length*2;for(const s of ['new','doing','done'])items.filter(i=>i.status===s);before+=items.length*3}assert.equal(list.length,f==='all'?items.length:items.filter(i=>i.status===f).length)}times.push(performance.now()-start)}
 console.log(`${c.case}: visits ${before} -> ${after}; milliseconds ${times.map(x=>x.toFixed(3)).join(' -> ')}`)
}
