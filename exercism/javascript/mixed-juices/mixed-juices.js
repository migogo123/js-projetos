// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  switch(name){
    case "Pure Strawberry Joy" : return 0.5;
    case "Energizer": case "Green Garden": return 1.5;
    case "Tropical Island": return 3;
    case "All or Nothing": return 5;
    default: return 2.5;

  };
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let total=0;
  let res=0;
  while (wedgesNeeded>total &&res<limes.length){
    switch(limes[res]){
      case "small":total+=6;break;
      case "medium":total+=8;break;
      case "large": total+=10;break;
    }
    res++;
  }
  return res;
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  const tam=orders.length;
  do{
    timeLeft-=timeToMixJuice(orders[0]);
    orders.shift();
  }while(timeToMixJuice(orders[0])<=timeLeft && orders.length>0);
  if(timeLeft>0)orders.shift();
  return orders;
}
