//
// This is only a SKELETON file for the 'Rotational Cipher' exercise. It's been provided as a
// convenience to get you started writing code faster.
//@ts-check

export const rotate = (frase,numero) => {
  let res='';
  for(let i=0; i<frase.length;i++){
    const char=frase[i];
    if(char.match(/[a-z]/)!==null){
      let d=char.charCodeAt(0)+numero;
      while(d>'z'.charCodeAt(0))d-=26;
      res+=String.fromCharCode(d);
    }
    else if(char.match(/[A-Z]/)!==null){
      let d=char.charCodeAt(0)+numero;
      while(d>'Z'.charCodeAt(0))d-=26;
      res+=String.fromCharCode(d);
    }
    else res+=char;
  }
  return res;
};
