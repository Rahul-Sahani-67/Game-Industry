const dc=document.getElementById("driveCanvas"),dx=dc.getContext("2d");let carX=190,traffic=[],running=false,dist=0,last=0,keys={};
document.addEventListener("keydown",e=>{keys[e.key.toLowerCase()]=true});document.addEventListener("keyup",e=>{keys[e.key.toLowerCase()]=false});
function startDriving(){carX=190;traffic=[];dist=0;running=true;last=0;setScore(0);requestAnimationFrame(driveLoop);}
function driveLoop(ts){if(!running)return;let dt=Math.min((ts-last)/16||1,2);last=ts;dist+=dt;document.getElementById("distance").textContent=Math.floor(dist);
 if(keys.arrowleft||keys.a)carX-=5*dt;if(keys.arrowright||keys.d)carX+=5*dt;carX=Math.max(105,Math.min(285,carX));
 if(Math.random()<.025*dt)traffic.push({x:110+Math.floor(Math.random()*3)*90,y:-70});
 traffic.forEach(t=>t.y+=4*dt);traffic=traffic.filter(t=>t.y<600);
 dx.fillStyle="#202b38";dx.fillRect(0,0,420,560);dx.fillStyle="#64748b";dx.fillRect(85,0,250,560);
 dx.strokeStyle="#fff";dx.lineWidth=5;dx.setLineDash([28,22]);dx.lineDashOffset=-(dist*3)%50;dx.beginPath();dx.moveTo(168,0);dx.lineTo(168,560);dx.moveTo(252,0);dx.lineTo(252,560);dx.stroke();dx.setLineDash([]);
 drawCar(carX,455,"#36c5f0");traffic.forEach(t=>drawCar(t.x,t.y,"#f97316"));
 if(traffic.some(t=>Math.abs(t.x-carX)<38&&Math.abs(t.y-455)<65)){running=false;setMessage("Crash! Distance: "+Math.floor(dist)+" m. Save your score.");setScore(Math.floor(dist));return;}
 requestAnimationFrame(driveLoop);
}
function drawCar(x,y,color){dx.fillStyle=color;dx.fillRect(x,y,34,62);dx.fillStyle="#172033";dx.fillRect(x+5,y+9,24,15);dx.fillRect(x+5,y+39,24,13);}
