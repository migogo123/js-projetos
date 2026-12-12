export function dayRate(dias){
  return dias*=8;
}

export function daysInBudget(budget,taxa){
  const dias=budget/taxa/dayRate(1);
  return Math.floor(dias);
}

export function priceWithMonthlyDiscount(taxa,diasF,desconto){
  const resto=diasF%22;
  const mes=(diasF-resto)/22;
  const custoDia=dayRate(taxa);
  const custoMes=custoDia*mes*22*(1-desconto);
  const custoResto=custoDia*resto

  return Math.ceil(custoResto+custoMes);
}