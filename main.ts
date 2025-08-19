// //1-misol
// interface Typelari  {
//     name:string,
//     age:number,
//     region:string,
//     hobby:string
// }
// let userlar:Typelari[] = [
//     {
//         name:"Muslima",
//         age:16,
//         region:"Tashkent",
//         hobby:"sleep"
//     },
//     {
//         name:"Laylo",
//         age:16,
//         region:"Tashkent",
//         hobby:"sleep"
//     },
//     {
//         name:"Nigora",
//         age:19,
//         region:"Tashkent",
//         hobby:"sleep"
//     },
// ]

// function qanaqadirFn(value:"name" | "age"):Typelari[]{
//     if(value == "name"){
//         return  userlar.sort((a:Typelari, b:Typelari) => a.name.localeCompare(b.name))
//     }
//     else{
//         return  userlar.sort((a:Typelari, b:Typelari) => a.age - b.age)
//     }
// }

// let res = qanaqadirFn("age")
// console.log(res);


// //2-misol 
// interface Typelari  {
//     id:number,
//     name:string | null
// }

// let UsersSize:number = Number(prompt("Size kiriting"))
// let users:Array<Typelari> = []

// function fn(){
//     for(let i = 0; i < UsersSize; i++){
//         let UsersName:string | null = prompt("Ism kiriting")
//         const data:Typelari = {id:users.length, name:UsersName}
//         users.push(data)
//     }
//     return users
// }
// let res = fn()
// console.log(res);


// //3-misol
// interface usersType {
//     name:string,
//     purchases: number[]
// }
// const users:usersType[] = [
//     {name:"Ali", purchases: [12000, 35000, 27000]},
//     {name:"Vali", purchases: [5000, 7000]},
//     {name:"Sami", purchases: [15000, 20000, 5000, 10000]}
// ]

// function fn(){
//     let maxPurchases = 0
//     users[0]?.purchases.map((item) => (maxPurchases += item))
//     for(let user of users){
//         let max = 0
//         user.purchases.map(item => max += item)
//     if(max > maxPurchases){
//         maxPurchases = max
//     }
//     }
//     const findMaxPurchases = users.find((item) => {
//         let total = 0

//         item.purchases.map((item) => (total += item))
//         if(total = maxPurchases){
//             return item
//         }
//     })
//     console.log(findMaxPurchases);
// }
// fn()


// _________________________________UY ISHI_________________________________

// _______1 VAZIFA________
// // 1-misol
// for (let i = 0; i <= 10; i++) {
//   console.log(i);
// }


// //2-misol
// for (let i = 0; i <= 50; i++) {
//    if(i % 2 == 0){
//     console.log(i);
//    } 
// }

// //3-misol
// for (let i = 0; i <= 20; i++) {
//    if(i % 2 !== 0){
//     console.log(i);
//    } 
// }

// //4-misol
// let yigindi:number = 0
// for (let i = 0; i <= 50; i++) {
//    if(i % 2 == 0){
//     yigindi += i
//    } 
// }
// console.log(yigindi);

// //4-misol QO'SHIMCHA
// let yigindi:number = 0
// for (let i = 0; i <= 50; i++) {
//    if(i % 2 !== 0){
//     yigindi += i
//    } 
// }
// console.log(yigindi);


// //5-misol
// let son:number | undefined = Number(prompt("Ixtiyoriy son kiriting"))

// for(let i = 1; i <= son; i++){
//     if(i % 3 == 0){
//         console.log(i);
//     }
// }

// //6-misol
// let son:number | undefined = Number(prompt("Ixtiyoriy son kiriting"))

// let qoldiqsizlarMiqdori:number = 0
// for(let i = 1; i <= son; i++){
//     if(i % 5 == 0){
//     qoldiqsizlarMiqdori ++
//     }
// }

// console.log(qoldiqsizlarMiqdori);

// //7-misol
// let arr:number[] = [23, 12, 43, 12, 66, 23, 98, 1]

// for(let i = 0; i < arr.length; i++) {
//   console.log(i);
// }

// //8-misol
// let arr:number[] = [23, 12, 43, 12, 66, 23, 98, 1]

// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i])
// }

// //9-misol
// let arr:number[] = [23, 12, 43, 12, 66, 23, 98, 1];

// let yigindi:number = 0;

// for (let i = 0; i < arr.length; i++) {
//   yigindi += arr[i]; 
// }

// console.log(yigindi);


// //10-misol
// let arr:number[] = [23, 12, 43, 12, 66, 23, 98, 1];

// console.log(arr.length);

// //11-misol
// let ism:string | null = prompt("Ism kiriting")

// let berilganIsm:string[] = ["Jasur", "Behruz", "Bahodir", "Jamshid", "Axror"]

// let ismTopish:string | undefined = berilganIsm.find(
//   item => item.toLowerCase() === ism?.toLowerCase()
// )

