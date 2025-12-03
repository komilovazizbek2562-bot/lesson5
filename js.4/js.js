// Massivlar
//               1       2        3        4       5
// const color = ['red', 'green', 'blue', 'yellow', 'pink']
// console.log(color.length);
// console.log(color[1]);

// Pop === massivni oxirgi elementini o'chiradi
// Push === massivni oxiriga element qo'shadi
// shift === massivni boshidan element o'chiradi
// Unshift === massivni boshiga element qo'shadi 

// console.log(color.pop());
// console.log(color);

// console.log(color.push ('white'));
// console.log(color);

// console.log(color.shift());
// console.log(color);

// console.log(color.unshift('orange'));
// console.log(color);

// const color = ['red', 'green', 'blue', 'yellow', 'pink']
// Iteratsiya

// 1-usul
// for(let i=0; i<color,length; i++){
//     console.log(color[i]);
// }

// 2-usul 
// for(let rang of color){
//     console.log(rang);
// }
  
// 3-usul
// color.forEach(function(item, index, arr) {
//     console.log('${item}');
// });




// const calc = (a, b, s) => {
//    switch (s){
//     case '+': return a + b
//     case '-': return a - b
//     case '/': return a / b
//     case '*': return a * b
//     default: "Notogri aperator"
//    }
// }
// console.log(calc(10, 5,'+'));

// console.log(calc(2, 5,'-'));

// console.log(calc(10, 5,'/'));

// console.log(calc(10, 5,'*'));


// const person = {
//     lastname: 'Aziz',
//     age: 23,
//     hobbi: {
//         sport : "Fotball",
//         music : "retrazizo"
//     }
// }


// a = prompt("Ismingiz nima?")
// b = prompt("Necha yoshsiz?")

// d = alert(`Bu ${a}, va siz${2025 - b} yoshsiz`)

//  Повторение

// const color = ['red', 'blue', 'green', 'yellow', 'violet']



// for(let colour in color) {
//     console.log(Color is - ${color});
    
// }

// const Калкульятор = (a, b, s) => {
//     switch(s){
//         case '+': return a+b;
//         case '-': return a-b;
//         case '*': return a*b;
//         case '/': return a/b;

//         default: return 'Неправильный ввод.'
//     }
// }
// console.log(Калкульятор(4, 5, '1'));
// console.log(Калкульятор(4, 5, '-'));
// console.log(Калкульятор(4, 5, '*'));
// console.log(Калкульятор(4, 5, '/'));


// const Персона = {
//     Фамилия : "Степанов",
//     Имя : "Артём",
//     Возраст : "24",
//     Хобби : {
//         Спорт : "Футбол",
//         Музыка : "Рок"
//     }
// }


// a = prompt("Как вас зовут?")
// b = prompt("Ваша фамилия?")
// c = +prompt("Какого вы года рождения?")

// d = alert(Вы ${b} ${a}, и вам ${2025 - c} лет.)

let Сумма = 0

function Магазин(){
    a = prompt("Добро пожаловать в магазин! Будете брать пиво?")
    b = prompt("Будете брать водку?")
    c = prompt("Будете брать вино?")
    d = prompt("Будете брать хлеб?")
    e = prompt("Будете брать готовое оливье?")

    if (a === "да"){
        Сумма += 15000
    } else if(b === "да"){
        Сумма += 35000
    } else if(c === "да"){
        Сумма += 30000
    } else if(d === "да"){
        Сумма += 2500
    } else if(e === "да"){
        Сумма += 25000
    } 
    alert("Вы потратили" ${Сумма} сум!)
}

Магазин()
