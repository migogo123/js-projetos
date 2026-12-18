/// <reference path="./global.d.ts" />
// @ts-check

/**
 * Implement the functions needed to solve the exercise here.
 * Do not forget to export them so they are available for the
 * tests. Here an example of the syntax as reminder:
 *
 * export function yourFunction(...) {
 *   ...
 * }
 */
export function cookingStatus(time=-1){
    if(time===-1)return 'You forgot to set the timer.';
    if(!time)return 'Lasagna is done.';
    return 'Not done, please wait.';
}

export function preparationTime(camadas,time=2){
    return camadas.length*time;
}

export function quantities(camadas){
    let res={
        noodles:0,
        sauce:0,
    }

    for( let camada of camadas){
        if(camada==='noodles')res.noodles+=50;
        if(camada==='sauce')res.sauce+=0.2;
    }
    return res;
}
export function addSecretIngredient(friend,mine){
    mine.push(friend[friend.length-1]);
}

export function scaleRecipe(recipe,portions){
    let scale=portions/2;
    let res=structuredClone(recipe);

    for(let ingredient in res){
        res[ingredient]*=scale;
    }
    return res;
}
