import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {normalizeItems,visibleItems,counts} from '../src/taskLogic.js'
const read=n=>JSON.parse(readFileSync(new URL('../src/data/'+n+'.json',import.meta.url)))
const source=n=>readFileSync(new URL('../src/'+n,import.meta.url),'utf8')
const checks={B01:()=>{assert.match(source('composables/useItems.js'),/computed\(\(\) => visibleItems/);assert.doesNotMatch(source('App.vue').split('<template>')[1],/\.filter\(/)},B02:()=>{const card=source('components/ItemCard.vue');assert.match(card,/\$emit\('status'/);assert.doesNotMatch(card,/props\.item\.\w+\s*=(?!=)/)},B03:()=>assert.match(source('components/ItemList.vue'),/:key="item.id"/),B04:()=>{const items=normalizeItems(read('broken_items'));assert.deepEqual(items.map(i=>i.title),['OK','Без названия #2','Без названия #3']);assert.equal(visibleItems(items,'all','названия').length,2)}}
for(const c of read('bug_cases')) test(c.id+' '+c.description,checks[c.id])
test('single pass counts',()=>assert.deepEqual(counts(normalizeItems(read('broken_items'))),{all:3,new:1,doing:2,done:0}))
test('null query',()=>assert.equal(visibleItems(normalizeItems(read('broken_items')),'all',null).length,3))
