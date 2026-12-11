import {readdirSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {parse,compileScript,compileTemplate} from '@vue/compiler-sfc'
let count=0
function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const f=join(dir,e.name);if(e.isDirectory())walk(f);else if(/\.(js|mjs)$/.test(f)){execFileSync(process.execPath,['--check',f]);count++}else if(f.endsWith('.vue')){const {descriptor,errors}=parse(readFileSync(f,'utf8'),{filename:f});if(errors.length)throw Error(String(errors));const script=compileScript(descriptor,{id:f});const result=compileTemplate({source:descriptor.template.content,filename:f,id:f,compilerOptions:{bindingMetadata:script.bindings}});if(result.errors.length)throw Error(String(result.errors));count++}}}
walk('src');walk('tests');console.log(`Static checks passed: ${count} files`)
