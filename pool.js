const pc=document.getElementById("poolCanvas"),px=pc.getContext("2d");let balls=[],aim=null,mouse=null,poolScore=0;
function resetPool(){balls=[{x:160,y:195,vx:0,vy:0,r:10,color:"#fff",cue:true}];let colors=["#facc15","#2563eb","#dc2626","#7c3aed","#f97316","#16a34a","#7f1d1d"];for(let i=0;i<7;i++)balls.push({x:440+(i%3)*21,y:155+Math.floor(i/3)*22,vx:0,vy:0,r:10,color:colors[i]});poolScore=0;setScore(0);drawPool();}
function drawPool(){px.fillStyle="#075b3b";px.fillRect(0,0,700,390);px.strokeStyle="#8b5a2b";px.lineWidth=22;px.strokeRect(11,11,678,368);[[22,22],[350,22],[678,22],[22,368],[350,368],[678,368]].forEach(([x,y])=>{px.fillStyle="#111";px.beginPath();px.arc(x,y,17,0,7);px.fill();});
 balls.forEach(b=>{px.beginPath();px.fillStyle=b.color;px.arc(b.x,b.y,b.r,0,7);px.fill();px.strokeStyle="#eee";px.stroke();});
 if(aim&&mouse){px.strokeStyle="#fff";px.lineWidth=2;px.beginPath();px.moveTo(balls[0].x,balls[0].y);px.lineTo(balls[0].x+(aim.x-mouse.x),balls[0].y+(aim.y-mouse.y));px.stroke();}
}
function poolFrame(){let moving=false;balls.forEach(b=>{b.x+=b.vx;b.y+=b.vy;b.vx*=.985;b.vy*=.985;if(Math.abs(b.vx)+Math.abs(b.vy)>.12)moving=true;if(b.x<34||b.x>666)b.vx*=-.9;if(b.y<34||b.y>356)b.vy*=-.9;});
 for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){let a=balls[i],b=balls[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d&&d<a.r+b.r){let nx=(b.x-a.x)/d,ny=(b.y-a.y)/d,v=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(v>0){a.vx-=v*nx;b.vx+=v*nx;a.vy-=v*ny;b.vy+=v*ny;}}}
 balls=balls.filter((b,i)=>{let pocket=[[22,22],[350,22],[678,22],[22,368],[350,368],[678,368]].some(([x,y])=>Math.hypot(b.x-x,b.y-y)<20);if(pocket&&!b.cue){poolScore+=10;setScore(poolScore);return false;}if(pocket&&b.cue){b.x=160;b.y=195;b.vx=b.vy=0;}return true;});
 drawPool();if(moving)requestAnimationFrame(poolFrame);
}
pc.addEventListener("pointerdown",e=>{let r=pc.getBoundingClientRect();mouse={x:(e.clientX-r.left)*pc.width/r.width,y:(e.clientY-r.top)*pc.height/r.height};aim={...mouse};});
pc.addEventListener("pointermove",e=>{if(!aim)return;let r=pc.getBoundingClientRect();mouse={x:(e.clientX-r.left)*pc.width/r.width,y:(e.clientY-r.top)*pc.height/r.height};drawPool();});
pc.addEventListener("pointerup",()=>{if(!aim)return;let b=balls[0];b.vx=(aim.x-mouse.x)*.12;b.vy=(aim.y-mouse.y)*.12;aim=mouse=null;requestAnimationFrame(poolFrame);});
resetPool();
