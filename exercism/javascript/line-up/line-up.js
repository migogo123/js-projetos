//
// This is only a SKELETON file for the 'Line Up' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const format = (nome,numero) => {
  let digito;
  let sufixo="";
  if (numero%100>=11 && numero%100<=13)digito=numero%100;
  else if (numero>10)digito=numero%10;
  else digito=numero;
  switch(digito){
    case 1:
      sufixo="st";
      break;
    case 2:
      sufixo="nd";
      break;
    case 3:
      sufixo="rd";
      break;
    case 11:case 12: case 13: default:sufixo="th";
  }
  return nome+', you are the '+numero+sufixo+' customer we serve today. Thank you!' 
};
