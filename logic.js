
const QUESTIONS=[
["otp","Someone asked for my OTP, PIN or password / কেউ OTP, PIN বা পাসওয়ার্ড চেয়েছে",3],
["urgent","I was rushed: pay/act now or lose money/account / তাড়াহুড়া করানো হয়েছে",2],
["link","I was sent a link to log in, claim a prize or verify / লিংকে ক্লিক করতে বলা হয়েছে",2],
["prize","I 'won' something I never entered / না খেলেই পুরস্কার জিতেছি বলা হয়েছে",2],
["sender","Sender number/page looks slightly different from the real one / প্রেরকের নাম্বার/পেজ সন্দেহজনক",2],
["pay","I was asked to send money to a personal number to 'unlock' something / ব্যক্তিগত নাম্বারে টাকা পাঠাতে বলা হয়েছে",3],
["secret","I was told not to tell family/bank / কাউকে না বলতে বলা হয়েছে",2]];
function scoreRisk(ids){const m=Object.fromEntries(QUESTIONS.map(q=>[q[0],q[2]]));return ids.reduce((s,id)=>s+(m[id]||0),0)}
function verdict(score){return score>=5?"high":score>=2?"medium":"low"}
if(typeof document!=="undefined"){
 const box=document.getElementById("qs");
 QUESTIONS.forEach(([id,text])=>{const l=document.createElement("label");l.innerHTML=`<input type="checkbox" value="${id}"> ${text}`;box.appendChild(l)});
 document.getElementById("check").onclick=()=>{
  const ids=[...box.querySelectorAll("input:checked")].map(i=>i.value),s=scoreRisk(ids),v=verdict(s);
  const r=document.getElementById("result"),a=document.getElementById("advice");
  if(v==="high"){r.className="warn";r.textContent="🔴 High risk — stop now.";a.innerHTML="<p>Do not pay, tap or share codes. Call the organisation on its official number (from its app/card, not this message) and tell a family member.</p>"}
  else if(v==="medium"){r.className="warn";r.textContent="🟠 Warning signs present.";a.innerHTML="<p>Pause. Verify through the official app or number you find yourself before doing anything.</p>"}
  else{r.className="ok";r.textContent="🟢 No classic warning signs ticked.";a.innerHTML="<p>Still stay careful: never share OTP/PIN, and verify unexpected requests officially.</p>"}
 };
}
if(typeof module!=="undefined")module.exports={scoreRisk,verdict,QUESTIONS};
