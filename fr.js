


function calculateElectronicsBudget(laptopCount,tabletCount,mobileCount){
  const laptopPrice = 35000;
  const tabletPrice = 15000;
  const mobilePrice = 20000;

  const total=(laptopCount*laptopPrice)+
               (tabletCount*tabletPrice)+
               (mobileCount*mobilePrice);
    return total;           

}
const totalbudget=calculateElectronicsBudget(1,1,3)
// console.log(totalbudget)


const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function smalel (names){
    let lowame=names[0];
   for(const name of names){
    if(name.length<lowame.length){
        lowame=name
    }
  
   }
   return lowame;
}
const small=smalel(heights2)
console.log(small)