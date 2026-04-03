import { useState, useRef, useEffect } from "react";

/* ══════ LOGO COMPONENTS ══════ */
function VLearnLogo({size=120,rounded=false,bg=true}){
  const u="l"+size+(rounded?"r":"")+(bg?"b":"");
  return(<svg width={size} height={size} viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={"bg"+u} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#0d1f3c"/><stop offset="100%" stopColor="#1a3a70"/></linearGradient>
      <linearGradient id={"g"+u} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#ffd050"/><stop offset="50%" stopColor="#f5a800"/><stop offset="100%" stopColor="#e07800"/></linearGradient>
      <linearGradient id={"t"+u} x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#5ef5ee"/><stop offset="100%" stopColor="#22d3c8"/></linearGradient>
      <linearGradient id={"w"+u} x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#fff"/><stop offset="100%" stopColor="#dde6f5"/></linearGradient>
      <filter id={"s"+u}><feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="rgba(0,0,0,0.4)"/></filter>
      <clipPath id={"c"+u}><rect width="512" height="512" rx={rounded?112:0}/></clipPath>
      <radialGradient id={"r"+u} cx="75%" cy="20%" r="50%"><stop offset="0%" stopColor="rgba(245,168,0,0.13)"/><stop offset="100%" stopColor="transparent"/></radialGradient>
    </defs>
    <g clipPath={bg?"url(#c"+u+")":undefined}>
      {bg&&<><rect width="512" height="512" rx={rounded?112:0} fill={"url(#bg"+u+")"}/><rect width="512" height="512" rx={rounded?112:0} fill={"url(#r"+u+")"}/>{[0,1,2,3,4,5].map(row=>[0,1,2,3,4,5].map(col=>(<circle key={row+"-"+col} cx={338+col*26} cy={28+row*26} r="2" fill="rgba(245,168,0,0.17)"/>)))}</>}
      <path d="M120 310 Q170 285 256 295 L256 415 Q170 408 120 430Z" fill="none" stroke={"url(#t"+u+")"} strokeWidth="12" strokeLinejoin="round"/>
      <path d="M392 310 Q342 285 256 295 L256 415 Q342 408 392 430Z" fill="none" stroke={"url(#t"+u+")"} strokeWidth="12" strokeLinejoin="round"/>
      <line x1="256" y1="295" x2="256" y2="415" stroke={"url(#t"+u+")"} strokeWidth="10"/>
      <path d="M108 430 Q180 445 256 440 Q332 445 404 430" fill="none" stroke={"url(#t"+u+")"} strokeWidth="10" strokeLinecap="round"/>
      <line x1="130" y1="95" x2="256" y2="285" stroke={"url(#g"+u+")"} strokeWidth="52" strokeLinecap="round" filter={"url(#s"+u+")"}/>
      <line x1="382" y1="95" x2="256" y2="285" stroke={"url(#g"+u+")"} strokeWidth="52" strokeLinecap="round" filter={"url(#s"+u+")"}/>
      <line x1="163" y1="95" x2="256" y2="262" stroke="rgba(255,255,255,0.25)" strokeWidth="14" strokeLinecap="round"/>
      <g transform="translate(390,80)"><circle r="18" fill={"url(#g"+u+")"} opacity="0.9"/><line x1="-28" y1="0" x2="28" y2="0" stroke="#ffd050" strokeWidth="5" strokeLinecap="round"/><line x1="0" y1="-28" x2="0" y2="28" stroke="#ffd050" strokeWidth="5" strokeLinecap="round"/><line x1="-20" y1="-20" x2="20" y2="20" stroke="#ffd050" strokeWidth="3" strokeLinecap="round" opacity="0.6"/><line x1="20" y1="-20" x2="-20" y2="20" stroke="#ffd050" strokeWidth="3" strokeLinecap="round" opacity="0.6"/></g>
      <circle cx="122" cy="78" r="10" fill={"url(#t"+u+")"} opacity="0.8"/>
      <text x="256" y="490" textAnchor="middle" fontFamily="Nunito,sans-serif" fontWeight="900" fontSize="62" fill={"url(#w"+u+")"} letterSpacing="8">LEARN</text>
      <rect x="148" y="495" width="216" height="5" rx="3" fill={"url(#g"+u+")"} opacity="0.7"/>
    </g>
  </svg>);
}
function VLearnLogoHorizontal({height=60}){
  const w=height*4.2;
  return(<svg width={w} height={height} viewBox="0 0 420 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hlg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#ffd050"/><stop offset="100%" stopColor="#f5a800"/></linearGradient>
      <linearGradient id="htg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#5ef5ee"/><stop offset="100%" stopColor="#22d3c8"/></linearGradient>
    </defs>
    <circle cx="50" cy="50" r="46" fill="#0d1f3c" stroke="rgba(245,168,0,0.3)" strokeWidth="2"/>
    <line x1="22" y1="20" x2="50" y2="65" stroke="url(#hlg)" strokeWidth="10" strokeLinecap="round"/>
    <line x1="78" y1="20" x2="50" y2="65" stroke="url(#hlg)" strokeWidth="10" strokeLinecap="round"/>
    <path d="M22 78 Q36 72 50 74 L50 88 Q36 86 22 90Z" fill="none" stroke="url(#htg)" strokeWidth="3"/>
    <path d="M78 78 Q64 72 50 74 L50 88 Q64 86 78 90Z" fill="none" stroke="url(#htg)" strokeWidth="3"/>
    <line x1="50" y1="74" x2="50" y2="88" stroke="url(#htg)" strokeWidth="3"/>
    <circle cx="82" cy="16" r="5" fill="url(#hlg)" opacity="0.9"/>
    <line x1="74" y1="16" x2="90" y2="16" stroke="#ffd050" strokeWidth="2" strokeLinecap="round"/>
    <line x1="82" y1="8" x2="82" y2="24" stroke="#ffd050" strokeWidth="2" strokeLinecap="round"/>
    <text x="110" y="58" fontFamily="Nunito,sans-serif" fontWeight="900" fontSize="52" fill="url(#hlg)">V</text>
    <text x="147" y="56" fontFamily="Nunito,sans-serif" fontWeight="900" fontSize="38" fill="#ffffff" letterSpacing="2">LEARN</text>
    <text x="147" y="74" fontFamily="DM Sans,sans-serif" fontWeight="500" fontSize="13" fill="#7b9ccc" letterSpacing="3">TUITION CENTRE</text>
    <rect x="147" y="78" width="180" height="2.5" rx="1.5" fill="url(#hlg)" opacity="0.6"/>
  </svg>);
}

/* ══════ CONSTANTS ══════ */
const GRADES=["LKG","UKG","Class 1","Class 2","Class 3","Class 4","Class 5","Class 6","Class 7","Class 8","Class 9","Class 10"];
const ALL_SUBJECTS=["All Subjects","Mathematics","English","Science","Social Studies","Maths+Science"];
const NOTICE_TAGS=["Exam Alert","Holiday","Leave","Fee Reminder","New Batch","Result","General","Event"];
const tagColor={"Exam Alert":"#f4546a","Holiday":"#f5a800","Leave":"#a78bfa","Fee Reminder":"#4f8ef7","New Batch":"#22d3c8","Result":"#22c55e","General":"#7b9ccc","Event":"#ffd050"};
const ATT=["p","p","a","p","p","e","e","p","p","p","a","p","e","e","p","a","p","p","p","e","e","p","p","p","p","a","e","e"];
const SCHEDULE=[{time:"8:00 AM",name:"Mathematics",meta:"Class 4 & 5",room:"Room A",color:"#f5a800"},{time:"9:30 AM",name:"English",meta:"Class 3",room:"Room B",color:"#22d3c8"},{time:"11:00 AM",name:"Science",meta:"Class 8 & 9",room:"Room A",color:"#4f8ef7"},{time:"2:00 PM",name:"All Subjects",meta:"LKG–Class 2",room:"Room C",color:"#f4546a"},{time:"3:30 PM",name:"Maths+Science",meta:"Class 10",room:"Room A",color:"#a78bfa"}];

/* ══════ INITIAL DATA ══════ */
const INIT_FEES={"LKG":{"All Subjects":1200},"UKG":{"All Subjects":1200},"Class 1":{"All Subjects":1300,"Mathematics":800,"English":700},"Class 2":{"All Subjects":1300,"Mathematics":800,"English":700},"Class 3":{"All Subjects":1400,"Mathematics":900,"English":750,"Science":850},"Class 4":{"All Subjects":1400,"Mathematics":900,"English":750,"Science":850},"Class 5":{"All Subjects":1500,"Mathematics":1000,"English":800,"Science":900},"Class 6":{"All Subjects":1600,"Mathematics":1000,"English":800,"Science":950},"Class 7":{"All Subjects":1700,"Mathematics":1100,"English":850,"Science":1000},"Class 8":{"All Subjects":1800,"Mathematics":1200,"English":900,"Science":1100,"Social Studies":800},"Class 9":{"All Subjects":2000,"Mathematics":1300,"Science":1200,"English":950,"Social Studies":850,"Maths+Science":2000},"Class 10":{"All Subjects":2200,"Mathematics":1400,"Science":1300,"English":1000,"Social Studies":900,"Maths+Science":2200}};
const INIT_USERS=[{id:"a1",role:"admin",name:"Tharika P.",email:"admin@vlearn.in",pass:"admin123",approved:true},{id:"t1",role:"teacher",name:"Ravi Kumar",email:"teacher@vlearn.in",pass:"teach123",approved:true},{id:"p1",role:"parent",name:"Ramesh Sharma",email:"parent1@vlearn.in",pass:"parent123",approved:true,childId:"s1"},{id:"p2",role:"parent",name:"Sunita Nair",email:"parent2@vlearn.in",pass:"parent456",approved:true,childId:"s2"}];
const INIT_STUDENTS=[
  {id:"s1",name:"Aarav Sharma",grade:"Class 5",subject:"Mathematics",feeStatus:"Paid",att:92,parentId:"p1",dob:"2014-03-12",joined:"Jan 2024",phone:"9845001234",feeHistory:[{month:"Apr",status:"Paid",amt:1000},{month:"Mar",status:"Paid",amt:1000},{month:"Feb",status:"Paid",amt:1000}],tests:[{id:"t1",name:"Unit Test 1",marks:88,total:100,date:"10 Mar 2026",subject:"Mathematics",remark:"Excellent work!"},{id:"t2",name:"Unit Test 2",marks:74,total:100,date:"25 Mar 2026",subject:"Mathematics",remark:"Good effort, work on fractions"}],attendance:[]},
  {id:"s2",name:"Priya Nair",grade:"Class 8",subject:"Science",feeStatus:"Paid",att:87,parentId:"p2",dob:"2011-07-22",joined:"Feb 2024",phone:"9845002345",feeHistory:[{month:"Apr",status:"Paid",amt:1100},{month:"Mar",status:"Paid",amt:1100},{month:"Feb",status:"Pending",amt:1100}],tests:[{id:"t3",name:"Unit Test 1",marks:91,total:100,date:"10 Mar 2026",subject:"Science",remark:"Outstanding!"},{id:"t4",name:"Unit Test 2",marks:82,total:100,date:"25 Mar 2026",subject:"Science",remark:"Keep it up"}],attendance:[]},
  {id:"s3",name:"Riya Mehta",grade:"Class 3",subject:"English",feeStatus:"Pending",att:78,parentId:"p3",dob:"2016-11-05",joined:"Mar 2024",phone:"9845003456",feeHistory:[{month:"Apr",status:"Pending",amt:750},{month:"Mar",status:"Paid",amt:750},{month:"Feb",status:"Paid",amt:750}],tests:[{id:"t5",name:"Unit Test 1",marks:65,total:100,date:"10 Mar 2026",subject:"English",remark:"Needs more reading practice"},{id:"t6",name:"Unit Test 2",marks:70,total:100,date:"25 Mar 2026",subject:"English",remark:"Improving steadily"}],attendance:[]},
  {id:"s4",name:"Karan Singh",grade:"LKG",subject:"All Subjects",feeStatus:"Paid",att:95,parentId:"p4",dob:"2019-01-18",joined:"Jan 2024",phone:"9845004567",feeHistory:[{month:"Apr",status:"Paid",amt:1200},{month:"Mar",status:"Paid",amt:1200},{month:"Feb",status:"Paid",amt:1200}],tests:[{id:"t7",name:"Activity 1",marks:95,total:100,date:"10 Mar 2026",subject:"All Subjects",remark:"Very active and enthusiastic!"},{id:"t8",name:"Activity 2",marks:90,total:100,date:"25 Mar 2026",subject:"All Subjects",remark:"Great participation"}],attendance:[]},
  {id:"s5",name:"Sneha Rao",grade:"Class 10",subject:"Maths+Science",feeStatus:"Overdue",att:65,parentId:"p5",dob:"2009-09-30",joined:"Jun 2023",phone:"9845005678",feeHistory:[{month:"Apr",status:"Overdue",amt:2200},{month:"Mar",status:"Overdue",amt:2200},{month:"Feb",status:"Paid",amt:2200}],tests:[{id:"t9",name:"Unit Test 1",marks:55,total:100,date:"10 Mar 2026",subject:"Mathematics",remark:"Needs improvement in algebra"},{id:"t10",name:"Unit Test 2",marks:60,total:100,date:"25 Mar 2026",subject:"Science",remark:"Focus on chapters 4 & 5"}],attendance:[]},
  {id:"s6",name:"Dev Patel",grade:"Class 7",subject:"Science",feeStatus:"Paid",att:89,parentId:"p6",dob:"2012-05-14",joined:"Aug 2023",phone:"9845006789",feeHistory:[{month:"Apr",status:"Paid",amt:1000},{month:"Mar",status:"Paid",amt:1000},{month:"Feb",status:"Paid",amt:1000}],tests:[{id:"t11",name:"Unit Test 1",marks:78,total:100,date:"10 Mar 2026",subject:"Science",remark:"Good understanding"},{id:"t12",name:"Unit Test 2",marks:83,total:100,date:"25 Mar 2026",subject:"Science",remark:"Excellent progress!"}],attendance:[]},
];
const INIT_NOTICES=[{id:"n1",tag:"Exam Alert",text:"Unit test for Class 8–10 this Friday",date:"2 days ago"},{id:"n2",tag:"Holiday",text:"Centre closed Monday — Deepavali",date:"4 days ago"},{id:"n3",tag:"Leave",text:"Tharika Ma'am on leave 5th April",date:"5 days ago"},{id:"n4",tag:"Fee Reminder",text:"Monthly fees due by 1st. Late charges apply.",date:"1 week ago"},{id:"n5",tag:"New Batch",text:"Class 9 new batch starts 10th April",date:"2 weeks ago"}];
const INIT_HOME={heroTitle:"Building Strong Foundations",heroSubtitle:"for Bright Futures 🌟",heroDesc:"Quality tuition for LKG to 10th Std — All subjects, individual attention, regular tests & personalized guidance.",features:[{icon:"📚",title:"All Subjects",desc:"LKG to 10th Std covered"},{icon:"👤",title:"Individual Attention",desc:"Small batches, focused learning"},{icon:"📋",title:"Regular Tests",desc:"Weekly tests & evaluation"},{icon:"💡",title:"Personal Guidance",desc:"Custom plans per student"},{icon:"📈",title:"Improved Performance",desc:"Track progress every month"},{icon:"😊",title:"Friendly Environment",desc:"Safe & positive learning space"}],mapAddress:"#578, 11th Cross, 7th Main, Vinayaka Layout, Nagharbhavi, Blr-72",images:[{id:"i1",url:"https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",caption:"Our Classroom"},{id:"i2",url:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",caption:"Study Sessions"},{id:"i3",url:"https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",caption:"Learning Together"}],phone:"9113587199",timings:"Mon–Sat: 8:00 AM – 5:00 PM"};

/* ══════ HELPERS ══════ */
const AVC=["av1","av2","av3","av4","av5"];
const getAv=i=>AVC[i%5];
const ini=n=>n.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2);
const feeClr=f=>f==="Paid"?"bg3":f==="Pending"?"bo":"br3";
const attGrd=a=>a>=85?"linear-gradient(90deg,#22d3c8,#5ef5ee)":a>=75?"linear-gradient(90deg,#f5a800,#ffd050)":"linear-gradient(90deg,#f4546a,#f89ba5)";
const attClr=a=>a>=85?"#22d3c8":a>=75?"#f5a800":"#f4546a";
const today=()=>new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});
const now=()=>new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"});

