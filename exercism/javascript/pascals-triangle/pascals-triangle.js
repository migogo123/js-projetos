//
// This is only a SKELETON file for the 'Pascals Triangle' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const rows = (rows) => {
  var res=[];
  for(let row=0;row<rows;row++){
    let teste=[];
      for(let i=0;i<=row;i++){
        if(i===0 || i===row){teste[i]=1;continue;};
        teste[i]=res[row-1][i-1]+res[row-1][i];
      }
      res[row]=teste;
  }
  return res;
};
