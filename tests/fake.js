window.supabase={createClient(){
 const db={items:[],shows:[],bookings:[],logs:[],issues:[]};let n=1;const subs=[];
 const fire=()=>subs.forEach(f=>f());
 function q(t){let op='select',row=null,id=null;const p={
  select(){return p},order(){return p},limit(){return p},
  insert(r){op='ins';row=r;return p},update(r){op='upd';row=r;return p},delete(){op='del';return p},
  eq(k,v){id=v;return p},
  then(res,rej){let out;
   if(op==='select')out={data:db[t].map(x=>({...x})),error:null};
   if(op==='ins'){db[t].push({id:'id'+(n++),state:'예약',status:'접수',at:new Date().toISOString(),created_at:new Date().toISOString(),...row});out={error:null};setTimeout(fire,10)}
   if(op==='upd'){Object.assign(db[t].find(x=>x.id===id),row);out={error:null};setTimeout(fire,10)}
   if(op==='del'){db[t]=db[t].filter(x=>x.id!==id);if(t!=='bookings')db.bookings=db.bookings.filter(b=>b.show_id!==id&&b.item_id!==id);out={error:null};setTimeout(fire,10)}
   return Promise.resolve(out).then(res,rej)}};return p}
 let sess=null;
 window.__db=()=>db;return {auth:{getSession:async()=>({data:{session:sess}}),signInWithPassword:async({password})=>password==='pw'?(sess={},{error:null}):{error:{}},signOut:async()=>{sess=null}},
  from:q,channel(){const c={on(a,b,f){subs.push(f);return c},subscribe(cb){cb('SUBSCRIBED');return c}};return c},removeChannel(){}};
}};
