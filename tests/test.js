// 가짜 저장소로 화면 흐름을 시험한다: node tests/test.js
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const path=require('path');const OUT=process.env.OUT||'/tmp/t';
(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
 const p=await b.newPage({viewport:{width:400,height:850}});
 globalThis.__p=p;const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>addEventListener('unhandledrejection',e=>console.log('UR '+e.reason)));
 p.on('console',m=>{if(m.text().startsWith('UR'))errs.push(m.text())});
 await p.route('**/supabase.js',r=>r.fulfill({path:path.join(__dirname,'fake.js'),contentType:'text/javascript'}));
 await p.route('**/fonts.googleapis.com/**',r=>r.abort());
 await p.goto('file://'+path.join(__dirname,'..','index.html')+'#k=adm');
 const w=()=>p.waitForTimeout(250), sub=sel=>p.click(sel+' button:not([type=button])');
 console.log('hash after:',await p.evaluate(()=>location.hash));await p.fill('#lname','박도현');await sub('#login');console.log('need role:',await p.textContent('#lerr'));await p.click('[data-role=무대감독]');await sub('#login');await w();console.log('me:',await p.textContent('#meBtn'));
 // 관리자: 사람 관리
 await p.click('#meBtn');await p.click('[data-admin]');await w();console.log('admin:',(await p.textContent('#dlgBody')).replace(/\s+/g,' ').slice(0,120));await p.click('[data-new-inv]');await p.click('[data-new-inv]');await w();console.log('inv:',await p.evaluate(()=>window.__S.invite));await p.evaluate(()=>window.__db().members.push({id:'mx',dev:'zz',name:'최민호',role:'팀장',admin:false,blocked:false,created_at:new Date().toISOString(),last_seen:new Date().toISOString()}));await p.click('[data-close]');await p.click('#meBtn');await p.click('[data-admin]');await w();await p.click('[data-adm=mx]');await w();console.log('admin set:',await p.evaluate(()=>window.__db().members.find(m=>m.id==='mx').admin));await p.screenshot({path:OUT+'/admin.png'});await p.click('[data-close]');
 // 장비 셋
 await p.click('nav [data-v=items]');
 for(const [nm,c,tot,parts] of [['LED 파 조명','조명','10','본체, 전원선, 클램프'],['무선 마이크','음향','6',''],['XLR 케이블 10M','음향','20','']]){
  await p.click('[data-new=item]');await p.fill('#iname',nm);await p.selectOption('#icat',c);await p.fill('#itot',tot);if(c==='음향'){await p.fill('#ikind',nm==='무선 마이크'?'마이크':'선')}if(c==='음향'&&nm==='무선 마이크'){await p.fill('#imodel','젠하이저 EW-D');await p.fill('#ispec','주파수 대역 A\n배터리 AA 2개')}if(parts)await p.fill('#iparts',parts);await sub('#fit');await w();}
 console.log('spec:',await p.evaluate(()=>JSON.stringify(window.__db().items.map(i=>i.model+'/'+i.spec))));console.log('cats:',(await p.textContent('.catbar')).replace(/\s+/g,' '));await p.click('[data-catb=음향]');console.log('음향 list:',await p.locator('[data-item]').count());await p.click('[data-catb=전체]');await p.screenshot({path:OUT+'/items.png'});
 // 부자재
 await p.click('[data-catb=부자재]');for(const [nm,t] of [['DMX 케이블 3M (5핀)','20'],['DMX 케이블 15M (5핀)','10'],['DMX 케이블 1M (투어세트용)','10'],['멀티탭','5']]){await p.click('[data-new=misc]');await p.fill('#iname',nm);await p.fill('#itot',t);await sub('#fit');await w();}
 await p.click('[data-mcat="조명 부자재"]');console.log('misc:',(await p.textContent('main')).replace(/\s+/g,' ').slice(-90));await p.screenshot({path:OUT+'/misc.png',fullPage:true});
 await p.click('[data-mcat="전체"]');await p.click('[data-catb=조명]');console.log('kinds:',await p.evaluate(()=>JSON.stringify(window.__db().items.map(i=>[i.name,i.kind,i.ord]))));console.log('gear count:',await p.locator('[data-item]').count());await p.click('[data-catb=전체]');
 // 사진
 await p.click('[data-item] >> nth=0');await p.click('[data-edit-item]');await p.setInputFiles('#phin',[path.join(__dirname,'sample.png')]);await w();await sub('#fit');await p.waitForTimeout(800);
 console.log('photos:',JSON.stringify(await p.evaluate(()=>window.__db().items.map(i=>(i.photos||[]).length))));
 await p.click('[data-item] >> nth=0');await w();await p.screenshot({path:OUT+'/photo.png'});await p.click('.gallery img');await w();await p.screenshot({path:OUT+'/zoom.png'});await p.click('[data-unzoom]');await p.click('[data-close]');
 // 공연 둘
 await p.click('nav [data-v=shows]');
 for(const [nm,lead] of [['봄날의 정원','이수진'],['달빛 우체국','최민호']]){await p.click('nav [data-v=shows]');await p.click('[data-new=show]');await p.fill('#sname',nm);await p.fill('#slead',lead);await sub('#fsh');await w();}
 await p.click('nav [data-v=shows]');await p.click('[data-work=오즈]');console.log('work prefill:',await p.inputValue('#sname'));await sub('#fsh');await w();await p.click('[data-back]');await p.screenshot({path:OUT+'/shows.png',fullPage:true});await p.click('[data-open-show] >> text=달빛 우체국');
 // 지금 달빛 우체국 화면. 장비 담기
 await p.click('[data-pick]');for(let i=0;i<6;i++)await p.click('[aria-label="LED 파 조명 하나 담기"]');
 await p.click('[data-pcat=음향]');await p.click('[aria-label="XLR 케이블 10M 하나 담기"]');await p.fill('[aria-label="XLR 케이블 10M 수량"]','12');await p.locator('[aria-label="XLR 케이블 10M 수량"]').dispatchEvent('change');await w();
 await p.screenshot({path:OUT+'/pick.png'});
 await p.click('[data-pick-save]');await w();
 // 봄날의 정원에도 LED 6
 await p.click('[data-back]');await p.click('[data-open-show] >> text=봄날의 정원');await p.click('[data-pick]');
 await p.click('[aria-label="LED 파 조명 하나 담기"]');await p.fill('[aria-label="LED 파 조명 수량"]','6');await p.locator('[aria-label="LED 파 조명 수량"]').dispatchEvent('change');await w();
 console.log('pick out:',(await p.textContent('#outbox')).replace(/\s+/g,' '));
 await p.click('[data-pick-save]');await w();
 console.log('alert:',await p.locator('.alert').first().textContent().catch(()=>'none'));
 // 세트 만들고 끌어다 담기
 await p.click('nav [data-v=items]');await p.click('[data-imode=kit]');await p.click('[data-new=kit]');await p.fill('#kname','음향 1번 세트');await p.click('[data-kcat=음향]');
 await p.click('[data-km]:has-text("+") >> nth=0');await p.click('[data-km]:has-text("+") >> nth=0');await sub('#fkit');await w();
 console.log('kits:',await p.evaluate(()=>JSON.stringify([window.__db().kits.map(k=>k.name),window.__db().kit_items.map(k=>k.qty)])));
 await p.screenshot({path:OUT+'/kits.png',fullPage:true});
 await p.click('[data-imode=item]');await p.screenshot({path:OUT+'/grid.png',fullPage:true});
 await p.click('nav [data-v=shows]');await p.click('[data-open-show] >> text=오즈');await p.click('[data-pick]');await w();
 {const h=await p.locator('[data-drag^="kit:"]').boundingBox(),o=await p.locator('#outbox').boundingBox();
  await p.mouse.move(h.x+h.width/2,h.y+h.height/2);await p.mouse.down();await p.mouse.move(h.x+30,h.y-10,{steps:4});await p.mouse.move(o.x+o.width/2,o.y+o.height/2,{steps:8});await p.mouse.up();await w();}
 console.log('drag out:',(await p.textContent('#outbox')).replace(/\s+/g,' '));
 await p.screenshot({path:OUT+'/pick2.png'});
 await p.click('[data-pick-save]');await w();
 console.log('kit booking:',await p.evaluate(()=>JSON.stringify(window.__db().bookings.filter(b=>b.kit_id).map(b=>b.qty))));
 await p.click('[data-back]');await p.click('[data-open-show] >> text=봄날의 정원');
 // 요청, 진행
 await p.fill('#nreq','무빙 2대 더 필요');await sub('.noteform[data-kind=요청]');await w();
 await p.fill('#nprog','셋업 끝');await sub('.noteform[data-kind=진행]');await w();
 await p.check('[data-done]');await w();
 // 전부 내보냄, 반납
 await p.click('[data-allout]');await w();
 console.log('stage:',await p.evaluate(()=>window.__db().shows.map(s=>s.stage).join(',')));
 await p.screenshot({path:OUT+'/show.png',fullPage:true});
 await p.click('[data-return]');await p.click('summary');await p.selectOption('[data-rk]','빠짐');await p.fill('[data-rn]','클램프 하나 없음');await sub('#fret');await w();
 console.log('issues:',JSON.stringify(await p.evaluate(()=>window.__db().issues.map(x=>[x.kind,x.note]))));
 console.log('stage after return:',await p.evaluate(()=>window.__db().shows.map(s=>s.stage).join(',')));
 // 수리, 달력
 await p.click('nav [data-v=fix]');await p.click('[data-new-iss]');await p.check('[name=xp] >> nth=0');await p.fill('#xd','2026-12-20');await p.fill('#xn','전원 안 들어옴');await sub('#fis');await w();
 await p.click('[data-iss-next] >> nth=0');await w();await p.click('[data-iss-prev] >> nth=0');await w();
 console.log('after cancel:',await p.evaluate(()=>window.__db().issues.map(x=>x.status).join(',')));
 await p.click('[data-iss-next] >> nth=0');await w();
 await p.click('[data-ctog] >> nth=0');await p.fill('.cform input','부품 주문함, 금요일 도착');await sub('.cform');await w();
 console.log('comments:',await p.evaluate(()=>window.__db().issue_comments.length));
 await p.click('[data-new-iss]');await p.check('[name=xk][value=소모품]');await w();await p.fill('#xn','젤 필터 R02 10장\nAA 건전지 20개');await sub('#fis');await w();
 console.log('supply:',await p.evaluate(()=>JSON.stringify(window.__db().issues.filter(x=>x.kind==='소모품').map(x=>[x.item_id,x.note]))));
 await p.screenshot({path:OUT+'/fix.png',fullPage:true});
 await p.click('nav [data-v=cal]');await w();await p.screenshot({path:OUT+'/cal.png',fullPage:true});
 await p.locator('[data-day]').nth(20).click();await w();await p.screenshot({path:OUT+'/day.png'});await p.click('[data-close]');
 await p.click('nav [data-v=items]');await p.click('[data-item] >> nth=0');await w();await p.screenshot({path:OUT+'/item.png'});await p.click('[data-close]');
  console.log('errors:',errs);await b.close();if(errs.length)process.exit(1);
})().catch(async e=>{try{await globalThis.__p.screenshot({path:OUT+'/fail.png'});console.log(await globalThis.__p.evaluate(()=>[dlg.open,dlgBody.innerHTML.slice(0,300),document.querySelector('main').innerText.slice(0,200)]))}catch(x){};console.log('FAIL',e.message.split('\n').slice(0,3).join(' | '));process.exit(1)});
