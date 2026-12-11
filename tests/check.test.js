import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {visibleItems,counts,validateTitle,makeItem,removeItem} from '../src/taskLogic.js'
const read=n=>JSON.parse(readFileSync(new URL('../src/data/'+n+'.json',import.meta.url)))
const items=read('items-pr12'),filters=read('filters'),states=read('ui_states')
test('12 records',()=>assert.equal(items.length,12))
test('4 filters',()=>assert.deepEqual(filters.map(f=>f.id),['all','new','doing','done']))
test('counts',()=>assert.deepEqual(counts(items),{all:12,new:4,doing:4,done:4}))
test('filter new',()=>assert.equal(visibleItems(items,'new').length,4))
test('filter doing',()=>assert.equal(visibleItems(items,'doing').length,4))
test('filter done',()=>assert.equal(visibleItems(items,'done').length,4))
test('search and empty',()=>{assert.equal(visibleItems(items,'all','ЗАДАЧА 12').length,1);assert.equal(visibleItems(items,'all','missing').length,0)})
test('required title',()=>{assert.ok(validateTitle('  '));assert.throws(()=>makeItem(13,' ',2))})
test('add and remove',()=>{const item=makeItem(13,' Новая ',2);assert.deepEqual(item,{id:13,title:'Новая',status:'new',priority:2});assert.equal(removeItem([...items,item],13).length,12)})
test('UI states dataset',()=>assert.deepEqual(states.map(s=>s.state),['loading','error','empty','success']))
