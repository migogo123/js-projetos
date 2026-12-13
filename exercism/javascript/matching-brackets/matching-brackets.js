//
// This is only a SKELETON file for the 'Matching Brackets' exercise. It's been provided as a
// convenience to get you started writing code faster.
//@ts-check

/**
 * 
 * @param {string} conj 
 * @returns {boolean}
 */
export const isPaired = (conj) => {
  let stack=[];
  for(let i=0;i<conj.length;i++){
    if(conj[i]==='[')stack.push(conj[i]);
    if(conj[i]==='{')stack.push(conj[i]);
    if(conj[i]==='(')stack.push(conj[i]);
    if(conj[i]===']')if(stack.pop()!=='[')return false;
    if(conj[i]==='}')if(stack.pop()!=='{')return false;
    if(conj[i]===')')if(stack.pop()!=='(')return false;
  }
  if(stack.length!==0)return false;
  return true;
};
