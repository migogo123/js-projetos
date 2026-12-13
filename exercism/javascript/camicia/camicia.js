//
// This is only a SKELETON file for the 'Camicia' exercise. It's been provided as a
// convenience to get you started writing code faster.
//


export function event(card){
  switch(card){
    case "J":return 1;
    case "Q":return 2;
    case "K":return 3;
    case "A":return 4;
    default: return 0;
  };
}

export function vaza(player,stack){
  for(let i=0;i<stack.length;i++)player.push(stack[i]);
  stack.length=0;
};

export function saveRound(playerA,playerB,starter){
  let roundA='';
  let roundB='';
  for(let i=0;i<playerA.length;i++) if(event(playerA[i])!==0)roundA+=playerA[i];else roundA+='*';
  for(let i=0;i<playerB.length;i++) if(event(playerB[i])!==0)roundB+=playerB[i];else roundB+='*';
  const ronda=roundA + ',' + roundB+','+starter;
  return ronda;
}

export function round(playerA,playerB,stack,first){

  let cartas=0;
  let second=first===playerA?playerB:playerA;

  do{
    if(first.length===0){vaza(second,stack);first=second;break;}
    let carta=first[0];
    if (event(carta)===0){
      stack.push(first.shift());
      let tmp=first;
      first=second;
      second=tmp;
      cartas++;
      continue;
    }
    stack.push(first.shift());
    cartas++;
    let flag=true;
    for(let i=0;i<event(carta);i++){
      if(second.length===0){vaza(first,stack);flag=false;break;}
      if(event(second[0])===0){stack.push(second.shift());cartas++;}
      else{let tmp=first;first=second;second=tmp;flag=false;break;}
    };
    if (flag===true){
      vaza(first,stack);
    }


  }while (stack.length!==0);
  
  return [cartas,first];
}

export const simulateGame = (playerA, playerB) => {
  let stack=[];
  let cards=0;
  let status;
  let tricks=0;
  let rondas=[];
  let starter=playerA;
  let ronda=saveRound(playerA,playerB,"A");
  rondas.push(ronda);

  let rounded=round(playerA,playerB,stack,starter);
  cards+=rounded[0];
  tricks++;
  starter=rounded[1]===playerA?"A":"B";
  ronda=saveRound(playerA,playerB,starter);
  rondas.push(ronda);

  while(true){
    if(playerA.length===0 || playerB.length===0){status='finished';break;}

    rounded=round(playerA,playerB,stack,rounded[1]);
    tricks++;
    cards+=rounded[0];
    starter=rounded[1]===playerA?"A":"B";

    let ronda=saveRound(playerA,playerB,starter);
    if (rondas.includes(ronda)) {status='loop';break;}
    rondas.push(ronda);
  }

  return {cards,status,tricks};
};
