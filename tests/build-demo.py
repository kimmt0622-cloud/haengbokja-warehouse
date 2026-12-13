# 보기용 예시 만들기: python3 tests/build-demo.py <예전 예시 html> <새 예시 html>
# 실제 index.html의 저장소 연결을 가짜 저장소(tests/fake.js)와 예시 자료로 바꾼다.
import sys,os
here=os.path.dirname(os.path.abspath(__file__))
old=open(sys.argv[1]).read()
i=old.index('\n(()=>{const c=window.supabase.createClient');j=old.index('</script>',i)
seed=old[i:j]
m='<meta name="claude:search" content="공연 단체 창고 장비를 공연별로 담고 공유하는 휴대폰용 관리 앱의 보기용 예시입니다. 달력에서 날짜별 사용 공연을 보고, 공연마다 팀장·무대감독, 진행 단계, 요청 사항을 적고, 장비를 무대·조명·음향·공구로 나눠 담아 내보내고 반납합니다. 장비 사진과 고장·빠진 품목 수리 요청, 댓글도 올립니다. 장비 대여 장부, 재고 관리 앱과 비슷합니다.">'
s=open(os.path.join(here,'..','index.html')).read()
tag='<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>'
s=s.replace(tag,'<script>\n'+open(os.path.join(here,'fake.js')).read()+seed+'</script>')
s=s.replace("let me='';try{me=localStorage.getItem('hbj-me')||''}catch(e){}","let me='민태 (보기용)';try{me=localStorage.getItem('hbj-me')||me}catch(e){}")
s=s.replace('<p>어느 공연이 어떤 장비를 언제까지 쓰는지 함께 봅니다</p>','<p>보기용 예시예요. 여기서 바꾼 건 저장되지 않아요.</p>')
import re
s=re.sub(r'(<title>[^<]*</title>)',lambda x:x.group(1)+'\n'+m,s,count=1)
assert 'claude:search' in s and 'db.items.push' in s and 'issue_comments' in s
open(sys.argv[2],'w').write(s)
