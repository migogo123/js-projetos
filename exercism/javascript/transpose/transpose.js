//
// This is only a SKELETON file for the 'Transpose' exercise. It's been provided as a
// convenience to get you started writing code faster.
//@ts-check

export const transpose = lista => {
  let res=[];
  if (lista.length===0)return [];

  let maxL= lista[lista.length-1].length;
  
  for(let i=lista.length-1;i>=0;i--){
    if(lista[i].length<maxL)res.unshift(lista[i].padEnd(maxL,' '));
    else{
      maxL=lista[i].length;
      res.unshift(lista[i]);
    }
  }

  let resolucao=Array(maxL).fill('');
  for(let element of res){
    for(let i=0;i<element.length;i++){
      resolucao[i]+=element[i];
    }
  }
  return resolucao;
};
