const product=[
    {name:'shampo',price:300},
    {name:'chiruni',price:20},
    {name:'shirt',price:700},
    {name:'pant',price:1200},

]

function getShopinngTotal(product){
 let total=0 ;
for(const produc of product){
total=total+produc.price;
}
return total;
}
const total=getShopinngTotal(product);
// console.log(total);


