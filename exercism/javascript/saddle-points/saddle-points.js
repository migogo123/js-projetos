//
// This is only a SKELETON file for the 'Saddle Points' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const saddlePoints = matrix => {
  
  let res=[];
  for(let row=0;row<matrix.length;row++){
    
    let maxCol=Math.max(...matrix[row]);
    
    for(let col=0;col<matrix[0].length;col++){
      let rows=matrix.map(arr=>arr[col]);
      let minRow=Math.min(...rows);
      if(minRow===maxCol)res.push({row: row+1 , column: col+1});
    }
  }
  return res;
};

