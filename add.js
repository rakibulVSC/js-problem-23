const heights2 = [167, 190, 120, 165, 137];

function findLowest(number){
  let low=number[0];
    for(const hieght of number){
          
        if(hieght < low){
          low=hieght;
           
        }
    }
      return low; 
    
}
const low=findLowest(heights2);
// const low=Math.min(...heights2)
console.log(low)