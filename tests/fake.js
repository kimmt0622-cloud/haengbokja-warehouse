window.supabase={createClient(){
 const db={items:[],shows:[],bookings:[],logs:[],issues:[],notes:[],issue_comments:[],members:[],kits:[],kit_items:[],works:[{id:'w1',name:'오즈',genre:'청소년 뮤지컬',sort:1},{id:'w2',name:'넌 특별하단다',genre:'가족 뮤지컬',sort:2}]};let n=1;const subs=[];window.__db=()=>db;
 const fire=()=>subs.forEach(f=>f());
 const defs={bookings:{state:'예약'},issues:{status:'접수'},shows:{stage:'준비 중'},notes:{done:false},items:{bldg:'A동',parts:'',memo:'',loc:'',model:'',spec:'',effect:'',kind:'',ord:100}};
 function q(t){let op='select',row=null,ids=null,ret=false;const p={
  select(){ret=true;return p},order(){return p},limit(){return p},
  insert(r){op='ins';row=r;return p},update(r){op='upd';row=r;return p},delete(){op='del';return p},
  eq(k,v){ids=[v];return p},in(k,v){ids=v;return p},
  then(res,rej){let out={error:null};const now=new Date().toISOString();
   if(op==='select')out={data:db[t].map(x=>({...x})),error:null};
   if(op==='ins'){const rec={id:'id'+(n++),...(defs[t]||{}),at:now,created_at:now,...row};db[t].push(rec);out={data:ret?[rec]:null,error:null};setTimeout(fire,10)}
   if(op==='upd'){db[t].filter(x=>ids.includes(x.id)).forEach(x=>Object.assign(x,row));setTimeout(fire,10)}
   if(op==='del'){db[t]=db[t].filter(x=>!ids.includes(x.id));setTimeout(fire,10)}
   return Promise.resolve(out).then(res,rej)}};return p}
 let sess=null;const S={invite:'pw',admin:'adm',pw:'pw2'};window.__S=S;
 const rpc=async(fn,a)=>{const m=db.members.find(x=>x.dev===a.device);
  if(fn==='join_team'){if(a.code!==S.invite&&a.code!==S.admin)return {data:{ok:false,why:'code'}};let r=m;if(!r){r={id:'m'+(n++),dev:a.device,name:a.p_name,role:a.p_role,admin:a.code===S.admin,blocked:false,created_at:new Date().toISOString(),last_seen:new Date().toISOString()};db.members.push(r)}if(r.blocked)return {data:{ok:false,why:'blocked'}};return {data:{ok:true,pw:S.pw,admin:r.admin,id:r.id}}}
  if(fn==='rejoin'){if(!m)return {data:{ok:false,why:'unknown'}};if(m.blocked)return {data:{ok:false,why:'blocked'}};return {data:{ok:true,pw:S.pw,admin:m.admin,id:m.id}}}
  if(fn==='get_invite')return {data:m&&m.admin?{ok:true,code:S.invite}:{ok:false}};
  if(fn==='new_invite'){if(!(m&&m.admin))return {data:{ok:false}};S.invite='new'+(n++);return {data:{ok:true,code:S.invite}}}
  if(fn==='set_admin'){if(!(m&&m.admin))return {data:{ok:false}};db.members.find(x=>x.id===a.member).admin=a.on_off;return {data:{ok:true}}}
  if(fn==='set_blocked'){if(!(m&&m.admin))return {data:{ok:false}};db.members.find(x=>x.id===a.member).blocked=a.on_off;if(a.on_off){S.pw='pw'+(n++);sess=null}setTimeout(fire,10);return {data:{ok:true}}}};
 return {auth:{getSession:async()=>({data:{session:sess}}),signInWithPassword:async({password})=>password===S.pw?(sess={},{error:null}):{error:{}},onAuthStateChange(){},signOut:async()=>{sess=null}},
  from:q,rpc,storage:{from(){return {upload:async(path,blob)=>{window.__ph=window.__ph||{};window.__ph[path]=URL.createObjectURL(blob);return {error:null}},getPublicUrl:p=>({data:{publicUrl:(window.__ph&&window.__ph[p])||''}}),remove:async()=>({error:null})}}},channel(){const c={on(a,b,f){subs.push(f);return c},subscribe(cb){cb('SUBSCRIBED');return c}};return c},removeChannel(){}};
}};
