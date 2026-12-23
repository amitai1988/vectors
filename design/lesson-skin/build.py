s=open('/home/claude/vectors/lesson-3.html').read()
import re
stub='''<script>/* mock-up only: nothing is sent or saved */
try{localStorage.removeItem('vec-l3-progress-guest')}catch(e){}
window.CourseAPI={preview:false,student:null,log(){},getAvatar(){return null},start(n,cb){cb(null)}};</script>'''
s,n=re.subn(r'<script src="course-api\.js[^"]*"></script>',lambda m:stub,s);assert n==1
s=s.replace('family=Rubik','family=Fredoka:wght@400;500;600&family=Rubik',1)
s=s.replace('<title>שיעור 3 · צירוף לינארי · שביל הווקטורים</title>','<title>מסכי למידה · הדמיית עיצוב</title>\n<meta name="claude:search" content="Hebrew design mock-up of the learning screens of a vectors lesson on linear combinations, in the illustrated style of a mountain trail map: opening picture, a hiker who walks along the lesson trail, a slider applet that builds ka + tb, a check question, and practice shown one question at a time.">')

K='https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/'
s=s.replace("'font-family':'Rubik, Arial, sans-serif'","'font-family':'LxMath, serif'").replace("'font-size':size,'font-weight':w","'font-size':size*1.16,'font-weight':400").replace("'font-size':19,'font-weight':700","'font-size':22,'font-weight':400")
assert s.count("if(skip(t))return;")==1;s=s.replace("if(skip(t))return;","if(!t.parentNode||skip(t))return;")  # an old small bug: text already replaced
# the lesson script starts after the math fonts are ready, so labels are measured correctly
i=s.index('window.CourseAPI=');j=s.index('<script>',i);k=s.index('</script>',j);code=s[j+8:k]
open('lesson.js','w').write(code)
i2=s.index('<style id="ui-extras">',k)
s=s[:j]+s[k+9:]
b=s.rindex('<script>',0,s.rindex('</body>'));e=s.index('</script>',b);open('extras.js','w').write(s[b+8:e]);s=s[:b]+s[e+9:]
s=s.replace('</body>',f'''<link rel="stylesheet" href="{K}katex.min.css">
<link rel="stylesheet" href="skin.css">
<script src="{K}katex.min.js"></script>
<script>
Promise.race([Promise.all([document.fonts.load('20px LxMath','A'),document.fonts.load('20px LxMath','1')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{{}}).then(async()=>{{
  for(const f of['lesson.js','extras.js','skin.js','tex.js'])await new Promise((ok,no)=>{{const s=document.createElement('script');s.src=f;s.onload=ok;s.onerror=no;document.body.append(s)}})}});
</script>
</body>''')
s=s.replace('href="index.html"','href="#"')
open('index.html','w').write(s)
