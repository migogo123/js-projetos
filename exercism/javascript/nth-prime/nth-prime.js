//
// This is only a SKELETON file for the 'Nth Prime' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export function isPrime(number){
  if(number===0 || number===1)return false;
  for(let i=2;i<number;i++){
    if(number%i===0)return false;
  }
  return true;
}

export function prime(number){
  let z=0;
  let i=0;
  if(number===0)throw new Error('there is no zeroth prime');
  while(z<number){
    if(isPrime(i))z++;
    i++;
  }
  return i-1;
  };
