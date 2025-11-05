const products=[
    {name:'shampo',price:300,quantity:2},
    {name:'chiruni',price:20,quantity:3},
    {name:'shirt',price:700 ,quantity:5},
    {name:'pant',price:1200 ,quantity:2},

]

function cartTotal(products){
    let total=0;
    for(const product of products){
        const thisItemCost=product.price*product.quantity;
        total=total+thisItemCost;
    }
    return total;
}

const shopCoast=cartTotal(products);
// console.log(shopCoast)


function discount(quantity){
    if(quantity<=100){
        const total=quantity*100;
    }
    else if(quantity <=200){
        const total=quantity*90;
        return total;
    }
    else{
        const total=quantity*70;
        return total;
    }
}
const discountPrice=discount(201)
console.log(discountPrice)