/* ══════ CSS ══════ */
const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=DM+Sans:wght@300;400;500;600&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
:root{--bg:#07112a;--bg2:#0c1d3e;--bg3:#112450;--card:#0f2040;--card2:#142850;--gold:#f5a800;--gold2:#ffd050;--gf:rgba(245,168,0,.12);--teal:#22d3c8;--rose:#f4546a;--blue:#4f8ef7;--purple:#a78bfa;--green:#22c55e;--w:#fff;--t1:#dde6f5;--t2:#7b9ccc;--t3:#4a6899;--bdr:rgba(255,255,255,.07);--sb-w:250px;}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--t1);min-height:100vh;}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes pop{0%{transform:scale(.9);opacity:0}100%{transform:scale(1);opacity:1}}
@keyframes pulse2{0%,100%{box-shadow:0 0 0 0 rgba(245,168,0,.5)}50%{box-shadow:0 0 0 10px rgba(245,168,0,0)}}
@keyframes bellring{0%,100%{transform:rotate(0)}20%,60%{transform:rotate(-15deg)}40%,80%{transform:rotate(15deg)}}
@keyframes slideIn{from{transform:translateX(120%);opacity:0}to{transform:translateX(0);opacity:1}}
.fu{animation:fadeUp .32s ease both;}.fu2{animation:fadeUp .32s .08s ease both;}.fu3{animation:fadeUp .32s .16s ease both;}.fu4{animation:fadeUp .32s .24s ease both;}
.bell{animation:bellring .6s ease;}

/* ─── LAYOUT ─── */
.shell{display:flex;min-height:100vh;}
.main{margin-left:var(--sb-w);flex:1;display:flex;flex-direction:column;}
.content{padding:20px 26px;flex:1;}

/* ─── SIDEBAR (desktop) ─── */
.sidebar{width:var(--sb-w);background:linear-gradient(180deg,#050e22,#0a1b38);border-right:1px solid var(--bdr);display:flex;flex-direction:column;position:fixed;height:100vh;z-index:100;box-shadow:4px 0 28px rgba(0,0,0,.45);transition:transform .25s ease;}
.sb-logo{padding:14px 16px 12px;border-bottom:1px solid var(--bdr);background:linear-gradient(135deg,rgba(245,168,0,.08),transparent);}
.sb-sub{font-size:.62rem;color:var(--t2);margin-top:5px;}
.grow{margin-top:6px;display:flex;align-items:center;gap:5px;}
.gpill{background:rgba(245,168,0,.13);border:1px solid rgba(245,168,0,.28);color:var(--gold);font-size:.59rem;font-weight:700;padding:2px 8px;border-radius:20px;}
.rband{margin:8px 14px;padding:9px 12px;border-radius:10px;display:flex;align-items:center;gap:9px;}
.rband.admin{background:rgba(245,168,0,.08);border:1px solid rgba(245,168,0,.18);}
.rband.teacher{background:rgba(79,142,247,.08);border:1px solid rgba(79,142,247,.18);}
.rband.parent{background:rgba(34,211,200,.08);border:1px solid rgba(34,211,200,.18);}
.rbn{font-size:.8rem;font-weight:600;color:var(--w);}
.rbr{font-size:.62rem;color:var(--t2);}
.sb-nav{padding:6px 10px;flex:1;overflow-y:auto;}
.nsec{margin-bottom:14px;}
.nlbl{font-size:.57rem;text-transform:uppercase;letter-spacing:.13em;color:var(--t3);padding:0 10px;margin-bottom:4px;font-weight:600;}
.ni{display:flex;align-items:center;gap:9px;padding:9px 11px;border-radius:10px;font-size:.82rem;font-weight:500;color:var(--t2);cursor:pointer;transition:all .18s;margin-bottom:1px;}
.ni:hover{background:rgba(255,255,255,.05);color:var(--w);}
.ni.active{background:linear-gradient(135deg,rgba(245,168,0,.18),rgba(245,168,0,.05));color:var(--gold);border:1px solid rgba(245,168,0,.2);}
.ni .ic{font-size:.9rem;width:20px;text-align:center;}
.nbadge{margin-left:auto;background:var(--gold);color:#050e22;font-size:.57rem;font-weight:800;padding:1px 6px;border-radius:20px;}
.sb-foot{padding:10px;border-top:1px solid var(--bdr);}
.cbox{background:linear-gradient(135deg,var(--bg3),var(--card2));border:1px solid rgba(245,168,0,.18);border-radius:11px;padding:10px 12px;}
.cbox .clbl{font-size:.58rem;color:var(--t2);text-transform:uppercase;margin-bottom:2px;}
.cbox .cph{font-size:.87rem;font-weight:800;color:var(--gold);}
.cbox .cadr{font-size:.59rem;color:var(--t2);margin-top:3px;line-height:1.5;}
.lobtn{width:100%;margin-top:8px;padding:7px;background:rgba(244,84,106,.08);border:1px solid rgba(244,84,106,.18);border-radius:9px;color:var(--rose);font-family:'DM Sans',sans-serif;font-size:.77rem;font-weight:600;cursor:pointer;transition:all .18s;}
.lobtn:hover{background:rgba(244,84,106,.16);}

/* ─── BOTTOM TAB (mobile) ─── */
.bottom-tabs{display:none;position:fixed;bottom:0;left:0;right:0;z-index:200;background:linear-gradient(180deg,#050e22,#030c1e);border-top:1px solid var(--bdr);padding:6px 0 env(safe-area-inset-bottom,6px);box-shadow:0 -4px 20px rgba(0,0,0,.5);}
.btab-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 4px;cursor:pointer;transition:all .18s;position:relative;background:none;border:none;color:var(--t3);font-family:'DM Sans',sans-serif;}
.btab-item.active{color:var(--gold);}
.btab-icon{font-size:1.2rem;line-height:1;}
.btab-label{font-size:.58rem;font-weight:600;letter-spacing:.03em;}
.btab-badge{position:absolute;top:4px;right:calc(50% - 18px);background:var(--rose);color:#fff;font-size:.5rem;font-weight:800;padding:1px 4px;border-radius:10px;min-width:14px;text-align:center;}

/* ─── MOBILE MENU OVERLAY ─── */
.sb-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:150;backdrop-filter:blur(3px);}
.sb-overlay.open{display:block;}

/* ─── TOPBAR ─── */
.topbar{padding:12px 24px;border-bottom:1px solid var(--bdr);display:flex;align-items:center;justify-content:space-between;background:rgba(5,14,34,.96);backdrop-filter:blur(10px);position:sticky;top:0;z-index:50;}
.tb-t h2{font-family:'Nunito',sans-serif;font-size:1.2rem;font-weight:800;color:var(--w);}
.tb-t p{font-size:.67rem;color:var(--t2);margin-top:1px;}
.tb-a{display:flex;gap:9px;align-items:center;}
.menu-btn{display:none;background:rgba(255,255,255,.05);border:1px solid var(--bdr);border-radius:9px;padding:8px 10px;cursor:pointer;font-size:1.1rem;color:var(--t1);}

/* ─── BUTTONS ─── */
.btn{padding:8px 16px;border-radius:9px;border:none;font-family:'DM Sans',sans-serif;font-size:.8rem;font-weight:600;cursor:pointer;transition:all .18s;display:inline-flex;align-items:center;gap:6px;}
.bp{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#050e22;box-shadow:0 4px 14px rgba(245,168,0,.26);}
.bp:hover{transform:translateY(-1px);}
.bg2{background:rgba(255,255,255,.05);color:var(--t1);border:1px solid var(--bdr);}
.bg2:hover{border-color:var(--gold);color:var(--gold);}
.br2{background:rgba(244,84,106,.1);color:var(--rose);border:1px solid rgba(244,84,106,.22);}
.bt{background:rgba(34,211,200,.1);color:var(--teal);border:1px solid rgba(34,211,200,.22);}
.bgr{background:rgba(34,197,94,.1);color:var(--green);border:1px solid rgba(34,197,94,.22);}

/* ─── CARDS ─── */
.card{background:var(--card);border:1px solid var(--bdr);border-radius:14px;overflow:hidden;}
.ch{padding:13px 18px 11px;border-bottom:1px solid var(--bdr);display:flex;align-items:center;justify-content:space-between;}
.ct{font-family:'Nunito',sans-serif;font-size:.93rem;font-weight:800;color:var(--w);}
.cb{padding:14px 18px;}

/* ─── STAT CARDS ─── */
.sg{display:grid;gap:12px;margin-bottom:20px;}
.sg4{grid-template-columns:repeat(4,1fr);}
.sg3{grid-template-columns:repeat(3,1fr);}
.sc{background:var(--card);border:1px solid var(--bdr);border-radius:14px;padding:16px 18px;position:relative;overflow:hidden;}
.sc::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;border-radius:14px 14px 0 0;}
.c1::before{background:linear-gradient(90deg,var(--gold),var(--gold2));}
.c2::before{background:linear-gradient(90deg,var(--teal),#5ef5ee);}
.c3::before{background:linear-gradient(90deg,var(--blue),#82b0ff);}
.c4::before{background:linear-gradient(90deg,var(--rose),#f89ba5);}
.si{position:absolute;top:13px;right:13px;width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:1rem;}
.c1 .si{background:rgba(245,168,0,.14);}
.c2 .si{background:rgba(34,211,200,.14);}
.c3 .si{background:rgba(79,142,247,.14);}
.c4 .si{background:rgba(244,84,106,.14);}
.slbl{font-size:.63rem;text-transform:uppercase;letter-spacing:.09em;color:var(--t2);margin-bottom:6px;font-weight:600;}
.sval{font-family:'Nunito',sans-serif;font-size:1.8rem;font-weight:900;color:var(--w);line-height:1;}
.ssub{font-size:.66rem;color:var(--t2);margin-top:4px;}
.up{color:var(--teal);}.dn{color:var(--rose);}

/* ─── GRID ─── */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:16px;}
.gm{display:grid;grid-template-columns:1.7fr 1fr;gap:16px;margin-bottom:16px;}

/* ─── TABLE ─── */
.tbl-wrap{overflow-x:auto;-webkit-overflow-scrolling:touch;}
.tbl{width:100%;border-collapse:collapse;min-width:480px;}
.tbl th{text-align:left;font-size:.61rem;text-transform:uppercase;letter-spacing:.1em;color:var(--t2);font-weight:600;padding:9px 12px;border-bottom:1px solid var(--bdr);}
.tbl td{padding:9px 12px;font-size:.81rem;border-bottom:1px solid rgba(255,255,255,.04);}
.tbl tr:last-child td{border-bottom:none;}
.tbl tr:hover td{background:rgba(245,168,0,.025);}

/* ─── BADGES ─── */
.bd{display:inline-block;padding:2px 9px;border-radius:20px;font-size:.63rem;font-weight:700;}
.bg3{background:rgba(34,211,200,.13);color:var(--teal);}
.br3{background:rgba(244,84,106,.13);color:var(--rose);}
.bo{background:rgba(245,168,0,.13);color:var(--gold);}
.bb{background:rgba(79,142,247,.13);color:var(--blue);}
.bpu{background:rgba(167,139,250,.13);color:var(--purple);}
.bgr2{background:rgba(34,197,94,.13);color:var(--green);}

/* ─── AVATAR ─── */
.av{width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:.67rem;font-weight:700;flex-shrink:0;}
.av1{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#050e22;}
.av2{background:linear-gradient(135deg,var(--teal),#5ef5ee);color:#050e22;}
.av3{background:linear-gradient(135deg,var(--blue),#82b0ff);color:#050e22;}
.av4{background:linear-gradient(135deg,var(--rose),#f89ba5);color:#050e22;}
.av5{background:linear-gradient(135deg,var(--purple),#c4b5fd);color:#050e22;}
.nc{display:flex;align-items:center;gap:8px;}

/* ─── PROGRESS ─── */
.pb{background:rgba(255,255,255,.07);border-radius:4px;height:5px;overflow:hidden;margin-top:4px;}
.pf{height:100%;border-radius:4px;}

/* ─── FORM ─── */
.fg{margin-bottom:13px;}
.fl{font-size:.67rem;text-transform:uppercase;letter-spacing:.08em;color:var(--t2);font-weight:600;display:block;margin-bottom:5px;}
.fi{width:100%;padding:10px 13px;background:rgba(255,255,255,.05);border:1px solid var(--bdr);border-radius:9px;color:var(--w);font-family:'DM Sans',sans-serif;font-size:.85rem;outline:none;transition:border-color .18s,background .18s;}
.fi:focus{border-color:var(--gold);background:rgba(245,168,0,.04);}
select.fi{appearance:none;cursor:pointer;}
textarea.fi{resize:vertical;}
.fr2{display:grid;grid-template-columns:1fr 1fr;gap:11px;}

/* ─── MODAL ─── */
.ov{position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:200;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);padding:20px;}
.modal{background:var(--bg2);border:1px solid var(--bdr);border-radius:18px;padding:26px;width:540px;max-width:100%;box-shadow:0 24px 60px rgba(0,0,0,.6);max-height:92vh;overflow-y:auto;animation:pop .22s ease;}
.mh{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;}
.mh h3{font-family:'Nunito',sans-serif;font-size:1.1rem;font-weight:800;color:var(--w);}
.cls{background:none;border:none;color:var(--t2);font-size:1.1rem;cursor:pointer;padding:4px;}
.ma{display:flex;gap:10px;margin-top:18px;justify-content:flex-end;}

/* ─── CHIP & TABS ─── */
.chip{display:inline-flex;align-items:center;padding:2px 8px;background:rgba(255,255,255,.06);border-radius:20px;font-size:.71rem;color:var(--t2);}
.tabs{display:flex;gap:4px;background:rgba(255,255,255,.04);border-radius:10px;padding:4px;margin-bottom:16px;overflow-x:auto;}
.tab{flex:1;padding:7px 10px;border-radius:7px;border:none;font-family:'DM Sans',sans-serif;font-size:.77rem;font-weight:500;cursor:pointer;transition:all .18s;color:var(--t2);background:transparent;text-transform:capitalize;white-space:nowrap;}
.tab.active{background:var(--card);color:var(--gold);}

/* ─── TOAST ─── */
.toast-wrap{position:fixed;bottom:80px;right:16px;z-index:300;display:flex;flex-direction:column;gap:8px;align-items:flex-end;}
.toast{padding:11px 18px;border-radius:11px;font-weight:700;font-size:.82rem;animation:slideIn .3s ease;box-shadow:0 8px 24px rgba(0,0,0,.3);display:flex;align-items:center;gap:8px;max-width:300px;}
.toast.success{background:var(--teal);color:#050e22;}
.toast.msg{background:linear-gradient(135deg,#1a3a70,#0f2550);border:1px solid rgba(245,168,0,.3);color:var(--w);}
.toast.mark{background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;}

/* ─── BELL ─── */
.bell-btn{position:relative;background:rgba(255,255,255,.05);border:1px solid var(--bdr);border-radius:9px;padding:8px 10px;cursor:pointer;font-size:1.1rem;transition:all .18s;}
.bell-btn:hover{border-color:var(--gold);}
.bell-dot{position:absolute;top:4px;right:4px;width:8px;height:8px;border-radius:50%;background:var(--rose);border:2px solid var(--bg);}

/* ─── NOTIFICATIONS PANEL ─── */
.notif-panel{position:fixed;top:60px;right:16px;width:320px;background:var(--bg2);border:1px solid var(--bdr);border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.5);z-index:150;animation:pop .2s ease;max-height:480px;overflow:hidden;display:flex;flex-direction:column;}
.notif-header{padding:14px 18px;border-bottom:1px solid var(--bdr);display:flex;justify-content:space-between;align-items:center;}
.notif-list{overflow-y:auto;flex:1;}
.notif-item{padding:12px 16px;border-bottom:1px solid rgba(255,255,255,.05);cursor:pointer;transition:background .18s;}
.notif-item:hover{background:rgba(255,255,255,.03);}
.notif-item.unread{background:rgba(245,168,0,.04);}
.notif-icon{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;}

/* ─── ATTENDANCE ─── */
.att-row{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.05);}
.att-row:last-child{border-bottom:none;}
.att-present{background:rgba(34,211,200,.2);color:var(--teal);border:1px solid rgba(34,211,200,.35);}
.att-absent{background:rgba(244,84,106,.2);color:var(--rose);border:1px solid rgba(244,84,106,.35);}
.att-late{background:rgba(245,168,0,.2);color:var(--gold);border:1px solid rgba(245,168,0,.35);}
.att-btn{padding:5px 10px;border-radius:8px;border:1px solid var(--bdr);background:rgba(255,255,255,.04);font-family:'DM Sans',sans-serif;font-size:.7rem;font-weight:600;cursor:pointer;transition:all .18s;color:var(--t2);}
.att-alert{padding:14px 16px;border-radius:12px;margin-bottom:10px;display:flex;align-items:center;gap:12px;animation:fadeUp .3s ease;}
.att-alert.present{background:rgba(34,211,200,.1);border:1px solid rgba(34,211,200,.25);}
.att-alert.absent{background:rgba(244,84,106,.1);border:1px solid rgba(244,84,106,.25);}
.att-alert.late{background:rgba(245,168,0,.1);border:1px solid rgba(245,168,0,.25);}

/* ─── MARKS ─── */
.marks-card{background:var(--card);border:1px solid var(--bdr);border-radius:12px;padding:16px;margin-bottom:10px;}
.marks-score{font-family:'Nunito',sans-serif;font-size:1.8rem;font-weight:900;}
.marks-bar{background:rgba(255,255,255,.07);border-radius:6px;height:8px;overflow:hidden;margin-top:6px;}
.marks-fill{height:100%;border-radius:6px;transition:width .6s ease;}
.remark-box{background:rgba(245,168,0,.06);border:1px solid rgba(245,168,0,.15);border-radius:9px;padding:9px 12px;margin-top:8px;font-size:.78rem;color:var(--t1);font-style:italic;}
.timeline{position:relative;padding-left:24px;}
.timeline::before{content:'';position:absolute;left:7px;top:0;bottom:0;width:2px;background:var(--bdr);}
.tl-item{position:relative;margin-bottom:16px;}
.tl-dot{position:absolute;left:-21px;top:4px;width:10px;height:10px;border-radius:50%;border:2px solid;}
.tl-item.good .tl-dot{background:var(--teal);border-color:var(--teal);}
.tl-item.ok .tl-dot{background:var(--gold);border-color:var(--gold);}
.tl-item.low .tl-dot{background:var(--rose);border-color:var(--rose);}

/* ─── HOME PAGE ─── */
.hero-banner{background:linear-gradient(135deg,#0f2550,#1a3a70);border:1px solid rgba(245,168,0,.2);border-radius:16px;padding:28px;margin-bottom:20px;position:relative;overflow:hidden;text-align:center;}
.hero-banner::before{content:'';position:absolute;top:-60px;right:-60px;width:220px;height:220px;border-radius:50%;background:rgba(245,168,0,.05);}
.hero-banner h1{font-family:'Nunito',sans-serif;font-size:1.6rem;font-weight:900;color:var(--w);margin-bottom:4px;}
.hero-banner h1 span{color:var(--gold);}
.hero-banner .sub{font-family:'Nunito',sans-serif;font-size:1.1rem;font-weight:700;color:var(--gold2);margin-bottom:10px;}
.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:16px;}
.gimg{position:relative;aspect-ratio:4/3;border-radius:12px;overflow:hidden;border:1px solid var(--bdr);}
.gimg img{width:100%;height:100%;object-fit:cover;transition:transform .3s;}
.gimg:hover img{transform:scale(1.05);}
.gimg .gcap{position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,.7));padding:8px 10px;font-size:.76rem;font-weight:600;color:#fff;}
.notice-card{border-radius:12px;padding:14px 16px;margin-bottom:10px;border:1px solid rgba(255,255,255,.07);position:relative;overflow:hidden;}
.notice-card::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;}
.map-card{background:var(--card);border:1px solid var(--bdr);border-radius:14px;overflow:hidden;margin-bottom:16px;}
.map-frame{width:100%;height:260px;border:none;}
.sched-item{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.05);}
.sched-item:last-child{border-bottom:none;}

/* ─── AUTH ─── */
.auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 20% 50%,rgba(245,168,0,.07),transparent 55%),radial-gradient(ellipse at 80% 20%,rgba(79,142,247,.07),transparent 55%),var(--bg);padding:20px;}
.auth-box{width:100%;max-width:460px;}
.auth-logo{text-align:center;margin-bottom:28px;}
.gstrip{display:inline-flex;align-items:center;gap:7px;margin-top:9px;background:var(--gf);border:1px solid rgba(245,168,0,.22);border-radius:20px;padding:4px 14px;}
.gstrip span{font-size:.69rem;font-weight:700;color:var(--gold);}
.auth-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:18px;}
.auth-tab{padding:10px;border-radius:10px;border:1px solid var(--bdr);background:var(--card);cursor:pointer;text-align:center;transition:all .18s;font-family:'DM Sans',sans-serif;font-size:.84rem;font-weight:600;color:var(--t2);}
.auth-tab.active{border-color:var(--gold);background:var(--gf);color:var(--gold);}
.role-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:18px;}
.rtab{padding:9px 6px;border-radius:10px;border:1px solid var(--bdr);background:var(--card);cursor:pointer;text-align:center;transition:all .18s;}
.rtab:hover{border-color:rgba(245,168,0,.28);}
.rtab.active{border-color:var(--gold);background:var(--gf);}
.ric{font-size:1.2rem;margin-bottom:3px;}
.rl{font-size:.68rem;font-weight:600;color:var(--t2);}
.rtab.active .rl{color:var(--gold);}
.auth-card{background:var(--card);border:1px solid var(--bdr);border-radius:18px;padding:24px;box-shadow:0 8px 32px rgba(0,0,0,.4);}
.auth-card h3{font-family:'Nunito',sans-serif;font-size:1.05rem;font-weight:800;margin-bottom:16px;color:var(--w);}
.hint{background:rgba(79,142,247,.08);border:1px solid rgba(79,142,247,.18);border-radius:9px;padding:9px 13px;margin-bottom:14px;font-size:.72rem;color:var(--t2);}
.hint strong{color:var(--blue);}
.btn-auth{width:100%;padding:12px;background:linear-gradient(135deg,var(--gold),var(--gold2));color:#050e22;border:none;border-radius:10px;font-family:'Nunito',sans-serif;font-size:.94rem;font-weight:800;cursor:pointer;transition:all .18s;margin-top:4px;}
.btn-auth:hover{transform:translateY(-1px);}
.err-msg{color:var(--rose);font-size:.75rem;margin-top:8px;text-align:center;}
.pending-badge{background:rgba(245,168,0,.12);border:1px solid rgba(245,168,0,.3);border-radius:10px;padding:12px 14px;margin-bottom:14px;font-size:.78rem;color:var(--gold);text-align:center;}
.enq-link{text-align:center;margin-top:14px;}
.enq-link button{background:none;border:none;color:var(--teal);font-family:'DM Sans',sans-serif;font-size:.8rem;cursor:pointer;text-decoration:underline;}

/* ─── ENROL ─── */
.enrol-highlight{border:2px solid var(--gold);border-radius:18px;overflow:hidden;box-shadow:0 0 40px rgba(245,168,0,.2);}
.enrol-header{background:linear-gradient(135deg,#f5a800,#ff6b35,#f4546a);padding:20px 24px;text-align:center;}
.enrol-header h2{font-family:'Nunito',sans-serif;font-size:1.4rem;font-weight:900;color:#fff;}
.enrol-btn{width:100%;padding:16px;border:none;border-radius:14px;background:linear-gradient(135deg,#f5a800,#ff6b35,#f4546a);color:#fff;font-family:'Nunito',sans-serif;font-size:1.05rem;font-weight:900;cursor:pointer;transition:all .2s;box-shadow:0 6px 24px rgba(245,168,0,.45);animation:pulse2 2s infinite;}
.enrol-btn:hover{transform:translateY(-2px);}
.fee-preview{background:linear-gradient(135deg,rgba(245,168,0,.14),rgba(245,168,0,.05));border:1px solid rgba(245,168,0,.3);border-radius:13px;padding:16px;margin-bottom:16px;}
.fee-preview h4{font-family:'Nunito',sans-serif;font-size:.88rem;font-weight:800;color:var(--gold);margin-bottom:10px;}
.fee-row{display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid rgba(245,168,0,.1);}
.fee-row:last-child{border-bottom:none;}
.fee-total{background:rgba(245,168,0,.18);border-radius:10px;padding:11px 14px;display:flex;justify-content:space-between;align-items:center;margin-top:10px;}
.child-hero{background:linear-gradient(135deg,#1a3a70,#0f2550);border:1px solid rgba(245,168,0,.18);border-radius:16px;padding:22px;margin-bottom:16px;position:relative;overflow:hidden;}
.ch-av{width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:800;margin-bottom:10px;border:3px solid rgba(245,168,0,.35);}
.ch-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:13px;}
.chs{background:rgba(255,255,255,.05);border-radius:9px;padding:10px;text-align:center;}
.chs-v{font-family:'Nunito',sans-serif;font-size:1.1rem;font-weight:900;}
.chs-l{font-size:.58rem;color:var(--t2);text-transform:uppercase;letter-spacing:.06em;margin-top:2px;}
.att-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;}
.att-d{aspect-ratio:1;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:.64rem;font-weight:600;}
.att-p{background:rgba(34,211,200,.18);color:var(--teal);}
.att-a{background:rgba(244,84,106,.18);color:var(--rose);}
.att-l2{background:rgba(245,168,0,.18);color:var(--gold);}
.att-e{background:rgba(255,255,255,.04);color:transparent;}
.att-lbl{font-size:.57rem;text-align:center;color:var(--t2);margin-bottom:4px;font-weight:600;}
.cms-section{background:var(--card);border:1px solid var(--bdr);border-radius:14px;padding:20px;margin-bottom:16px;}
.img-upload-zone{border:2px dashed rgba(245,168,0,.3);border-radius:12px;padding:28px;text-align:center;cursor:pointer;transition:all .18s;margin-bottom:14px;}
.img-upload-zone:hover{border-color:var(--gold);background:var(--gf);}
.gimg .gdel{position:absolute;top:8px;right:8px;background:rgba(244,84,106,.8);border:none;border-radius:6px;color:#fff;width:26px;height:26px;cursor:pointer;font-size:.8rem;display:flex;align-items:center;justify-content:center;}
.approve-btn{padding:4px 10px;border-radius:7px;border:none;background:rgba(34,197,94,.15);color:var(--green);font-family:'DM Sans',sans-serif;font-size:.72rem;font-weight:700;cursor:pointer;}
.reject-btn{padding:4px 10px;border-radius:7px;border:none;background:rgba(244,84,106,.15);color:var(--rose);font-family:'DM Sans',sans-serif;font-size:.72rem;font-weight:700;cursor:pointer;margin-left:6px;}
.pending-row td{background:rgba(245,168,0,.04);}
::-webkit-scrollbar{width:5px;height:5px;}
::-webkit-scrollbar-track{background:transparent;}
::-webkit-scrollbar-thumb{background:var(--bdr);border-radius:4px;}

/* ══════════════════════════════
   RESPONSIVE — AMAZON STYLE
   Same content, adaptive layout
   ══════════════════════════════ */
@media (max-width: 900px) {
  .sg4{grid-template-columns:1fr 1fr;}
  .gm{grid-template-columns:1fr;}
}

@media (max-width: 768px) {
  /* Hide desktop sidebar, show bottom tabs */
  .sidebar{transform:translateX(-100%);}
  .sidebar.open{transform:translateX(0);z-index:160;}
  .main{margin-left:0;}
  .bottom-tabs{display:flex;}
  .menu-btn{display:flex;align-items:center;justify-content:center;}
  .content{padding:14px 12px 76px;}

  /* Topbar slim on mobile */
  .topbar{padding:10px 14px;}
  .tb-t h2{font-size:1rem;}
  .tb-t p{display:none;}

  /* Grids collapse to 1 column */
  .g2{grid-template-columns:1fr;}
  .g3{grid-template-columns:1fr 1fr;}
  .sg3{grid-template-columns:1fr 1fr;}
  .fr2{grid-template-columns:1fr;}

  /* Hero shrinks */
  .hero-banner{padding:20px 16px;}
  .hero-banner h1{font-size:1.2rem;}
  .hero-banner .sub{font-size:.9rem;}

  /* Gallery 2 cols on mobile */
  .gallery{grid-template-columns:1fr 1fr;}

  /* Map smaller */
  .map-frame{height:200px;}

  /* Modal full width */
  .modal{padding:18px;border-radius:14px;}
  .ma{flex-direction:column-reverse;}
  .ma .btn{width:100%;justify-content:center;}

  /* Notif panel full width */
  .notif-panel{left:8px;right:8px;width:auto;}

  /* Toast above bottom tabs */
  .toast-wrap{bottom:80px;right:8px;}

  /* Tabs scroll on mobile */
  .tabs{flex-wrap:nowrap;}
}

@media (max-width: 480px) {
  .sg4{grid-template-columns:1fr 1fr;}
  .g3{grid-template-columns:1fr;}
  .ch-stats{grid-template-columns:1fr 1fr 1fr;}
  .gallery{grid-template-columns:1fr;}
  .hero-banner h1{font-size:1.1rem;}
}
`;

/* ══════ TOAST SYSTEM ══════ */
function ToastContainer({toasts}){
  return(<div className="toast-wrap">{toasts.map(t=><div key={t.id} className={`toast ${t.type||"success"}`}><span>{t.icon||"✓"}</span><span>{t.msg}</span></div>)}</div>);
}

/* ══════ SIDEBAR ══════ */
function Sidebar({user,page,setPage,nav,onLogout,isOpen,onClose}){
  return(<>
    <div className={`sb-overlay${isOpen?" open":""}`} onClick={onClose}/>
    <div className={`sidebar${isOpen?" open":""}`}>
      <div className="sb-logo"><VLearnLogoHorizontal height={48}/><div className="sb-sub">Tharika.P (B.Sc, B.Ed)</div><div className="grow"><span className="gpill">LKG</span><span style={{color:"var(--t3)",fontSize:".6rem"}}>→</span><span className="gpill">10th</span></div></div>
      <div className={`rband ${user.role}`}>
        <span style={{fontSize:"1.05rem"}}>{user.role==="admin"?"🛡️":user.role==="teacher"?"🎓":"👨‍👩‍👧"}</span>
        <div><div className="rbn">{user.name}</div><div className="rbr">{user.role.charAt(0).toUpperCase()+user.role.slice(1)}</div></div>
      </div>
      <div className="sb-nav">{nav.map((sec,i)=><div key={i} className="nsec"><div className="nlbl">{sec.label}</div>{sec.items.map(n=><div key={n.id} className={`ni${page===n.id?" active":""}`} onClick={()=>{setPage(n.id);onClose();}}><span className="ic">{n.ic}</span>{n.label}{n.badge&&<span className="nbadge">{n.badge}</span>}</div>)}</div>)}</div>
      <div className="sb-foot"><div className="cbox"><div className="clbl">📞 Contact</div><div className="cph">9113587199</div><div className="cadr">📍 #578, 11th Cross, 7th Main, Vinayaka Layout, Nagharbhavi, Blr-72</div></div><button className="lobtn" onClick={onLogout}>🚪 Sign Out</button></div>
    </div>
  </>);
}

/* ══════ BOTTOM TABS ══════ */
function BottomTabs({tabs,page,setPage}){
  return(
    <div className="bottom-tabs">
      {tabs.map(t=>(
        <button key={t.id} className={`btab-item${page===t.id?" active":""}`} onClick={()=>setPage(t.id)}>
          {t.badge>0&&<span className="btab-badge">{t.badge}</span>}
          <span className="btab-icon">{t.ic}</span>
          <span className="btab-label">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ══════ NOTICE CARDS ══════ */
function NoticeCards({notices}){
  return notices.map((n,i)=>{
    const tc=tagColor[n.tag]||"#7b9ccc";
    return(<div key={n.id||i} className="notice-card" style={{background:`linear-gradient(135deg,${tc}12,rgba(15,32,64,.9))`,borderColor:tc+"22"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"4px"}}>
        <span style={{fontSize:".62rem",fontWeight:800,textTransform:"uppercase",letterSpacing:".09em",color:tc}}>{n.tag}</span>
        <span style={{fontSize:".62rem",color:"var(--t2)"}}>{n.date}</span>
      </div>
      <div style={{fontSize:".84rem",color:"var(--t1)"}}>{n.text}</div>
    </div>);
  });
}

/* ══════ SCHEDULE ITEM ══════ */
function SI({s}){return(<div className="sched-item"><div style={{fontSize:".67rem",color:"var(--t2)",width:"60px",flexShrink:0}}>{s.time}</div><div style={{width:"8px",height:"8px",borderRadius:"50%",background:s.color,flexShrink:0}}></div><div style={{flex:1}}><div style={{fontSize:".82rem",fontWeight:600,color:"var(--w)"}}>{s.name}</div><div style={{fontSize:".68rem",color:"var(--t2)",marginTop:"1px"}}>{s.meta||s.room}</div></div>{s.room&&<span className="bd bb" style={{fontSize:".62rem"}}>{s.room}</span>}</div>);}

/* ══════ FEE TABLE ══════ */
function FeeTable({feeStruct}){return(<div className="tbl-wrap"><table className="tbl"><thead><tr><th>Class</th>{ALL_SUBJECTS.map(s=><th key={s}>{s}</th>)}</tr></thead><tbody>{GRADES.map(g=>(<tr key={g}><td style={{fontWeight:700,color:"var(--gold)"}}>{g}</td>{ALL_SUBJECTS.map(s=>{const a=feeStruct[g]?.[s];return <td key={s}>{a?<span style={{fontWeight:600,color:"var(--teal)"}}>₹{a.toLocaleString()}</span>:<span style={{color:"var(--t3)",fontSize:".7rem"}}>—</span>}</td>;})}</tr>))}</tbody></table><div style={{fontSize:".68rem",color:"var(--t2)",marginTop:"8px",textAlign:"center"}}>* Monthly fees in ₹</div></div>);}

/* ══════ HOME PAGE ══════ */
function HomePage({homeData,notices,feeStruct}){
  return(<>
    <div className="hero-banner fu">
      <h1><span>{homeData.heroTitle}</span></h1>
      <div className="sub">{homeData.heroSubtitle}</div>
      <p style={{fontSize:".82rem",color:"var(--t2)",maxWidth:"540px",margin:"0 auto 16px"}}>{homeData.heroDesc}</p>
      <div style={{display:"flex",justifyContent:"center",gap:"8px",flexWrap:"wrap"}}>{homeData.features.slice(0,4).map((f,i)=><span key={i} style={{background:"rgba(245,168,0,.1)",border:"1px solid rgba(245,168,0,.25)",color:"var(--gold)",fontSize:".7rem",fontWeight:700,padding:"4px 12px",borderRadius:"20px"}}>{f.icon} {f.title}</span>)}</div>
    </div>
    {homeData.images.length>0&&(<div style={{marginBottom:"20px"}}><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--w)",marginBottom:"12px"}}>📸 Gallery</div><div className="gallery">{homeData.images.map((img,i)=><div key={img.id||i} className="gimg"><img src={img.url} alt={img.caption} onError={e=>{e.target.src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=60";}}/><div className="gcap">{img.caption}</div></div>)}</div></div>)}
    <div className="g3" style={{marginBottom:"20px"}}>{homeData.features.map((f,i)=><div key={i} className="card" style={{padding:"16px",textAlign:"center"}}><div style={{fontSize:"1.4rem",marginBottom:"7px"}}>{f.icon}</div><div style={{fontSize:".82rem",fontWeight:700,color:"var(--gold)",marginBottom:"3px"}}>{f.title}</div><div style={{fontSize:".72rem",color:"var(--t2)"}}>{f.desc}</div></div>)}</div>
    <div className="g2">
      <div><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--w)",marginBottom:"12px"}}>📢 Latest Notices</div><NoticeCards notices={notices.slice(0,5)}/></div>
      <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
        <div className="card"><div className="ch"><span className="ct">Today's Schedule</span></div><div className="cb" style={{padding:"6px 18px"}}>{SCHEDULE.slice(0,4).map((s,i)=><SI key={i} s={s}/>)}</div></div>
        <div className="card" style={{background:"linear-gradient(135deg,#0f2550,#162a55)",border:"1px solid rgba(245,168,0,.22)"}}>
          <div className="ch" style={{borderColor:"rgba(245,168,0,.15)"}}><span className="ct">📞 Contact Us</span></div>
          <div className="cb">
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.06)"}}><div><div style={{fontSize:".64rem",color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:"2px"}}>Phone</div><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--gold)"}}>{homeData.phone}</div></div><a href={`tel:+91${homeData.phone}`} style={{textDecoration:"none"}}><button style={{padding:"8px 13px",background:"linear-gradient(135deg,#22d3c8,#5ef5ee)",border:"none",borderRadius:"9px",color:"#050e22",fontFamily:"'Nunito',sans-serif",fontSize:".76rem",fontWeight:800,cursor:"pointer"}}>📞 Call Now</button></a></div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 0"}}><div><div style={{fontSize:".64rem",color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:"2px"}}>WhatsApp</div><div style={{fontSize:".82rem",color:"var(--t1)"}}>{homeData.phone}</div></div><a href={`https://wa.me/91${homeData.phone}?text=Hello! I am enquiring about V Learn Tuition Centre.`} target="_blank" rel="noreferrer" style={{textDecoration:"none"}}><button style={{padding:"8px 13px",background:"linear-gradient(135deg,#25d366,#128c7e)",border:"none",borderRadius:"9px",color:"#fff",fontFamily:"'Nunito',sans-serif",fontSize:".76rem",fontWeight:800,cursor:"pointer"}}>💬 WhatsApp</button></a></div>
          </div>
        </div>
      </div>
    </div>
    <div className="map-card">
      <div className="ch"><span className="ct">📍 Our Location</span></div>
      <iframe className="map-frame" title="V Learn Location" src={`https://maps.google.com/maps?q=${encodeURIComponent(homeData.mapAddress)}&z=16&output=embed`} allowFullScreen loading="lazy"/>
      <div style={{padding:"14px 18px",borderTop:"1px solid rgba(255,255,255,.06)"}}>
        <div style={{fontWeight:600,fontSize:".84rem",color:"var(--w)",marginBottom:"2px"}}>{homeData.mapAddress}</div>
        <div style={{fontSize:".7rem",color:"var(--t2)",marginBottom:"14px"}}>📞 {homeData.phone} • ⏰ {homeData.timings}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:"9px"}}>
          {[{href:`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(homeData.mapAddress)}`,ic:"🗺️",lbl:"Directions",clr:"linear-gradient(135deg,#f5a800,#ffd050)",tc:"#050e22"},
            {href:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(homeData.mapAddress)}`,ic:"📌",lbl:"Open Maps",clr:"rgba(79,142,247,.14)",tc:"#4f8ef7",brd:"rgba(79,142,247,.32)"},
            {href:`tel:+91${homeData.phone}`,ic:"📞",lbl:"Call Us",clr:"rgba(34,211,200,.12)",tc:"var(--teal)",brd:"rgba(34,211,200,.28)"},
            {href:`https://wa.me/91${homeData.phone}?text=Hello!`,ic:"💬",lbl:"WhatsApp",clr:"rgba(37,211,102,.12)",tc:"#25d366",brd:"rgba(37,211,102,.28)"}
          ].map((x,i)=><a key={i} href={x.href} target="_blank" rel="noreferrer" style={{textDecoration:"none"}}><button style={{width:"100%",padding:"11px 8px",background:x.clr,border:x.brd?`1px solid ${x.brd}`:"none",borderRadius:"10px",color:x.tc,fontFamily:"'Nunito',sans-serif",fontSize:".78rem",fontWeight:800,cursor:"pointer",textAlign:"center",boxShadow:i===0?"0 4px 14px rgba(245,168,0,.28)":"none"}}>{x.ic}<br/><span style={{fontSize:".7rem"}}>{x.lbl}</span></button></a>)}
        </div>
      </div>
    </div>
  </>);
}

/* ══════ ATTENDANCE MODAL ══════ */
function AttMarkModal({students,onClose,onSave}){
  const [att,setAtt]=useState(Object.fromEntries(students.map(s=>[s.id,"present"])));
  const [note,setNote]=useState("");
  const date=today();
  return(<div className="ov" onClick={onClose}>
    <div className="modal" onClick={e=>e.stopPropagation()}>
      <div style={{background:"linear-gradient(135deg,#1a3a70,#0f2550)",margin:"-26px -26px 20px",padding:"20px 26px",borderRadius:"18px 18px 0 0"}}>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.15rem",fontWeight:900,color:"#fff"}}>📋 Mark Attendance</div>
        <div style={{fontSize:".78rem",color:"rgba(255,255,255,.75)",marginTop:"3px"}}>📅 {date} • Parents will be notified instantly</div>
      </div>
      {students.map((s,i)=>(
        <div key={s.id} className="att-row">
          <div className={`av ${getAv(i)}`}>{ini(s.name)}</div>
          <div style={{flex:1}}><div style={{fontSize:".84rem",fontWeight:600}}>{s.name}</div><div style={{fontSize:".7rem",color:"var(--t2)"}}>{s.grade} • {s.subject}</div></div>
          <div style={{display:"flex",gap:"4px",flexWrap:"wrap"}}>
            {[["present","✅","att-present"],["absent","❌","att-absent"],["late","⏰","att-late"]].map(([val,em,cls])=>(
              <button key={val} className={`att-btn ${att[s.id]===val?cls:""}`}
                onClick={()=>setAtt(a=>({...a,[s.id]:val}))}>
                {em}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="fg" style={{marginTop:"14px"}}><label className="fl">Today's Note (optional)</label><input className="fi" placeholder="e.g. Homework submitted..." value={note} onChange={e=>setNote(e.target.value)}/></div>
      <div style={{background:"rgba(245,168,0,.06)",border:"1px solid rgba(245,168,0,.18)",borderRadius:"10px",padding:"10px 14px",fontSize:".76rem",color:"var(--gold)",marginBottom:"4px"}}>
        📲 Parents receive attendance notification instantly after saving.
      </div>
      <div className="ma">
        <button className="btn bg2" onClick={onClose}>Cancel</button>
        <button className="btn bp" onClick={()=>onSave(att,note)}>✓ Save & Notify</button>
      </div>
    </div>
  </div>);
}

/* ══════ ADD MARKS MODAL ══════ */
function AddMarksModal({students,onClose,onSave}){
  const [sel,setSel]=useState(students[0]?.id||"");
  const [tname,setTname]=useState("");
  const [marks,setMarks]=useState("");
  const [total,setTotal]=useState("100");
  const [subj,setSubj]=useState("");
  const [remark,setRemark]=useState("");
  const stu=students.find(s=>s.id===sel);
  const pct=marks&&total?Math.round((parseInt(marks)/parseInt(total))*100):null;
  const grade=pct>=90?"A+":pct>=80?"A":pct>=70?"B+":pct>=60?"B":pct>=50?"C":"D";
  const gc=pct>=80?"var(--teal)":pct>=60?"var(--gold)":"var(--rose)";
  return(<div className="ov" onClick={onClose}>
    <div className="modal" onClick={e=>e.stopPropagation()}>
      <div style={{background:"linear-gradient(135deg,#4f8ef7,#1a3a70)",margin:"-26px -26px 20px",padding:"20px 26px",borderRadius:"18px 18px 0 0"}}>
        <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.15rem",fontWeight:900,color:"#fff"}}>📝 Enter Test / Exam Marks</div>
        <div style={{fontSize:".78rem",color:"rgba(255,255,255,.75)",marginTop:"3px"}}>Results sync to parent portal instantly</div>
      </div>
      <div className="fr2" style={{marginBottom:"12px"}}>
        <div className="fg"><label className="fl">Student *</label>
          <select className="fi" value={sel} onChange={e=>setSel(e.target.value)}>
            {students.map(s=><option key={s.id} value={s.id}>{s.name} — {s.grade}</option>)}
          </select></div>
        <div className="fg"><label className="fl">Subject</label>
          <input className="fi" placeholder="e.g. Mathematics" value={subj} onChange={e=>setSubj(e.target.value)}/></div>
      </div>
      <div className="fg"><label className="fl">Test / Exam Name *</label><input className="fi" placeholder="e.g. Unit Test 3" value={tname} onChange={e=>setTname(e.target.value)}/></div>
      <div className="fr2" style={{marginBottom:"12px"}}>
        <div className="fg"><label className="fl">Marks Obtained *</label><input className="fi" type="number" placeholder="85" value={marks} onChange={e=>setMarks(e.target.value)}/></div>
        <div className="fg"><label className="fl">Total Marks</label><input className="fi" type="number" placeholder="100" value={total} onChange={e=>setTotal(e.target.value)}/></div>
      </div>
      {pct!==null&&(
        <div style={{background:"rgba(79,142,247,.08)",border:"1px solid rgba(79,142,247,.2)",borderRadius:"10px",padding:"12px 16px",marginBottom:"12px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:".8rem"}}>{stu?.name} — {subj||stu?.subject}</div>
          <div style={{textAlign:"right"}}><div style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.6rem",fontWeight:900,color:gc}}>{pct}%</div><div style={{fontSize:".78rem",fontWeight:700,color:gc}}>Grade {grade}</div></div>
        </div>
      )}
      <div className="fg"><label className="fl">Teacher's Remark</label><textarea className="fi" rows={3} placeholder="Excellent work! Needs improvement in..." value={remark} onChange={e=>setRemark(e.target.value)}/></div>
      <div className="ma">
        <button className="btn bg2" onClick={onClose}>Cancel</button>
        <button className="btn bp" onClick={()=>{if(!tname||!marks||!sel)return;onSave({studentId:sel,name:tname,marks:parseInt(marks),total:parseInt(total),date:today(),subject:subj||students.find(s=>s.id===sel)?.subject||"",remark});onClose();}}>💾 Save & Notify</button>
      </div>
    </div>
  </div>);
}

/* ══════ MARKS DISPLAY ══════ */
function MarksDisplay({tests}){
  if(!tests||tests.length===0)return<div style={{padding:"20px",textAlign:"center",color:"var(--t2)",fontSize:".82rem"}}>No test results yet</div>;
  return(<div style={{padding:"0 18px"}}>{tests.map((t,i)=>{
    const pct=Math.round(t.marks/t.total*100);
    const gc=pct>=80?"var(--teal)":pct>=60?"var(--gold)":"var(--rose)";
    const grad=attGrd(pct);
    const grade=pct>=90?"A+":pct>=80?"A":pct>=70?"B+":pct>=60?"B":pct>=50?"C":"D";
    return(<div key={t.id||i} style={{padding:"14px 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"8px"}}>
        <div>
          <div style={{fontSize:".86rem",fontWeight:600,color:"var(--w)"}}>{t.name}</div>
          <div style={{fontSize:".72rem",color:"var(--t2)",marginTop:"2px"}}>📅 {t.date} • {t.subject}</div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.4rem",fontWeight:900,color:gc}}>{t.marks}<span style={{fontSize:".7rem",fontWeight:600,color:"var(--t2)"}}>/{t.total}</span></div>
          <div style={{display:"flex",gap:"6px",justifyContent:"flex-end",marginTop:"2px"}}>
            <span className={`bd ${pct>=80?"bg3":pct>=60?"bo":"br3"}`}>{pct}%</span>
            <span style={{background:`${gc}18`,color:gc,padding:"2px 8px",borderRadius:"20px",fontSize:".63rem",fontWeight:700}}>Grade {grade}</span>
          </div>
        </div>
      </div>
      <div style={{background:"rgba(255,255,255,.06)",borderRadius:"6px",height:"7px",overflow:"hidden",marginBottom:"6px"}}>
        <div style={{height:"100%",width:`${pct}%`,background:grad,borderRadius:"6px",transition:"width .6s ease"}}></div>
      </div>
      {t.remark&&<div className="remark-box">💬 Teacher: "{t.remark}"</div>}
    </div>);
  })}</div>);
}

/* ══════ AUTH PAGE ══════ */
function AuthPage({onLogin,onEnquiry,allUsers,setAllUsers}){
  const [mode,setMode]=useState("login");
  const [role,setRole]=useState("admin");
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [name,setName]=useState("");
  const [confirm,setConfirm]=useState("");
  const [phone,setPhone]=useState("");
  const [err,setErr]=useState("");
  const [regDone,setRegDone]=useState(false);
  const hints={admin:{email:"admin@vlearn.in",pass:"admin123"},teacher:{email:"teacher@vlearn.in",pass:"teach123"},parent:{email:"parent1@vlearn.in",pass:"parent123"}};
  const doLogin=()=>{const u=allUsers.find(u=>u.email===email&&u.pass===pass&&u.role===role);if(!u){setErr("Invalid credentials.");return;}if(!u.approved){setErr("Account pending admin approval.");return;}onLogin(u);};
  const doReg=()=>{if(!name||!email||!pass){setErr("Fill all required fields.");return;}if(pass!==confirm){setErr("Passwords don't match.");return;}if(allUsers.find(u=>u.email===email)){setErr("Email already registered.");return;}setAllUsers(p=>[...p,{id:"u"+Date.now(),role,name,email,pass,phone,approved:false}]);setRegDone(true);setErr("");};
  const roles=[{id:"teacher",ic:"🎓",lbl:"Teacher"},{id:"parent",ic:"👨‍👩‍👧",lbl:"Parent"}];
  return(<div className="auth-wrap"><div className="auth-box">
    <div className="auth-logo fu" style={{textAlign:"center",marginBottom:"28px"}}>
      <div style={{display:"flex",justifyContent:"center",marginBottom:"14px"}}><div style={{animation:"fadeUp .5s ease"}}><VLearnLogo size={90} rounded bg/></div></div>
      <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"2rem",fontWeight:900,color:"var(--w)"}}><span style={{color:"var(--gold)"}}>V Learn</span></div>
      <div style={{fontSize:".74rem",color:"var(--t2)",marginTop:"3px"}}>Tharika.P (B.Sc, B.Ed) • Tuition Centre</div>
      <div className="gstrip"><span>LKG</span><span style={{color:"var(--t2)"}}>→</span><span>10th Std</span></div>
    </div>
    <div className="auth-tabs fu2">
      <button className={`auth-tab${mode==="login"?" active":""}`} onClick={()=>{setMode("login");setErr("");setRegDone(false);}}>🔐 Sign In</button>
      <button className={`auth-tab${mode==="register"?" active":""}`} onClick={()=>{setMode("register");setErr("");}}>📝 Register</button>
    </div>
    {mode==="login"&&<>
      <div className="role-tabs fu3">{[{id:"admin",ic:"🛡️",lbl:"Admin"},...roles].map(r=><div key={r.id} className={`rtab${role===r.id?" active":""}`} onClick={()=>{setRole(r.id);setErr("");;}}><div className="ric">{r.ic}</div><div className="rl">{r.lbl}</div></div>)}</div>
      <div className="auth-card fu4"><h3>Sign in as {role.charAt(0).toUpperCase()+role.slice(1)}</h3><div className="hint"><strong>Demo:</strong> {hints[role]?.email} / {hints[role]?.pass}</div><div className="fg"><label className="fl">Email</label><input className="fi" placeholder="Email address" value={email} onChange={e=>{setEmail(e.target.value);setErr("");}}/></div><div className="fg"><label className="fl">Password</label><input className="fi" type="password" placeholder="Password" value={pass} onChange={e=>{setPass(e.target.value);setErr("");}}/></div>{err&&<div className="err-msg">⚠️ {err}</div>}<button className="btn-auth" onClick={doLogin}>Sign In →</button></div>
    </>}
    {mode==="register"&&<div className="auth-card fu3">{regDone?(<div style={{textAlign:"center",padding:"16px 0"}}><div style={{fontSize:"2.5rem",marginBottom:"12px"}}>⏳</div><h3 style={{marginBottom:"8px"}}>Registration Submitted!</h3><p style={{fontSize:".82rem",color:"var(--t2)",lineHeight:1.6}}>Pending admin approval.</p><button className="btn bg2" style={{marginTop:"16px",width:"100%"}} onClick={()=>{setMode("login");setRegDone(false);}}>Back to Login</button></div>):(<><h3>Create Account</h3><div style={{marginBottom:"14px"}}><div className="fl" style={{marginBottom:"8px"}}>Register as</div><div className="role-tabs" style={{gridTemplateColumns:"1fr 1fr"}}>{roles.map(r=><div key={r.id} className={`rtab${role===r.id?" active":""}`} onClick={()=>setRole(r.id)}><div className="ric">{r.ic}</div><div className="rl">{r.lbl}</div></div>)}</div></div><div className="pending-badge">⚠️ Requires admin approval before sign in</div><div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Full Name *</label><input className="fi" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/></div><div className="fg"><label className="fl">Phone</label><input className="fi" placeholder="91XXXXXXXX" value={phone} onChange={e=>setPhone(e.target.value)}/></div></div><div className="fg"><label className="fl">Email *</label><input className="fi" placeholder="email@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></div><div className="fr2"><div className="fg"><label className="fl">Password *</label><input className="fi" type="password" value={pass} onChange={e=>setPass(e.target.value)}/></div><div className="fg"><label className="fl">Confirm *</label><input className="fi" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)}/></div></div>{err&&<div className="err-msg">⚠️ {err}</div>}<button className="btn-auth" onClick={doReg}>Submit Registration →</button></>)}</div>}
    <div className="enq-link fu4"><button onClick={onEnquiry}>🎓 New student? Admission Enquiry & Fee Structure</button></div>
    <div style={{textAlign:"center",marginTop:"12px",fontSize:".68rem",color:"var(--t3)"}}>📞 9113587199 • Nagharbhavi, Bangalore</div>
  </div></div>);
}

/* ══════ ENQUIRY PAGE ══════ */
function EnquiryPage({onBack,feeStruct}){
  const [tab,setTab]=useState("form");
  const [f,setF]=useState({name:"",grade:"",subject:"",parent:"",phone:"",email:"",dob:"",msg:""});
  const [done,setDone]=useState(false);
  const up=(k,v)=>setF(p=>({...p,[k]:v}));
  const avSubs=f.grade?Object.keys(feeStruct[f.grade]||{}):[],liveFee=f.grade&&f.subject?feeStruct[f.grade]?.[f.subject]:null;
  return(<div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"radial-gradient(ellipse at 30% 30%,rgba(245,168,0,.07),transparent 55%),var(--bg)",padding:"24px"}}><div style={{width:"100%",maxWidth:"600px"}}>
    <div style={{textAlign:"center",marginBottom:"22px"}}><h2 style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.7rem",fontWeight:900,color:"var(--w)"}}><span style={{color:"var(--gold)"}}>V Learn</span> Tuition Centre</h2><p style={{fontSize:".78rem",color:"var(--t2)",marginTop:"4px"}}>Admission Enquiry • Nagharbhavi, Bangalore</p></div>
    <div className="tabs"><button className={`tab${tab==="form"?" active":""}`} onClick={()=>setTab("form")}>📝 Admission Form</button><button className={`tab${tab==="fees"?" active":""}`} onClick={()=>setTab("fees")}>💰 Fee Structure</button></div>
    {tab==="fees"&&<div className="card"><div className="ch"><span className="ct">Fee Structure (Monthly)</span><span className="bd bgr2">Live</span></div><div className="cb"><FeeTable feeStruct={feeStruct}/></div></div>}
    {tab==="form"&&<div className="enrol-highlight"><div className="enrol-header"><h2>🎓 New Student Admission</h2><p style={{fontSize:".82rem",color:"rgba(255,255,255,.85)",marginTop:"4px"}}>Fill details — fee preview appears instantly!</p></div>
      <div style={{padding:"24px",background:"var(--card)"}}>
        {done?(<div style={{textAlign:"center",padding:"28px 20px"}}><div style={{fontSize:"3rem",marginBottom:"12px"}}>🎉</div><h3 style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.2rem",fontWeight:800,color:"var(--w)",marginBottom:"8px"}}>Enquiry Submitted!</h3><p style={{fontSize:".82rem",color:"var(--t2)",lineHeight:1.6}}>Thank you, <strong style={{color:"var(--gold)"}}>{f.parent}</strong>!<br/>We'll call <strong style={{color:"var(--gold)"}}>{f.phone}</strong> within 24 hrs.</p><div style={{display:"flex",gap:"10px",justifyContent:"center",marginTop:"18px"}}><button className="btn bp" onClick={()=>{setDone(false);setF({name:"",grade:"",subject:"",parent:"",phone:"",email:"",dob:"",msg:""});}}>Submit Another</button><button className="btn bg2" onClick={onBack}>Back to Login</button></div></div>):(<>
          <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Student Name *</label><input className="fi" placeholder="Full name" value={f.name} onChange={e=>up("name",e.target.value)}/></div><div className="fg"><label className="fl">Date of Birth</label><input className="fi" type="date" value={f.dob} onChange={e=>up("dob",e.target.value)}/></div></div>
          <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Class / Grade *</label><select className="fi" value={f.grade} onChange={e=>{up("grade",e.target.value);up("subject","");}}><option value="">— Select Grade —</option>{GRADES.map(g=><option key={g}>{g}</option>)}</select></div><div className="fg"><label className="fl">Subject *</label><select className="fi" value={f.subject} onChange={e=>up("subject",e.target.value)} disabled={!f.grade}><option value="">— Select Subject —</option>{avSubs.map(s=><option key={s}>{s}</option>)}</select></div></div>
          {f.grade&&f.subject&&liveFee!=null&&<div className="fee-preview"><h4>💰 Fee Preview</h4><div className="fee-row"><span>Class</span><span style={{fontWeight:600,color:"var(--gold)"}}>{f.grade}</span></div><div className="fee-row"><span>Subject</span><span style={{fontWeight:600,color:"var(--gold)"}}>{f.subject}</span></div><div className="fee-total"><span style={{fontSize:".78rem",fontWeight:600}}>💳 Monthly Fee</span><span style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.3rem",fontWeight:900,color:"var(--gold)"}}>₹{liveFee.toLocaleString()}/mo</span></div></div>}
          <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Parent Name *</label><input className="fi" placeholder="Parent / Guardian" value={f.parent} onChange={e=>up("parent",e.target.value)}/></div><div className="fg"><label className="fl">Phone *</label><input className="fi" placeholder="91XXXXXXXX" value={f.phone} onChange={e=>up("phone",e.target.value)}/></div></div>
          <div className="fg"><label className="fl">Email</label><input className="fi" placeholder="optional" value={f.email} onChange={e=>up("email",e.target.value)}/></div>
          <div className="fg"><label className="fl">Message</label><textarea className="fi" rows={3} value={f.msg} onChange={e=>up("msg",e.target.value)} placeholder="Any questions or special needs..."/></div>
          <div style={{display:"flex",gap:"10px",marginTop:"4px"}}><button className="btn bg2" onClick={onBack}>← Back</button><div style={{flex:1}}><button className="enrol-btn" onClick={()=>{if(!f.name||!f.phone||!f.grade)return;setDone(true);}}>🚀 Submit Admission Enquiry</button></div></div>
        </>)}
      </div>
    </div>}
    <div style={{textAlign:"center",marginTop:"14px",fontSize:".7rem",color:"var(--t3)"}}>📍 #578, 11th Cross, Nagharbhavi, Blr-72 • 📞 9113587199</div>
  </div></div>);
}

/* ══════ PARENT APP ══════ */
function ParentApp({user,feeStruct,homeData,notices,students,notifications,onLogout}){
  const [page,setPage]=useState("home");
  const [showNotif,setShowNotif]=useState(false);
  const [sidebarOpen,setSidebarOpen]=useState(false);
  const child=students.find(s=>s.id===user.childId)||students[0];
  const idx=students.findIndex(s=>s.id===child?.id);
  const liveFee=feeStruct[child?.grade]?.[child?.subject];
  const myNotifs=notifications.filter(n=>n.childId===child?.id).slice(0,20);
  const unread=myNotifs.filter(n=>!n.read).length;
  const todayAtt=child?.attendance?.find(a=>a.date===today());

  const nav=[{label:"My Child",items:[
    {id:"home",ic:"🏠",label:"Home"},
    {id:"my_child",ic:"👦",label:"My Child"},
    {id:"progress",ic:"📈",label:"Progress & Tests"},
    {id:"attendance_view",ic:"✓",label:"Attendance"},
    {id:"fees_p",ic:"💳",label:"Fee & Charges"},
    {id:"fee_struct",ic:"📋",label:"Fee Structure"},
    {id:"notices_p",ic:"📢",label:"Notices"},
  ]}];
  const bottomTabs=[
    {id:"home",ic:"🏠",label:"Home"},
    {id:"my_child",ic:"👦",label:"Child"},
    {id:"progress",ic:"📈",label:"Progress"},
    {id:"fees_p",ic:"💳",label:"Fees"},
    {id:"notices_p",ic:"📢",label:"Notices",badge:unread},
  ];
  const titles={home:"Home",my_child:"My Child",progress:"Progress & Tests",attendance_view:"Attendance",fees_p:"Fee & Charges",fee_struct:"Fee Structure",notices_p:"Notices"};

  return(<div className="shell">
    <Sidebar user={user} page={page} setPage={setPage} nav={nav} onLogout={onLogout} isOpen={sidebarOpen} onClose={()=>setSidebarOpen(false)}/>
    <div className="main">
      <div className="topbar">
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <button className="menu-btn" onClick={()=>setSidebarOpen(v=>!v)}>☰</button>
          <div className="tb-t"><h2>{titles[page]}</h2><p>Welcome, {user.name}</p></div>
        </div>
        <div className="tb-a">
          <div style={{position:"relative"}}>
            <button className={`bell-btn${unread>0?" bell":""}`} onClick={()=>setShowNotif(v=>!v)}>🔔{unread>0&&<span className="bell-dot"/>}</button>
          </div>
        </div>
      </div>

      {showNotif&&<div className="notif-panel">
        <div className="notif-header">
          <span style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:".95rem",color:"var(--w)"}}>🔔 Notifications {unread>0&&<span className="bd br3" style={{marginLeft:"6px"}}>{unread} new</span>}</span>
          <button className="cls" onClick={()=>setShowNotif(false)}>✕</button>
        </div>
        <div className="notif-list">
          {myNotifs.length===0?<div style={{padding:"24px",textAlign:"center",color:"var(--t2)",fontSize:".82rem"}}>No notifications yet</div>:myNotifs.map((n,i)=>(
            <div key={i} className={`notif-item${n.read?"":" unread"}`}>
              <div style={{display:"flex",gap:"10px",alignItems:"flex-start"}}>
                <div className="notif-icon" style={{background:n.type==="attendance"?"rgba(34,211,200,.14)":n.type==="marks"?"rgba(79,142,247,.14)":"rgba(245,168,0,.14)"}}>{n.type==="attendance"?"📋":n.type==="marks"?"📝":"📢"}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:".82rem",fontWeight:600,color:"var(--w)",marginBottom:"2px"}}>{n.title}</div>
                  <div style={{fontSize:".76rem",color:"var(--t2)",lineHeight:1.5}}>{n.body}</div>
                  <div style={{fontSize:".67rem",color:"var(--t3)",marginTop:"4px"}}>{n.time}</div>
                </div>
                {!n.read&&<div style={{width:"8px",height:"8px",borderRadius:"50%",background:"var(--gold)",flexShrink:0,marginTop:"4px"}}/>}
              </div>
            </div>
          ))}
        </div>
      </div>}

      <div className="content">
        {page==="home"&&<HomePage homeData={homeData} notices={notices} feeStruct={feeStruct}/>}

        {page==="my_child"&&child&&(<>
          {todayAtt&&(
            <div className={`att-alert ${todayAtt.status}`}>
              <span style={{fontSize:"1.5rem"}}>{todayAtt.status==="present"?"✅":todayAtt.status==="absent"?"❌":"⏰"}</span>
              <div>
                <div style={{fontWeight:700,fontSize:".9rem",color:todayAtt.status==="present"?"var(--teal)":todayAtt.status==="absent"?"var(--rose)":"var(--gold)"}}>{child.name} — {todayAtt.status==="present"?"Present Today ✓":todayAtt.status==="absent"?"Absent Today":"Late Today"}</div>
                <div style={{fontSize:".76rem",color:"var(--t2)",marginTop:"2px"}}>📅 {todayAtt.date} • ⏰ {todayAtt.time}</div>
              </div>
            </div>
          )}
          <div className="child-hero fu">
            <div className={`ch-av av ${getAv(idx)}`}>{ini(child.name)}</div>
            <div style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.25rem",fontWeight:900,color:"var(--w)"}}>{child.name}</div>
            <div style={{fontSize:".76rem",color:"var(--t2)",marginTop:"2px"}}>{child.grade} • {child.subject} • Joined {child.joined}</div>
            <div className="ch-stats">
              <div className="chs"><div className="chs-v" style={{color:attClr(child.att)}}>{child.att}%</div><div className="chs-l">Attendance</div></div>
              <div className="chs"><div className="chs-v" style={{color:"var(--gold)"}}>{liveFee?`₹${liveFee.toLocaleString()}`:"—"}</div><div className="chs-l">Monthly Fee</div></div>
              <div className="chs"><div className="chs-v" style={{color:child.feeStatus==="Paid"?"var(--teal)":"var(--rose)"}}>{child.feeStatus}</div><div className="chs-l">Fee Status</div></div>
            </div>
          </div>
          <div className="g2">
            <div className="card fu2"><div className="ch"><span className="ct">Recent Test Results</span></div><MarksDisplay tests={child.tests.slice(-3)}/></div>
            <div className="card fu3"><div className="ch"><span className="ct">Today's Classes</span></div><div className="cb" style={{padding:"6px 18px"}}>{SCHEDULE.map((s,i)=><SI key={i} s={{...s,room:undefined}}/>)}</div></div>
          </div>
        </>)}

        {page==="progress"&&child&&(<>
          <div className="card fu"><div className="ch"><span className="ct">📊 All Test Results</span><span className="bd bb">{child.tests.length} tests</span></div><MarksDisplay tests={[...child.tests].reverse()}/></div>
          {child.tests.length>1&&<div className="card fu2" style={{marginTop:"16px"}}><div className="ch"><span className="ct">📈 Progress Timeline</span></div><div className="cb"><div className="timeline">{[...child.tests].reverse().map((t,i)=>{const pct=Math.round(t.marks/t.total*100);const cls=pct>=80?"good":pct>=60?"ok":"low";const gc=pct>=80?"var(--teal)":pct>=60?"var(--gold)":"var(--rose)";return(<div key={i} className={`tl-item ${cls}`}><div className="tl-dot"/><div style={{fontSize:".82rem",fontWeight:600,color:"var(--w)"}}>{t.name}</div><div style={{fontSize:".72rem",color:"var(--t2)"}}>{t.date} • {t.subject}</div><div style={{fontSize:".82rem",fontWeight:700,color:gc,marginTop:"2px"}}>{pct}%</div>{t.remark&&<div style={{fontSize:".74rem",color:"var(--t2)",fontStyle:"italic",marginTop:"3px"}}>💬 {t.remark}</div>}</div>);})}</div></div></div>}
        </>)}

        {page==="attendance_view"&&child&&(<div className="g2">
          <div className="card fu"><div className="ch"><span className="ct">Attendance Record</span><span className={`bd ${child.att>=85?"bg3":"bo"}`}>{child.att}%</span></div>
            <div className="cb">
              <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"4px",marginBottom:"5px"}}>{["M","T","W","T","F","S",""].map((d,i)=><div key={i} className="att-lbl">{d}</div>)}</div>
              <div className="att-grid">{ATT.map((s,i)=><div key={i} className={`att-d ${s==="p"?"att-p":s==="a"?"att-a":"att-e"}`}>{s!=="e"&&(i+1)}</div>)}</div>
            </div>
          </div>
          <div className="card fu2"><div className="ch"><span className="ct">Recent Attendance</span></div>
            <div className="cb" style={{padding:"0 18px"}}>
              {child.attendance.length===0?<div style={{padding:"20px 0",textAlign:"center",color:"var(--t2)",fontSize:".82rem"}}>No records yet</div>:
              [...child.attendance].reverse().slice(0,10).map((a,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:"10px",padding:"10px 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
                  <div style={{width:"36px",height:"36px",borderRadius:"50%",background:a.status==="present"?"rgba(34,211,200,.14)":a.status==="absent"?"rgba(244,84,106,.14)":"rgba(245,168,0,.14)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"}}>{a.status==="present"?"✅":a.status==="absent"?"❌":"⏰"}</div>
                  <div style={{flex:1}}><div style={{fontSize:".83rem",fontWeight:600,color:a.status==="present"?"var(--teal)":a.status==="absent"?"var(--rose)":"var(--gold)"}}>{a.status.charAt(0).toUpperCase()+a.status.slice(1)}</div><div style={{fontSize:".7rem",color:"var(--t2)"}}>{a.date} • {a.time}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>)}

        {page==="fees_p"&&child&&(<>
          {liveFee&&<div className="fee-preview fu" style={{marginBottom:"16px"}}>
            <h4>💰 {child.name}'s Monthly Fee</h4>
            <div className="fee-row"><span>Class</span><span style={{fontWeight:600,color:"var(--gold)"}}>{child.grade}</span></div>
            <div className="fee-row"><span>Subject</span><span style={{fontWeight:600,color:"var(--gold)"}}>{child.subject}</span></div>
            <div className="fee-total"><span style={{fontSize:".78rem",fontWeight:600}}>💳 Monthly Due</span><span style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.3rem",fontWeight:900,color:"var(--gold)"}}>₹{liveFee.toLocaleString()}</span></div>
            <div style={{fontSize:".68rem",color:"var(--t2)",marginTop:"7px",textAlign:"center"}}>Collected on 1st • Contact 9113587199</div>
          </div>}
          <div className="card fu2"><div className="ch"><span className="ct">Payment History</span></div><div style={{padding:"0 18px"}}><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Month</th><th>Amount</th><th>Status</th></tr></thead><tbody>{child.feeHistory.map((f,i)=><tr key={i}><td>{f.month} 2024</td><td style={{fontWeight:600,color:"var(--gold)"}}>₹{f.amt.toLocaleString()}</td><td><span className={`bd ${feeClr(f.status)}`}>{f.status}</span></td></tr>)}</tbody></table></div></div></div>
        </>)}

        {page==="fee_struct"&&<div className="card fu"><div className="ch"><span className="ct">Complete Fee Structure</span><span className="bd bgr2">Live</span></div><div className="cb"><FeeTable feeStruct={feeStruct}/></div></div>}
        {page==="notices_p"&&<div className="g2"><div><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--w)",marginBottom:"12px"}}>All Notices</div><NoticeCards notices={notices}/></div><div className="card fu2"><div className="ch"><span className="ct">Today's Schedule</span></div><div className="cb" style={{padding:"6px 18px"}}>{SCHEDULE.map((s,i)=><SI key={i} s={{...s,room:undefined}}/>)}</div></div></div>}
      </div>
    </div>
    <BottomTabs tabs={bottomTabs} page={page} setPage={setPage}/>
  </div>);
}

/* ══════ MAIN APP (Admin + Teacher) ══════ */
function MainApp({user,allUsers,setAllUsers,feeStruct,setFeeStruct,homeData,setHomeData,notices,setNotices,students,setStudents,notifications,setNotifications,onLogout}){
  const isAdmin=user.role==="admin";
  const [page,setPage]=useState("dashboard");
  const [toast,setToast]=useState([]);
  const [showAtt,setShowAtt]=useState(false);
  const [showMarks,setShowMarks]=useState(false);
  const [showNotif,setShowNotif]=useState(false);
  const [showAddStu,setShowAddStu]=useState(false);
  const [stab,setStab]=useState("all");
  const [sidebarOpen,setSidebarOpen]=useState(false);

  const unreadNotifs=notifications.filter(n=>!n.read).length;
  const pending=allUsers.filter(u=>!u.approved&&u.role!=="admin");

  const addToast=(msg,type="success",icon)=>{
    const id=Date.now();
    setToast(p=>[...p,{id,msg,type,icon}]);
    setTimeout(()=>setToast(p=>p.filter(t=>t.id!==id)),4000);
  };

  const saveAttendance=(attMap,note)=>{
    const dateStr=today(),timeStr=now();
    setStudents(prev=>prev.map(s=>{
      const status=attMap[s.id];
      if(!status)return s;
      const rec={date:dateStr,time:timeStr,status,note};
      const emoji=status==="present"?"✅":status==="absent"?"❌":"⏰";
      const msg=status==="present"?`${s.name} attended tuition today (${dateStr}). ${note?`Note: ${note}`:""}`
        :status==="absent"?`${s.name} was absent from tuition today (${dateStr}).`
        :`${s.name} arrived late to tuition today (${dateStr}). ${note?`Note: ${note}`:""}`;
      setNotifications(p=>[{id:"n"+Date.now()+s.id,childId:s.id,type:"attendance",title:`${emoji} Attendance — ${s.name}`,body:msg,time:timeStr+" · "+dateStr,read:false},...p]);
      return{...s,attendance:[...(s.attendance||[]),rec]};
    }));
    setShowAtt(false);
    addToast("Attendance saved & parents notified! 📲","mark","📋");
    setTimeout(()=>addToast("WhatsApp notifications sent to parents","msg","💬"),1200);
  };

  const saveMarks=(data)=>{
    const pct=Math.round(data.marks/data.total*100);
    const grade=pct>=90?"A+":pct>=80?"A":pct>=70?"B+":pct>=60?"B":pct>=50?"C":"D";
    setStudents(prev=>prev.map(s=>{
      if(s.id!==data.studentId)return s;
      const newTest={id:"t"+Date.now(),name:data.name,marks:data.marks,total:data.total,date:data.date,subject:data.subject,remark:data.remark};
      setNotifications(p=>[{id:"notif"+Date.now(),childId:s.id,type:"marks",title:`📝 New Result — ${s.name}`,body:`${data.name}: ${data.marks}/${data.total} (${pct}% • Grade ${grade})${data.remark?` — "${data.remark}"`:""}`,time:now()+" · "+today(),read:false},...p]);
      return{...s,tests:[...s.tests,newTest]};
    }));
    addToast(`Marks saved & parent notified! 📲`,"success","📝");
  };

  const adminNav=[
    {label:"Main",items:[{id:"dashboard",ic:"⬡",label:"Dashboard"},{id:"students",ic:"👥",label:"Students",badge:students.length}]},
    {label:"Academic",items:[{id:"attendance",ic:"✓",label:"Attendance"},{id:"schedule",ic:"📅",label:"Schedule"},{id:"notices_view",ic:"📢",label:"Notices"}]},
    {label:"Finance",items:[{id:"fees",ic:"💳",label:"Fees"}]},
    {label:"Admin",items:[{id:"cms",ic:"⚙️",label:"CMS & Settings",badge:pending.length||undefined}]}
  ];
  const teacherNav=[
    {label:"Main",items:[{id:"dashboard",ic:"⬡",label:"Dashboard"},{id:"students",ic:"👥",label:"Students"}]},
    {label:"Academic",items:[{id:"attendance",ic:"✓",label:"Attendance"},{id:"marks_entry",ic:"📝",label:"Enter Marks"},{id:"schedule",ic:"📅",label:"Schedule"},{id:"notices_view",ic:"📢",label:"Notices"}]},
    {label:"Finance",items:[{id:"fees",ic:"💳",label:"Fees"}]}
  ];
  const adminBottomTabs=[
    {id:"dashboard",ic:"⬡",label:"Home"},
    {id:"students",ic:"👥",label:"Students"},
    {id:"attendance",ic:"✓",label:"Attend."},
    {id:"fees",ic:"💳",label:"Fees"},
    {id:"cms",ic:"⚙️",label:"CMS",badge:pending.length},
  ];
  const teacherBottomTabs=[
    {id:"dashboard",ic:"⬡",label:"Home"},
    {id:"students",ic:"👥",label:"Students"},
    {id:"attendance",ic:"✓",label:"Attend."},
    {id:"marks_entry",ic:"📝",label:"Marks"},
    {id:"notices_view",ic:"📢",label:"Notices"},
  ];

  const titles={dashboard:"Dashboard",students:"Students",attendance:"Attendance",schedule:"Schedule",fees:"Fees",notices_view:"Notices",cms:"CMS & Settings",marks_entry:"Enter Marks"};
  const filtStu=stab==="all"?students:stab==="paid"?students.filter(s=>s.feeStatus==="Paid"):stab==="pending"?students.filter(s=>s.feeStatus==="Pending"):students.filter(s=>s.feeStatus==="Overdue");

  return(<div className="shell">
    {showAtt&&<AttMarkModal students={students} onClose={()=>setShowAtt(false)} onSave={saveAttendance}/>}
    {showMarks&&<AddMarksModal students={students} onClose={()=>setShowMarks(false)} onSave={saveMarks}/>}
    {showAddStu&&<div className="ov" onClick={()=>setShowAddStu(false)}><div className="modal" onClick={e=>e.stopPropagation()}>
      <div style={{background:"linear-gradient(135deg,#f5a800,#ff6b35,#f4546a)",margin:"-26px -26px 20px",padding:"20px 26px",borderRadius:"18px 18px 0 0"}}><div style={{fontFamily:"'Nunito',sans-serif",fontSize:"1.15rem",fontWeight:900,color:"#fff"}}>🎓 Enrol New Student</div></div>
      <EnrolForm feeStruct={feeStruct} onCancel={()=>setShowAddStu(false)} onAdd={f=>{if(!f.name)return;setStudents(p=>[...p,{id:"s"+Date.now(),name:f.name,grade:f.grade,subject:f.subject,feeStatus:"Pending",att:0,parentId:"",dob:f.dob||"—",joined:"Apr 2026",phone:f.phone||"",feeHistory:[],tests:[],attendance:[]}]);setShowAddStu(false);addToast("Student enrolled!");}}/> 
    </div></div>}
    <ToastContainer toasts={toast}/>
    <Sidebar user={user} page={page} setPage={setPage} nav={isAdmin?adminNav:teacherNav} onLogout={onLogout} isOpen={sidebarOpen} onClose={()=>setSidebarOpen(false)}/>
    <div className="main">
      <div className="topbar">
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <button className="menu-btn" onClick={()=>setSidebarOpen(v=>!v)}>☰</button>
          <div className="tb-t"><h2>{titles[page]||page}</h2><p>V Learn • {isAdmin?"Admin":"Teacher"} Panel</p></div>
        </div>
        <div className="tb-a">
          {page==="students"&&isAdmin&&<button style={{padding:"8px 14px",background:"linear-gradient(135deg,#f5a800,#ff6b35,#f4546a)",border:"none",borderRadius:"10px",color:"#fff",fontFamily:"'Nunito',sans-serif",fontSize:".78rem",fontWeight:800,cursor:"pointer",animation:"pulse2 2s infinite"}} onClick={()=>setShowAddStu(true)}>+ Enrol 🎓</button>}
          {(page==="attendance"||page==="dashboard")&&<button className="btn bp" style={{fontSize:".76rem",padding:"6px 12px"}} onClick={()=>setShowAtt(true)}>📋 Attendance</button>}
          {(page==="marks_entry"||page==="dashboard")&&<button className="btn" style={{background:"linear-gradient(135deg,#4f8ef7,#1a3a70)",color:"#fff",border:"none",fontSize:".76rem",padding:"6px 12px"}} onClick={()=>setShowMarks(true)}>📝 Marks</button>}
          <div style={{position:"relative"}}>
            <button className={`bell-btn${unreadNotifs>0?" bell":""}`} onClick={()=>setShowNotif(v=>!v)}>🔔{unreadNotifs>0&&<span className="bell-dot"/>}</button>
          </div>
        </div>
      </div>

      {showNotif&&<div className="notif-panel">
        <div className="notif-header"><span style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:".95rem",color:"var(--w)"}}>🔔 Sent Notifications</span><button className="cls" onClick={()=>setShowNotif(false)}>✕</button></div>
        <div className="notif-list">{notifications.slice(0,20).map((n,i)=>(
          <div key={i} className="notif-item">
            <div style={{display:"flex",gap:"10px",alignItems:"flex-start"}}>
              <div className="notif-icon" style={{background:n.type==="attendance"?"rgba(34,211,200,.14)":"rgba(79,142,247,.14)"}}>{n.type==="attendance"?"📋":"📝"}</div>
              <div style={{flex:1}}><div style={{fontSize:".82rem",fontWeight:600,color:"var(--w)",marginBottom:"2px"}}>{n.title}</div><div style={{fontSize:".75rem",color:"var(--t2)",lineHeight:1.5}}>{n.body}</div><div style={{fontSize:".67rem",color:"var(--t3)",marginTop:"3px"}}>{n.time}</div></div>
            </div>
          </div>
        ))}{notifications.length===0&&<div style={{padding:"24px",textAlign:"center",color:"var(--t2)",fontSize:".82rem"}}>No notifications sent yet</div>}</div>
      </div>}

      <div className="content">
        {page==="dashboard"&&(<>
          <div className="sg sg4">
            {[{cl:"c1",ic:"👥",lb:"Students",val:String(students.length),sub:"LKG–10th Std"},{cl:"c2",ic:"📅",lb:"Classes Today",val:"5",sub:"Next: 2:00 PM"},{cl:"c3",ic:"💳",lb:"Collected",val:"₹18k",sub:"₹2,950 pending"},{cl:"c4",ic:"✅",lb:"Avg Attendance",val:"84%",sub:"↑ 3% this month",sc:"up"}].map((s,i)=>(
              <div key={i} className={`sc ${s.cl} fu`}><div className="si">{s.ic}</div><div className="slbl">{s.lb}</div><div className="sval" style={{fontSize:s.val.length>4?"1.4rem":"1.8rem"}}>{s.val}</div><div className={`ssub ${s.sc||""}`}>{s.sub}</div></div>
            ))}
          </div>
          <div className="g2" style={{marginBottom:"16px"}}>
            <div style={{background:"linear-gradient(135deg,#1a3a70,#0f2550)",border:"2px solid rgba(34,211,200,.3)",borderRadius:"14px",padding:"20px",cursor:"pointer"}} onClick={()=>setShowAtt(true)}>
              <div style={{fontSize:"1.8rem",marginBottom:"10px"}}>📋</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--w)",marginBottom:"4px"}}>Mark Today's Attendance</div>
              <div style={{fontSize:".78rem",color:"var(--teal)"}}>Parents receive instant notification</div>
              <button className="btn bt" style={{marginTop:"12px",fontSize:".78rem"}}>Mark Now →</button>
            </div>
            <div style={{background:"linear-gradient(135deg,#1a3a70,#0f2550)",border:"2px solid rgba(79,142,247,.3)",borderRadius:"14px",padding:"20px",cursor:"pointer"}} onClick={()=>setShowMarks(true)}>
              <div style={{fontSize:"1.8rem",marginBottom:"10px"}}>📝</div>
              <div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--w)",marginBottom:"4px"}}>Enter Test Marks</div>
              <div style={{fontSize:".78rem",color:"var(--blue)"}}>Results sync to parent portal instantly</div>
              <button className="btn" style={{marginTop:"12px",fontSize:".78rem",background:"linear-gradient(135deg,#4f8ef7,#1a3a70)",color:"#fff",border:"none"}}>Add Marks →</button>
            </div>
          </div>
          <div className="gm">
            <div className="card fu2"><div className="ch"><span className="ct">Students</span><button className="btn bg2" style={{padding:"4px 10px",fontSize:".72rem"}} onClick={()=>setPage("students")}>All →</button></div>
              <div style={{padding:"0 18px"}}><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Student</th><th>Grade</th><th>Today</th><th>Last Test</th></tr></thead><tbody>{students.slice(0,5).map((s,i)=>{
                const todayA=s.attendance?.find(a=>a.date===today());
                const lastTest=s.tests[s.tests.length-1];
                return(<tr key={s.id}><td><div className="nc"><div className={`av ${getAv(i)}`}>{ini(s.name)}</div>{s.name}</div></td><td><span className="chip">{s.grade}</span></td><td>{todayA?<span className={`bd ${todayA.status==="present"?"bg3":todayA.status==="absent"?"br3":"bo"}`}>{todayA.status}</span>:<span style={{fontSize:".72rem",color:"var(--t3)"}}>—</span>}</td><td>{lastTest?<span style={{fontSize:".78rem",color:Math.round(lastTest.marks/lastTest.total*100)>=80?"var(--teal)":"var(--gold)"}}>{Math.round(lastTest.marks/lastTest.total*100)}%</span>:<span style={{color:"var(--t3)",fontSize:".72rem"}}>—</span>}</td></tr>);
              })}</tbody></table></div></div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
              <div className="card fu3"><div className="ch"><span className="ct">Today's Classes</span></div><div className="cb" style={{padding:"6px 18px"}}>{SCHEDULE.slice(0,4).map((s,i)=><SI key={i} s={s}/>)}</div></div>
              <div className="card fu4"><div className="ch"><span className="ct">Recent Sent</span></div>
                <div className="cb" style={{padding:"6px 18px"}}>{notifications.slice(0,4).map((n,i)=><div key={i} style={{padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.05)",fontSize:".78rem"}}><div style={{fontWeight:600,color:"var(--w)"}}>{n.title}</div><div style={{fontSize:".7rem",color:"var(--t2)",marginTop:"2px"}}>{n.time}</div></div>)}{notifications.length===0&&<div style={{textAlign:"center",color:"var(--t2)",fontSize:".78rem",padding:"10px 0"}}>No notifications yet</div>}</div>
              </div>
            </div>
          </div>
        </>)}

        {page==="students"&&(<>
          <div className="tabs">{["all","paid","pending","overdue"].map(t=><button key={t} className={`tab${stab===t?" active":""}`} onClick={()=>setStab(t)}>{t}</button>)}</div>
          <div className="card fu"><div className="ch"><span className="ct">{filtStu.length} Students</span></div>
            <div style={{padding:"0 18px"}}><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Student</th><th>Grade</th><th>Subject</th><th>Fee/mo</th><th>Today</th><th>Status</th></tr></thead>
              <tbody>{filtStu.map((s,i)=>{
                const lf=feeStruct[s.grade]?.[s.subject];
                const todayA=s.attendance?.find(a=>a.date===today());
                return(<tr key={s.id}>
                  <td><div className="nc"><div className={`av ${getAv(i)}`}>{ini(s.name)}</div>{s.name}</div></td>
                  <td><span className="chip">{s.grade}</span></td>
                  <td style={{fontSize:".76rem",color:"var(--t2)"}}>{s.subject}</td>
                  <td style={{fontWeight:600,color:"var(--gold)"}}>{lf?`₹${lf.toLocaleString()}`:"—"}</td>
                  <td>{todayA?<span className={`bd ${todayA.status==="present"?"bg3":todayA.status==="absent"?"br3":"bo"}`}>{todayA.status}</span>:<span style={{fontSize:".72rem",color:"var(--t3)"}}>—</span>}</td>
                  <td><span className={`bd ${feeClr(s.feeStatus)}`}>{s.feeStatus}</span></td>
                </tr>);
              })}</tbody>
            </table></div></div>
          </div>
        </>)}

        {page==="marks_entry"&&<div className="card fu" style={{padding:"22px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}><div><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--w)"}}>📝 Test / Exam Marks</div><div style={{fontSize:".76rem",color:"var(--t2)",marginTop:"3px"}}>Results reflect instantly on parent portal</div></div><button className="btn" style={{background:"linear-gradient(135deg,#4f8ef7,#1a3a70)",color:"#fff",border:"none"}} onClick={()=>setShowMarks(true)}>+ Add Marks</button></div>
          <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Student</th><th>Grade</th><th>Tests</th><th>Last Score</th><th>Last Remark</th></tr></thead>
            <tbody>{students.map((s,i)=>{const last=s.tests[s.tests.length-1];const pct=last?Math.round(last.marks/last.total*100):null;return(<tr key={s.id}>
              <td><div className="nc"><div className={`av ${getAv(i)}`}>{ini(s.name)}</div>{s.name}</div></td>
              <td><span className="chip">{s.grade}</span></td>
              <td style={{fontWeight:600,color:"var(--blue)"}}>{s.tests.length}</td>
              <td>{pct!==null?<span style={{fontWeight:700,color:pct>=80?"var(--teal)":pct>=60?"var(--gold)":"var(--rose)"}}>{pct}%</span>:<span style={{color:"var(--t3)"}}>—</span>}</td>
              <td style={{fontSize:".76rem",color:"var(--t2)",maxWidth:"160px",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{last?.remark||"—"}</td>
            </tr>);})}
          </tbody></table></div>
        </div>}

        {page==="attendance"&&(<div className="g2">
          <div className="card fu"><div className="ch"><span className="ct">April 2026</span><span className="bd bg3">84% avg</span></div>
            <div className="cb">
              <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"4px",marginBottom:"5px"}}>{["M","T","W","T","F","S",""].map((d,i)=><div key={i} style={{fontSize:".57rem",textAlign:"center",color:"var(--t2)",marginBottom:"4px",fontWeight:600}}>{d}</div>)}</div>
              <div className="att-grid">{ATT.map((s,i)=><div key={i} className={`att-d ${s==="p"?"att-p":s==="a"?"att-a":"att-e"}`}>{s!=="e"&&(i+1)}</div>)}</div>
            </div>
          </div>
          <div className="card fu2"><div className="ch"><span className="ct">By Student</span></div>
            <div className="cb" style={{padding:"0 18px"}}>{students.map((s,i)=>{
              const todayA=s.attendance?.find(a=>a.date===today());
              return(<div key={s.id} style={{padding:"9px 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
                <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px"}}>
                  <div className={`av ${getAv(i)}`}>{ini(s.name)}</div>
                  <div style={{flex:1}}><div style={{fontSize:".81rem",fontWeight:600}}>{s.name}</div><div style={{fontSize:".67rem",color:"var(--t2)"}}>{s.grade}</div></div>
                  <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
                    {todayA&&<span className={`bd ${todayA.status==="present"?"bg3":todayA.status==="absent"?"br3":"bo"}`} style={{fontSize:".62rem"}}>{todayA.status}</span>}
                    <span style={{fontWeight:700,fontSize:".8rem",color:attClr(s.att)}}>{s.att}%</span>
                  </div>
                </div>
                <div className="pb"><div className="pf" style={{width:`${s.att}%`,background:attGrd(s.att)}}></div></div>
              </div>);
            })}</div>
          </div>
        </div>)}

        {page==="fees"&&(<>
          <div className="sg sg3">{[{cl:"c2",ic:"💰",lb:"Collected",val:"₹18,450",sub:"↑12%",sc:"up"},{cl:"c1",ic:"⏳",lb:"Pending",val:"₹2,100",sub:"3 students"},{cl:"c4",ic:"⚠️",lb:"Overdue",val:"₹850",sub:"1 student",sc:"dn"}].map((s,i)=><div key={i} className={`sc ${s.cl} fu`}><div className="si">{s.ic}</div><div className="slbl">{s.lb}</div><div className="sval" style={{fontSize:"1.4rem"}}>{s.val}</div><div className={`ssub ${s.sc||""}`}>{s.sub}</div></div>)}</div>
          <div className="card fu2"><div className="ch"><span className="ct">Fee Records</span><button className="btn bp" style={{padding:"6px 12px",fontSize:".74rem"}}>📤 Export</button></div>
            <div style={{padding:"0 18px"}}><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Student</th><th>Grade</th><th>Fee/mo</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>{students.map((s,i)=>{const lf=feeStruct[s.grade]?.[s.subject];return(<tr key={s.id}><td><div className="nc"><div className={`av ${getAv(i)}`}>{ini(s.name)}</div>{s.name}</div></td><td><span className="chip">{s.grade}</span></td><td style={{fontWeight:700,color:"var(--gold)"}}>{lf?`₹${lf.toLocaleString()}`:"—"}</td><td><span className={`bd ${feeClr(s.feeStatus)}`}>{s.feeStatus}</span></td><td>{s.feeStatus!=="Paid"&&<button className="btn bt" style={{padding:"3px 9px",fontSize:".7rem"}} onClick={()=>{setStudents(p=>p.map(x=>x.id===s.id?{...x,feeStatus:"Paid"}:x));addToast(`${s.name} fee marked Paid`);}}>✓ Paid</button>}</td></tr>);})}
              </tbody></table></div></div>
          </div>
        </>)}

        {page==="schedule"&&<div className="g2"><div className="card fu"><div className="ch"><span className="ct">Today's Timetable</span><span className="bd bo">5 classes</span></div><div className="cb" style={{padding:"6px 18px"}}>{SCHEDULE.map((s,i)=><SI key={i} s={s}/>)}</div></div><div className="card fu2"><div className="ch"><span className="ct">Weekly</span></div><div className="cb" style={{padding:"6px 18px"}}>{[...SCHEDULE,...SCHEDULE.slice(0,2)].map((s,i)=><div key={i} className="sched-item"><div style={{fontSize:".67rem",color:"var(--t2)",width:"40px",flexShrink:0}}>{["Mon","Mon","Tue","Tue","Wed","Wed","Thu"][i]}</div><div style={{width:"8px",height:"8px",borderRadius:"50%",background:s.color,flexShrink:0}}></div><div style={{flex:1}}><div style={{fontSize:".8rem",fontWeight:600,color:"var(--w)"}}>{s.name}</div><div style={{fontSize:".68rem",color:"var(--t2)"}}>{s.meta}</div></div></div>)}</div></div></div>}

        {page==="notices_view"&&<div className="g2"><div><div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:"1rem",color:"var(--w)",marginBottom:"12px"}}>All Notices</div><NoticeCards notices={notices}/></div><div className="card fu2"><div className="ch"><span className="ct">Schedule</span></div><div className="cb" style={{padding:"6px 18px"}}>{SCHEDULE.map((s,i)=><SI key={i} s={s}/>)}</div></div></div>}

        {page==="cms"&&isAdmin&&<AdminCMS homeData={homeData} setHomeData={setHomeData} notices={notices} setNotices={setNotices} feeStruct={feeStruct} setFeeStruct={setFeeStruct} allUsers={allUsers} setAllUsers={setAllUsers} addToast={addToast}/>}
      </div>
    </div>
    <BottomTabs tabs={isAdmin?adminBottomTabs:teacherBottomTabs} page={page} setPage={setPage}/>
  </div>);
}

/* ══════ ENROL FORM ══════ */
function EnrolForm({feeStruct,onCancel,onAdd}){
  const [f,setF]=useState({name:"",grade:"",subject:"",parent:"",phone:"",email:"",dob:""});
  const up=(k,v)=>setF(p=>({...p,[k]:v}));
  const avSubs=f.grade?Object.keys(feeStruct[f.grade]||{}):[],liveFee=f.grade&&f.subject?feeStruct[f.grade]?.[f.subject]:null;
  return(<>
    <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Student Name *</label><input className="fi" placeholder="Full name" value={f.name} onChange={e=>up("name",e.target.value)}/></div><div className="fg"><label className="fl">Date of Birth</label><input className="fi" type="date" value={f.dob} onChange={e=>up("dob",e.target.value)}/></div></div>
    <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Class *</label><select className="fi" value={f.grade} onChange={e=>{up("grade",e.target.value);up("subject","");}}><option value="">— Select —</option>{GRADES.map(g=><option key={g}>{g}</option>)}</select></div><div className="fg"><label className="fl">Subject *</label><select className="fi" value={f.subject} onChange={e=>up("subject",e.target.value)} disabled={!f.grade}><option value="">— Select —</option>{avSubs.map(s=><option key={s}>{s}</option>)}</select></div></div>
    {liveFee!=null&&<div style={{background:"var(--gf)",border:"2px solid rgba(245,168,0,.4)",borderRadius:"10px",padding:"10px 14px",marginBottom:"12px",display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:".8rem"}}>💰 Monthly Fee</span><span style={{fontFamily:"'Nunito',sans-serif",fontWeight:900,color:"var(--gold)",fontSize:"1.2rem"}}>₹{liveFee.toLocaleString()}/mo</span></div>}
    <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Parent Name *</label><input className="fi" placeholder="Parent / Guardian" value={f.parent} onChange={e=>up("parent",e.target.value)}/></div><div className="fg"><label className="fl">Phone *</label><input className="fi" placeholder="91XXXXXXXX" value={f.phone} onChange={e=>up("phone",e.target.value)}/></div></div>
    <div className="fg"><label className="fl">Email</label><input className="fi" placeholder="optional" value={f.email} onChange={e=>up("email",e.target.value)}/></div>
    <div className="ma"><button className="btn bg2" onClick={onCancel}>Cancel</button><button style={{padding:"10px 22px",background:"linear-gradient(135deg,#f5a800,#ff6b35,#f4546a)",border:"none",borderRadius:"10px",color:"#fff",fontFamily:"'Nunito',sans-serif",fontSize:".95rem",fontWeight:800,cursor:"pointer"}} onClick={()=>onAdd(f)}>✓ Enrol Student 🎉</button></div>
  </>);
}

/* ══════ ADMIN CMS ══════ */
function AdminCMS({homeData,setHomeData,notices,setNotices,feeStruct,setFeeStruct,allUsers,setAllUsers,addToast}){
  const [tab,setTab]=useState("notices");
  const [nTag,setNTag]=useState("General");
  const [nTxt,setNTxt]=useState("");
  const [imgUrl,setImgUrl]=useState("");
  const [imgCap,setImgCap]=useState("");
  const fileRef=useRef();
  const pending=allUsers.filter(u=>!u.approved&&u.role!=="admin");

  const addNotice=()=>{if(!nTxt.trim())return;setNotices(p=>[{id:"n"+Date.now(),tag:nTag,text:nTxt,date:"Just now"},...p]);setNTxt("");addToast("Notice posted!");};
  const addImgUrl=()=>{if(!imgUrl)return;setHomeData(h=>({...h,images:[...h.images,{id:"i"+Date.now(),url:imgUrl,caption:imgCap||"Image"}]}));setImgUrl("");setImgCap("");addToast("Image added!");};
  const addImgFile=e=>{const file=e.target.files[0];if(!file)return;const r=new FileReader();r.onload=ev=>{setHomeData(h=>({...h,images:[...h.images,{id:"i"+Date.now(),url:ev.target.result,caption:file.name.replace(/\.[^.]+$/,"")}]}));addToast("Image uploaded!");};r.readAsDataURL(file);};
  const uptFeat=(i,k,v)=>setHomeData(h=>{const f=[...h.features];f[i]={...f[i],[k]:v};return{...h,features:f};});

  return(<>
    <div className="tabs">{[{id:"notices",lbl:"📢 Notices"},{id:"home_ed",lbl:"🏠 Home"},{id:"gallery",lbl:"📸 Gallery"},{id:"map",lbl:"📍 Map"},{id:"fees_cms",lbl:"💰 Fees"},{id:"users",lbl:`👥 Users${pending.length>0?` (${pending.length})`:""}`}].map(t=><button key={t.id} className={`tab${tab===t.id?" active":""}`} onClick={()=>setTab(t.id)}>{t.lbl}</button>)}</div>

    {tab==="notices"&&<>
      <div className="cms-section">
        <div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:".95rem",color:"var(--w)",marginBottom:"14px"}}>📢 Post Notice</div>
        <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Type</label><select className="fi" value={nTag} onChange={e=>setNTag(e.target.value)}>{NOTICE_TAGS.map(t=><option key={t}>{t}</option>)}</select></div><div className="fg"><label className="fl">Date</label><input className="fi" type="datetime-local" defaultValue="2026-04-02T10:00"/></div></div>
        <div className="fg"><label className="fl">Message *</label><textarea className="fi" rows={3} value={nTxt} onChange={e=>setNTxt(e.target.value)} placeholder="Exam alert, holiday, leave update..."/></div>
        <button className="btn bp" onClick={addNotice}>📢 Post Notice</button>
      </div>
      <div className="card"><div className="ch"><span className="ct">All Notices</span></div>
        <div className="cb" style={{padding:"6px 18px"}}>{notices.map((n,i)=>{const tc=tagColor[n.tag]||"#7b9ccc";return(<div key={n.id||i} style={{display:"flex",alignItems:"flex-start",gap:"12px",padding:"11px 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}><div style={{flex:1}}><div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"4px"}}><span style={{fontSize:".62rem",fontWeight:800,textTransform:"uppercase",color:tc,background:tc+"18",padding:"2px 8px",borderRadius:"20px"}}>{n.tag}</span><span style={{fontSize:".62rem",color:"var(--t2)"}}>{n.date}</span></div><div style={{fontSize:".83rem",color:"var(--t1)"}}>{n.text}</div></div><button className="btn br2" style={{padding:"3px 9px",fontSize:".7rem",flexShrink:0}} onClick={()=>setNotices(p=>p.filter(x=>x.id!==n.id))}>Delete</button></div>);})}</div>
      </div>
    </>}

    {tab==="home_ed"&&<div className="cms-section">
      <div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:".95rem",color:"var(--w)",marginBottom:"14px"}}>🏠 Edit Home Page</div>
      <div className="fg"><label className="fl">Hero Title</label><input className="fi" value={homeData.heroTitle} onChange={e=>setHomeData(h=>({...h,heroTitle:e.target.value}))}/></div>
      <div className="fg"><label className="fl">Hero Subtitle</label><input className="fi" value={homeData.heroSubtitle} onChange={e=>setHomeData(h=>({...h,heroSubtitle:e.target.value}))}/></div>
      <div className="fg"><label className="fl">Description</label><textarea className="fi" rows={3} value={homeData.heroDesc} onChange={e=>setHomeData(h=>({...h,heroDesc:e.target.value}))}/></div>
      <div className="fr2"><div className="fg"><label className="fl">Phone</label><input className="fi" value={homeData.phone} onChange={e=>setHomeData(h=>({...h,phone:e.target.value}))}/></div><div className="fg"><label className="fl">Timings</label><input className="fi" value={homeData.timings} onChange={e=>setHomeData(h=>({...h,timings:e.target.value}))}/></div></div>
      <div style={{fontSize:".76rem",fontWeight:700,color:"var(--gold)",marginBottom:"10px",marginTop:"4px",textTransform:"uppercase"}}>Feature Cards</div>
      {homeData.features.map((f,i)=><div key={i} className="fr2" style={{marginBottom:"8px"}}><div style={{display:"flex",gap:"8px"}}><input className="fi" placeholder="Icon" value={f.icon} onChange={e=>uptFeat(i,"icon",e.target.value)} style={{width:"56px"}}/><input className="fi" placeholder="Title" value={f.title} onChange={e=>uptFeat(i,"title",e.target.value)}/></div><input className="fi" placeholder="Description" value={f.desc} onChange={e=>uptFeat(i,"desc",e.target.value)}/></div>)}
      <button className="btn bp" style={{marginTop:"12px"}} onClick={()=>addToast("Home page updated!")}>💾 Save Changes</button>
    </div>}

    {tab==="gallery"&&<>
      <div className="cms-section">
        <div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:".95rem",color:"var(--w)",marginBottom:"14px"}}>📸 Image Gallery</div>
        <div className="img-upload-zone" onClick={()=>fileRef.current?.click()}><div style={{fontSize:"1.8rem",marginBottom:"8px"}}>📁</div><div style={{fontSize:".84rem",fontWeight:600,color:"var(--gold)"}}>Upload from Device</div><div style={{fontSize:".72rem",color:"var(--t2)",marginTop:"3px"}}>JPG, PNG, WEBP supported</div><input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={addImgFile}/></div>
        <div style={{textAlign:"center",fontSize:".76rem",color:"var(--t2)",margin:"8px 0"}}>— or add image URL —</div>
        <div className="fr2" style={{marginBottom:"12px"}}><div className="fg"><label className="fl">Image URL</label><input className="fi" placeholder="https://..." value={imgUrl} onChange={e=>setImgUrl(e.target.value)}/></div><div className="fg"><label className="fl">Caption</label><input className="fi" placeholder="e.g. Our Classroom" value={imgCap} onChange={e=>setImgCap(e.target.value)}/></div></div>
        <button className="btn bp" onClick={addImgUrl}>+ Add Image</button>
      </div>
      <div className="card"><div className="ch"><span className="ct">Gallery ({homeData.images.length} images)</span></div><div className="cb"><div className="gallery">{homeData.images.map((img,i)=><div key={img.id||i} className="gimg"><img src={img.url} alt={img.caption} onError={e=>{e.target.src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&q=60";}}/><div className="gcap">{img.caption}</div><button className="gdel" onClick={()=>setHomeData(h=>({...h,images:h.images.filter(x=>x.id!==img.id)}))}>✕</button></div>)}{homeData.images.length===0&&<div style={{gridColumn:"1/-1",padding:"30px",textAlign:"center",color:"var(--t2)",fontSize:".82rem"}}>No images yet</div>}</div></div></div>
    </>}

    {tab==="map"&&<>
      <div className="cms-section">
        <div style={{fontFamily:"'Nunito',sans-serif",fontWeight:800,fontSize:".95rem",color:"var(--w)",marginBottom:"14px"}}>📍 Map Location</div>
        <div className="fg"><label className="fl">Full Address</label><input className="fi" value={homeData.mapAddress} onChange={e=>setHomeData(h=>({...h,mapAddress:e.target.value}))}/></div>
        <button className="btn bp" onClick={()=>addToast("Map updated!")}>💾 Update</button>
      </div>
      <div className="map-card"><div className="ch"><span className="ct">Live Preview</span></div><iframe className="map-frame" title="Map" src={`https://maps.google.com/maps?q=${encodeURIComponent(homeData.mapAddress)}&z=16&output=embed`} allowFullScreen loading="lazy"/></div>
    </>}

    {tab==="fees_cms"&&<div className="card"><div className="ch"><span className="ct">Fee Structure Editor</span><span className="bd bgr2">Live</span></div>
      <div className="cb"><div style={{fontSize:".76rem",color:"var(--t2)",marginBottom:"12px"}}>Changes reflect instantly in Enquiry Form & Parent Portal</div>
        <div className="tbl-wrap"><table className="tbl"><thead><tr><th>Grade</th>{ALL_SUBJECTS.map(s=><th key={s}>{s}</th>)}</tr></thead>
          <tbody>{GRADES.map(g=><tr key={g}><td style={{fontWeight:700,color:"var(--gold)"}}>{g}</td>{ALL_SUBJECTS.map(s=><td key={s}><div style={{display:"flex",alignItems:"center",gap:"3px"}}><span style={{fontSize:".72rem",color:"var(--t2)"}}>₹</span><input type="number" placeholder="—" style={{width:"72px",padding:"4px 7px",background:"rgba(255,255,255,.05)",border:"1px solid var(--bdr)",borderRadius:"7px",color:"var(--w)",fontFamily:"'DM Sans',sans-serif",fontSize:".78rem",outline:"none"}} value={feeStruct[g]?.[s]||""} onChange={e=>{const v=parseInt(e.target.value)||0;setFeeStruct(p=>{const n={...p};if(!n[g])n[g]={};if(v>0)n[g][s]=v;else delete n[g][s];return{...n};});}}/></div></td>)}</tr>)}
          </tbody></table></div>
        <button className="btn bp" style={{marginTop:"14px"}} onClick={()=>addToast("Fee structure saved & published!")}>💾 Save & Publish</button>
      </div>
    </div>}

    {tab==="users"&&<>
      {pending.length>0&&<div className="card" style={{marginBottom:"16px",border:"1px solid rgba(245,168,0,.3)"}}>
        <div className="ch" style={{background:"rgba(245,168,0,.06)"}}><span className="ct">⏳ Pending Approvals ({pending.length})</span></div>
        <div style={{padding:"0 18px"}}><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Action</th></tr></thead><tbody>{pending.map(u=><tr key={u.id} className="pending-row"><td style={{fontWeight:600}}>{u.name}</td><td><span className={`bd ${u.role==="teacher"?"bb":"bg3"}`}>{u.role}</span></td><td style={{fontSize:".78rem",color:"var(--t2)"}}>{u.email}</td><td><button className="approve-btn" onClick={()=>{setAllUsers(p=>p.map(x=>x.id===u.id?{...x,approved:true}:x));addToast("User approved!");}}>✓ Approve</button><button className="reject-btn" onClick={()=>{setAllUsers(p=>p.filter(x=>x.id!==u.id));addToast("User removed.");}}>✕ Reject</button></td></tr>)}</tbody></table></div></div>
      </div>}
      <div className="card"><div className="ch"><span className="ct">All Users ({allUsers.length})</span></div>
        <div style={{padding:"0 18px"}}><div className="tbl-wrap"><table className="tbl"><thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Status</th></tr></thead><tbody>{allUsers.map((u,i)=><tr key={u.id}><td><div className="nc"><div className={`av ${getAv(i)}`}>{ini(u.name)}</div>{u.name}</div></td><td><span className={`bd ${u.role==="admin"?"bo":u.role==="teacher"?"bb":"bg3"}`}>{u.role}</span></td><td style={{fontSize:".78rem",color:"var(--t2)"}}>{u.email}</td><td><span className={`bd ${u.approved?"bgr2":"br3"}`}>{u.approved?"Active":"Pending"}</span></td></tr>)}</tbody></table></div></div>
      </div>
    </>}
  </>);
}

/* ══════ ROOT ══════ */
export default function App(){
  const [screen,setScreen]=useState("auth");
  const [user,setUser]=useState(null);
  const [allUsers,setAllUsers]=useState(INIT_USERS);
  const [feeStruct,setFeeStruct]=useState(INIT_FEES);
  const [homeData,setHomeData]=useState(INIT_HOME);
  const [notices,setNotices]=useState(INIT_NOTICES);
  const [students,setStudents]=useState(INIT_STUDENTS);
  const [notifications,setNotifications]=useState([]);

  return(<>
    <style>{CSS}</style>
    {screen==="auth"&&<AuthPage onLogin={u=>{setUser(u);setScreen("app");}} onEnquiry={()=>setScreen("enquiry")} allUsers={allUsers} setAllUsers={setAllUsers}/>}
    {screen==="enquiry"&&<EnquiryPage onBack={()=>setScreen("auth")} feeStruct={feeStruct}/>}
    {screen==="app"&&user&&(
      user.role==="parent"
        ?<ParentApp user={user} feeStruct={feeStruct} homeData={homeData} notices={notices} students={students} notifications={notifications} onLogout={()=>{setUser(null);setScreen("auth");}}/>
        :<MainApp user={user} allUsers={allUsers} setAllUsers={setAllUsers} feeStruct={feeStruct} setFeeStruct={setFeeStruct} homeData={homeData} setHomeData={setHomeData} notices={notices} setNotices={setNotices} students={students} setStudents={setStudents} notifications={notifications} setNotifications={setNotifications} onLogout={()=>{setUser(null);setScreen("auth");}}/>
    )}
  </>);
}
