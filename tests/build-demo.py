# 보기용 예시 만들기: python3 tests/build-demo.py <예전 예시 html> <새 예시 html>
# 실제 index.html의 저장소 연결을 가짜 저장소(tests/fake.js)와 예시 자료로 바꾼다.
import sys,os
here=os.path.dirname(os.path.abspath(__file__))
old=open(sys.argv[1]).read()
i=old.index('\n(()=>{const c=window.supabase.createClient');j=old.index('</script>',i)
seed=old[i:j]
m=old[old.index('<meta name="claude:search"'):];m=m[:m.index('>')+1]
s=open(os.path.join(here,'..','index.html')).read()
tag='<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>'
s=s.replace(tag,'<script>\n'+open(os.path.join(here,'fake.js')).read()+seed+'</script>')
s=s.replace("let me='';try{me=localStorage.getItem('hbj-me')||''}catch(e){}","let me='민태 (보기용)';try{me=localStorage.getItem('hbj-me')||me}catch(e){}")
s=s.replace('<p>어느 공연이 어떤 장비를 언제까지 쓰는지 함께 봅니다</p>','<p>보기용 예시예요. 여기서 바꾼 건 저장되지 않아요.</p>')
s=s.replace('<title>행복자 장비창고</title>','<title>행복자 장비창고</title>\n'+m)
assert 'db.items.push' in s and 'issue_comments' in s
open(sys.argv[2],'w').write(s)
