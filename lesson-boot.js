/* Starts a lesson: waits for the math fonts (labels in the figures are measured with them), runs the lesson script,
   then puts on the look and the LaTeX. window.PLAIN (used by word/extract.js) keeps the plain text version. */
(()=>{
  const run=id=>{const s=document.createElement('script');s.textContent=document.getElementById(id).textContent;document.body.append(s)};
  const fonts=document.fonts?Promise.all(['A','1'].map(c=>document.fonts.load('20px LxMath',c))):Promise.resolve();
  Promise.race([fonts,new Promise(r=>setTimeout(r,2500))]).catch(()=>{}).then(()=>{
    run('lesson-code');run('extras-code');
    if(!window.PLAIN){lessonSkin();if(window.katex)lessonTex()}
    const h=document.getElementById('boot-hide');if(h)h.remove();
  });
})();
