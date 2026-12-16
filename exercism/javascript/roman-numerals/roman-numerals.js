//
// This is only a SKELETON file for the 'Roman Numerals' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const toRoman = numero => {
  const dic=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];

  let res='';
  
    for( const [valor,caracter] of dic){
      while(numero>=valor){numero-=valor;res+=caracter;}
    }
  
  return res;
};