// if (ismTopish) {
//   console.log("Ism bor");
// } 
// else {
//   console.log("Ism yo'q");
// }


// //12-misol
// let sonlar:number[] = [1, 2, 3, 4, 5, 6, 7, 8]

// for(let i = 1; i < sonlar.length; i++){
//     if(i % 2 == 0){
//         console.log(i);
//     }
// }

// //13-misol
// let sonlar:number[] = [1, 2, 3, 4, 5, 6, 7, 8]
// let juftYigindi:number = 0
// let toqYigindi:number = 0

// for(let i = 1; i < sonlar.length; i++){
//     if(i % 2 == 0){
//         juftYigindi += i
//     }
//     else{
//         toqYigindi += i
//     }
// }
// console.log("Juftlar yig'indisi", juftYigindi);
// console.log("Toqlar yig'indisi", toqYigindi);

// //14-misol
// let sonlar:number[] = [1, 2, 3, 4, 5, 6, 7, 8]

// let natija:number = sonlar.findIndex(index => index == 6)
// console.log(natija);

// //15-misol
// let manfiySon:number[] = [-1, -2, -3, -4, -5, -6, -7]

// for(let i = 0; i < manfiySon.length; i++){
//     let natija = Math.abs(manfiySon[i]!)
//     console.log(natija);
    
// }



//___________VAZIFA 2___________
// //1-misol
// interface Types {
//   id: number,
//   name: string,
//   salary: number,
//   department: string
// }

// const employees:Types[] = [
//   { id: 1, name: "Ali", salary: 1200, department: "IT" },
//   { id: 2, name: "Vali", salary: 900, department: "HR" },
//   { id: 3, name: "Sami", salary: 1500, department: "IT" }
// ]

// const itEmployees = employees.filter(item => item.department === "IT")
// console.log("ITchilar:", itEmployees)

// const sorted = [...employees].sort((a, b) => b.salary - a.salary)
// const maxSalary = sorted[0];
// console.log("Eng katta maosh oluvchi:", maxSalary)

// //2-misol
// interface Product {
//   id: number,
//   name: string,
//   price: number,
//   stock: number
// }

// const products:Product[] = [
//   { id: 1, name: "Laptop", price: 500, stock: 10 },
//   { id: 2, name: "Phone", price: 300, stock: 3 },
//   { id: 3, name: "Tablet", price: 200, stock: 0 }
// ];

// let stock = products.filter(item => item.stock < 5);
// console.log("Stock < 5 lar:", stock);

// let yigindi = products.map(item => item.price * item.stock);

// let jami = 0;
// yigindi.filter(item => {  
//   jami += item
// });

// console.log("Umumiy qiymat:", jami);


//3-misol
// interface Types {
//   id: number;
//   name: string;
//   grades: number[];
// }

// const students: Types[] = [
//   { id: 1, name: "Sobir", grades: [90, 85, 88] },
//   { id: 2, name: "Dilshod", grades: [70, 75, 80] },
//   { id: 3, name: "Madina", grades: [95, 92, 90] }
// ];

// const withAverage = students.map(student => {
//   let sum = 0;
//   student.grades.map(grade => sum += grade) 
//   const avg = Math.ceil(sum / student.grades.length)
//   return { ...student, average: avg };
// });

// console.log("O'rtacha ball:", withAverage);

// const maxAverage = Math.max(...withAverage.map(item => item.average));
// const bestStudent = withAverage.find(item => item.average === maxAverage);

// console.log("Eng baland balli oquvchi:", bestStudent);


// //4-misol
// interface Car {
//   id: number,
//   brand: string,
//   year: number,
//   mileage: number
// }

// const cars: Car[] = [
//   { id: 1, brand: "Toyota", year: 2018, mileage: 40000 },
//   { id: 2, brand: "BMW",  year: 2012, mileage: 120000 },
//   { id: 3, brand: "Chevrolet", year: 2020, mileage: 25000 }
// ];

// const keyin2015dan = cars.filter(item => item.year > 2015);
// console.log("2015dan keyingi mashinal:", keyin2015dan);

// const kamYurilgan = Math.min(...cars.map(item => item.mileage));
// const reskamYurilgan = cars.find(item => item.mileage === kamYurilgan);
// console.log("Eng kam yurgan:", reskamYurilgan);

//5-misol
// interface Movies {
//   id: number,
//   title: string,
//   year: number,
//   rating: number
// }

// const movies: Movies[] = [
//   { id: 1, title: "Inception",  year: 2010, rating: 8.8 },
//   { id: 2, title: "Titanic", year: 1997, rating: 7.9 },
//   { id: 3, title: "Avatar", year: 2009, rating: 8.2}
// ];

// const reyting8 = movies.filter(item => item.rating >= 8);
// console.log(reyting8);

// const eskiKino = Math.min(...movies.map(item => item.year));
// const reseskiKino = movies.find(item => item.year === eskiKino);
// console.log("Eng kam yurgan:", reseskiKino);


