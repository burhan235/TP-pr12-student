import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {normalizeItems,counts,visibleItems} from '../src/taskLogic.js'
const read=n=>JSON.parse(readFileSync(new URL('../src/data/'+n+'.json',import.meta.url)))
const items=normalizeItems(read('items'))
test('new dataset',()=>assert.deepEqual(counts(items),{all:10,new:5,doing:5,done:0}))
test('active mapping',()=>assert.equal(items[1].status,'doing'))
test('search',()=>assert.equal(visibleItems(items,'all','Элемент 10').length,1))
for(const c of read('edge_cases')) test(c.case,()=>{const result=normalizeItems(c.items);if(c.case==='empty_list')assert.equal(result.length,0);else assert.deepEqual(result,[{id:1,title:'Без статуса',status:'new',priority:2}])})
test('invalid records rejected',()=>assert.throws(()=>normalizeItems([{id:1,title:' '} ])))
test('migration map',()=>{const csv=readFileSync(new URL('../src/data/migration_map.csv',import.meta.url),'utf8').trim().split(/\r?\n/);assert.equal(csv.length,7)})
