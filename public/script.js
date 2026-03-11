const d=document, f=d.getElementById('f'), sd=d.getElementById('sd'), ed=d.getElementById('ed');
const load=async()=>{
  const r=await fetch('/leave-history');
  const data=await r.json();
  d.getElementById('th').innerHTML='<tr><th>ID</th><th>Type</th><th>Start</th><th>End</th><th>Reason</th><th>Status</th></tr>'+
  data.map(i=>`<tr><td>${i.facultyId}</td><td>${i.leaveType}</td><td>${i.startDate}</td><td>${i.endDate}</td><td>${i.reason}</td><td style="color:${i.status==='Pending'?'orange':'black'};font-weight:bold">${i.status}</td></tr>`).join('');
};
const c=()=>{
  if(sd.value&&ed.value){
    const s=new Date(sd.value), e=new Date(ed.value);
    if(e>=s) d.getElementById('td').innerText=`Total Leave Days: ${Math.ceil((e-s)/86400000)}`;
    else d.getElementById('td').innerText='End Date must be >= Start Date';
  }
};
sd.onchange=c; ed.onchange=c;
f.onsubmit=async e=>{
  e.preventDefault();
  if(new Date(ed.value)<new Date(sd.value)) return alert('End Date must be >= Start Date');
  await fetch('/apply-leave',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({facultyId:d.getElementById('fid').value, leaveType:d.querySelector('input[name="lt"]:checked').value,startDate:sd.value,endDate:ed.value,reason:d.getElementById('r').value})
  });
  f.reset();
  d.getElementById('td').innerText='';
  load();
};
load();
