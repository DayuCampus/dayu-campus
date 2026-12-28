// 先启动信纸。只把场景需要的入口交给稍后到达的三维脚本。
import {personal} from './vault.js'
import {startVisit,issueCard,mountStudio,signed} from './issue.js'

const meta=name=>document.querySelector('meta[name="'+name+'"]')?.content
const replay=new URLSearchParams(location.search).get('mail')==='1'||meta('dayu-letter')==='1'
const route=location.hash.slice(1)||meta('campus-route')||''
const site=/^(?:new(?:\/|$)|X[A-Z]\d)/i.test(route)?'new':'old'
const enabled=!document.documentElement.hasAttribute('data-local-review')
const opening=enabled?personal().then(state=>{
 const ticket=startVisit(site,state,replay,undefined,state.receipt)
 delete state.receipt
 performance.mark('admission')
 return {state,ticket,first:!signed(state.student)}
}).catch(e=>{
 console.warn('稍后重试校牌',e.message)
 return null
}):null
window.takeAdmission=views=>{
 delete window.takeAdmission
 mountStudio(views)
 return {opening,issueCard,startVisit,personal}
}
