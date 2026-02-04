var prices = [100, 200, 300, 400];

console.log("duyệt bằng for...of ( giá trị ):");
for (var price of prices){
    console.log(price);
}

console.log("duyệt bằng for...in ( index): ");
for (var index in prices) {
    console.log(index);
}

var sum = 0;

for (var i=0; i < prices.length; i++){
    if( i%2 === 0 ){
        sum += parseInt(prices[i]);
    }
}

console.log (" Tổng các phần tử ở vị trí index chẵn:", sum);