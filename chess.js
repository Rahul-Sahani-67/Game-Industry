const chess = new Chess();
const boardEl=document.getElementById("chessBoard");
const symbols={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚"};
let selected=null,chessScore=0;
function drawChess(){
 boardEl.innerHTML="";
 const rows=chess.board();
 rows.forEach((row,r)=>row.forEach((piece,c)=>{
  const sq="abcdefgh"[c]+(8-r),b=document.createElement("button");
  b.className="chess-square "+((r+c)%2?"dark":"light");
  if(selected===sq)b.classList.add("selected");
  if(piece){b.textContent=symbols[piece.type];b.classList.add(piece.color==="w"?"white-piece":"black-piece");}
  b.addEventListener("click",()=>clickSquare(sq));boardEl.appendChild(b);
 }));
 document.getElementById("chessStatus").textContent=chess.game_over()?(chess.in_checkmate()?"Checkmate! "+(chess.turn()==="w"?"Black":"White")+" wins.":"Game drawn."):(chess.turn()==="w"?"White":"Black")+" to move"+(chess.in_check()?" · Check":"")+".";
}
function clickSquare(sq){
 if(selected){let move=chess.move({from:selected,to:sq,promotion:"q"});if(move){if(move.color==="w"){chessScore+=1;setScore(chessScore);}selected=null;drawChess();return;}}
 const p=chess.get(sq);selected=p&&p.color===chess.turn()?sq:null;drawChess();
}
function undoChess(){chess.undo();drawChess();}
function resetChess(){chess.reset();selected=null;chessScore=0;setScore(0);drawChess();}
drawChess();
