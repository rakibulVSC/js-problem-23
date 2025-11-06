const heights=[65,68,56,54];
function findLowerNumber(number){
    let lowNumber=heights[0];
    for(const height of heights ){
        
        if(lowNumber>height){
            lowNumber=height;
        }
    }
    return lowNumber;
}
const lower=findLowerNumber(heights);
// console.log(lower)







const lowerName = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

function getSmallestName(number){
    let shortName=number[0];
    for(const name of number){
        if(name.length<shortName.length){
           shortName=name;
            
        }
    }
     return shortName;
}


const smallName=getSmallestName(lowerName);
console.log(smallName)