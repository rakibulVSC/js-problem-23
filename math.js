const height=[65,68,56,54];

function getMax(number){
let max=number[0];
for(const num of number){
   
   if(num>max){
    max=num;
   }

}
return max;
}
const max =getMax(height);
// console.log('max value is',max)


function woodCalculator(chairQuantity,tableQuantity,bedQuantity){
    const perChairWood=3;
    const pertableWood=10;
    const perBedWood=55;

    const allChairWood=chairQuantity*perChairWood;
    const allTableWood=tableQuantity*pertableWood;
    const allBedWood=bedQuantity*perBedWood;

    const totalWood=allChairWood+allTableWood+allBedWood;

    return totalWood;
}

const wood=woodCalculator(1,5,2)
// console.log(wood)

const prices=[2000,16000,58000,36000,4500,69000];

function getMin(number){
  let min=number[0];  
    for( const num of number){
        if(min> num){
            min=num;
        }
    }
    return min;
}
const mine=getMin(prices);
// console.log(mine)