const phones=[
    {name:'samsung',price:18000,camera:'12mp',color:'black'},
    {name:'Xiaomi',price:25000,camera:'12mp',color:'black'},
    {name:'Oppo',price:26000,camera:'12mp',color:'black'},
    {name:'Iphone',price:23000,camera:'12mp',color:'black'},
    {name:'Walton',price:21000,camera:'12mp',color:'black'},
]

function getChepestPhone(phones){
    let min=phones[0];
   for(const phone of phones){
    if(phone.price < min.price ){
        min=phone;
    }
   }
return min;
}

const cheap=getChepestPhone(phones);
// console.log(cheap)