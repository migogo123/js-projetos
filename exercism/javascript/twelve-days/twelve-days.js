//
// This is only a SKELETON file for the 'Twelve Days' exercise. It's been provided as a
// convenience to get you started writing code faster.
//@ts-check


export const tipo=(number) =>{
  switch(number){
      case 1:return 'a Partridge in a Pear Tree';
      case 2:return 'two Turtle Doves';
      case 3:return 'three French Hens';
      case 4:return 'four Calling Birds';
      case 5:return 'five Gold Rings';
      case 6:return 'six Geese-a-Laying';
      case 7:return 'seven Swans-a-Swimming';
      case 8:return 'eight Maids-a-Milking';
      case 9:return 'nine Ladies Dancing';
      case 10:return 'ten Lords-a-Leaping';
      case 11:return 'eleven Pipers Piping';
      case 12:return 'twelve Drummers Drumming';
      default: return '';
    };
};

export const traducao=(number) =>{
  switch(number){
      case 1:return 'first';
      case 2:return 'second';
      case 3:return 'third';
      case 4:return 'fourth';
      case 5:return 'fifth';
      case 6:return 'sixth';
      case 7:return 'seventh';
      case 8:return 'eighth';
      case 9:return 'ninth';
      case 10:return 'tenth';
      case 11:return 'eleventh';
      case 12:return 'twelfth';
      default: return '';
    };
};

export const recite = (inicio,fim=inicio) => {
  const lines=[];
  for(let number=inicio;number<=fim;number++){
    let res='On the '+traducao(number)+' day of Christmas my true love gave to me: ';
    
    if(number===1){
      res+=tipo(number)+'.\n';
    }

    else{for(let i=number;i>0;i--){
      if (i===1)res+='and ' +tipo(i)+'.\n';
      else res+=tipo(i)+', ';
    }
  }
    lines.push(res);
  }
  return lines.join('\n');
  
};
