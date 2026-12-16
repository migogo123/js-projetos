//
// This is only a SKELETON file for the 'ISBN Verifier' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const isValid = string => {
  let total=0;
  let indice=10;
  for(let i of string){
    if(i.match(/[0-9]/)){total+=Number(i)*indice;indice--;continue;}
    if(i!== '-' && i!=='X')return false;
  }
  if(string[string.length-1]==='X'){total+=10;indice--;}
  return total%11===0 && indice===0;
};
