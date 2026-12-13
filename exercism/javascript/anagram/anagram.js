//
// This is only a SKELETON file for the 'Anagram' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export function data(palavra){
  let arr = Array.from({length: 26},()=>0);
  for(let i=0;i<palavra.length;i++){arr[palavra[i].toLowerCase().charCodeAt(0)-'a'.charCodeAt(0)]+=1}
  return arr;
}

export const findAnagrams = (palavra,testes) => {
  let res=[];

  for(let i=0;i<testes.length;i++){
    if (testes[i].toLowerCase()===palavra.toLowerCase())continue;
    if (data(palavra).join()===data(testes[i]).join())res.push(testes[i]);
  }
  return res;
};
