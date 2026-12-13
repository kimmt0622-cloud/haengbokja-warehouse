window.supabase={createClient(){
 const db={items:[],shows:[],bookings:[],logs:[],issues:[],notes:[],issue_comments:[],works:[{id:'w1',name:'오즈',genre:'청소년 뮤지컬',sort:1},{id:'w2',name:'넌 특별하단다',genre:'가족 뮤지컬',sort:2}]};let n=1;const subs=[];window.__db=()=>db;
 const fire=()=>subs.forEach(f=>f());
 const defs={bookings:{state:'예약'},issues:{status:'접수'},shows:{stage:'준비 중'},notes:{done:false},items:{bldg:'A동',parts:'',memo:'',loc:''}};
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
 let sess=null;
 return {auth:{getSession:async()=>({data:{session:sess}}),signInWithPassword:async({password})=>password==='pw'?(sess={},{error:null}):{error:{}},signOut:async()=>{sess=null}},
  from:q,storage:{from(){return {upload:async(path,blob)=>{window.__ph=window.__ph||{};window.__ph[path]=URL.createObjectURL(blob);return {error:null}},getPublicUrl:p=>({data:{publicUrl:(window.__ph&&window.__ph[p])||''}}),remove:async()=>({error:null})}}},channel(){const c={on(a,b,f){subs.push(f);return c},subscribe(cb){cb('SUBSCRIBED');return c}};return c},removeChannel(){}};
}};
