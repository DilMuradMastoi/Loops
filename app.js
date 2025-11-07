//      1
// const fruit = [ "apple" , "banana" , "cheerry" , "orange"] 
// for (i = 0 ; i <fruit.length ; i++) {
//     console.log(fruit[i])
// }
////////////////////////////////////////////////////////////
//      2
    // const color =  ["red" , "green" , "Blue" , "yellow" , "black" , "white"] ;
    // const div = document.querySelector("#div")
    // const num = 0 ;
    // for (let i = 0 ; i  < color.length ; i++) {
    //     console.log(color[i]) ;
      
    //     div.innerHTML += `${color[i]  }   `
    // }
////////////////////////////////////////////////////////////
//      3 
// const num = [ 1 , 2, 3, 4, 5, 6, 7, 8, 9, 10]
// for ( let i = 0 ; i <= 10 ; i++) {
//     console.log( num[i])
//     div.innerHTML +=( `<p> ${i} </p>`)
//  }
////////////////////////////////////////////////////////////
//      4
//  Use a while loop to print numbers from 5 to 1 in the console /
// let i = 5 ; 
// while (i > 0 ) {
//     console.log(i)
//     i--
// }
////////////////////////////////////////////////////////////
//      5
// Given an array of names ["Ali", "Sara", "Ahmed"], use a loop to change
//  the text of a div
// with ID names to show all names separated by commas.


// const names = [ "dilmurad" , "ahmed" , "abdullah" , "waseem" , "waseem " ,"ali"]
// for (let i = 0 ; i <= names.length ; i++) {
//     console.log(names)
//     i+= names
// }
////////////////////////////////////////////////////////////
//      6
// Change the text of a paragraph with ID status to "Loading..." using
// document.querySelector

// const pera =  document.querySelector ("#status") .textContent = "loading.."
// console.log("loading..")

 ////////////////////////////////////////////////////////////
//      7
// Use a loop to calculate the sum of numbers in an array [5, 10, 15] and display the total in
// a paragraph with ID sum
// const user = +prompt ("write a number") ;
// let num = 0 ;
// for (let i = user ; i > 0 ; i--) {
//     console.log(i) ;
//     num += i
    
// } console.log(`sum of  given  number ${user} is` , num )
 ////////////////////////////////////////////////////////////
//      8
// Loop through an array of cities ["Karachi", "Lahore", "Quetta"] and display them as a
// single string in a div with ID cities

// const div = document.querySelector("#city")
//    let cities = ["quetta " , " karachi " , ' lahore ' , ' peshawar ' , ' multan ' , " islamabad " ]
//     for (let i = 0 ; i < cities.length ; i++) {
//         console.log(cities)
//         i +=
//         div.innerHTML = (`<p> ${cities} </p>`)
//     }
////////////////////////////////////////////////////////////
//      9
// Write a loop that counts from 1 to 20 and logs only the even numbers in the console
// let num =  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19 ,20] 
// console.log(num)
// for (let i = 1 ; i <= 20 ; i++) {
//     if(i % 2 === 0 ) {
//         console.log(i)
//     }
// }
////////////////////////////////////////////////////////////
//      10
// Create an array of numbers [45, 22, 89, 100], and use a loop to find and display the
// largest number in a paragraph with ID max

//   const number  = [ 10, 20, 30, 90, 100, 50, 40, 60, 70, 80] ;
//  const pera = document.querySelector("#max") ;
//  let max = 0 ; 
//  console.log(number) ; 
//  for (let i = 0 ; i < number.length ; i++) {
//     if (number[i] > max) {
//         max = number[i] ;
//     }
//  }
//  console.log("max number is " ,  max) ;
//  pera.innerHTML = "max number is " + (max) ;
 ////////////////////////////////////////////////////////////
// //      11
// Use document.querySelector to select a div with ID result and change 
// its text to "Task Complete" 

// const pera = document.querySelector("#result") .textContent = "loading..."
////////////////////////////////////////////////////////////
//      12
// Given an array of temperatures [30, 35, 32, 40], use a loop to calculate the average and
// display it inside an element with ID averageTemp

// const temperatures = [ 32 , 35 , 40, 30] ;
// let sum = 0 ;
// for (let i = 0 ; i < temperatures.length ; i++) {
//     sum += temperatures[i] ;
//     average = sum / temperatures.length ;

// }  
// console.log(average)
// const span = document.querySelector("#tempspan") .textContent = average
////////////////////////////////////////////////////////////
//      13
//  Create a loop that adds all the numbers from 1 to 100 and shows the total inside a
// paragraph with ID totalSum
// const div = document.querySelector("#totalsum")
// let num = 0 ; 
// for (let i = 0 ; i <= 100 ; i++) {
//   console.log(i)
//    num += i
//     sum = num
// }
// console.log (sum)
// div.innerHTML = `<p> Total Sum is:  ${sum} </p>`
////////////////////////////////////////////////////////////
//      14
//  Use a loop to print all values of the array ["dog", "cat", "bird"] into a single paragraph with
//   ID animals.
// const div = document.querySelector("#animals")
// let animals = [ 'dog' , 'tiger' , 'cow' , 'cat' , 'lion']
// for (let i = 0 ; i < animals.length ; i++) {
//     console.log(animals)
//     i+= animals
//     div.innerHTML = `<p> ${animals} </p>`
// }
////////////////////////////////////////////////////////////
//      15
// Use document.querySelector to select a heading with ID title and change its text to
// "Welcome to JavaScript!".
// const heading = document.querySelector("#title") .textContent = "Welcome To JavaScript" 
////////////////////////////////////////////////////////////
//      16
// Create a loop that prints all numbers between 1 and 50 that are divisible by 5, and log
// them to the console.
// for (let i = 0 ; i <= 50 ; i++) {
//     if (i % 5 === 0 ){
//         console.log(i)
//     }
// }
////////////////////////////////////////////////////////////
//      17
// Given an array of scores [80, 60, 90, 70], calculate how many scores are above 75 and
// display the count in a div with ID highScores.
// const scores = [ 60 , 70 , 75 , 80 , 90 , 99 , 100 ]
// console.log (scores)
// for(let i = 0 ; i < scores.length ; i++ ) {
//     if(scores[i] >= 75){
//         console.log(scores[i])
//     }
// }
////////////////////////////////////////////////////////////
//      18
// Select an element with ID message and change its text to "Updated successfully" using
// document.querySelector

//  const pera = document.querySelector("#message") .textContent = "Updated successfully" ; 
////////////////////////////////////////////////////////////
//      19
// Create an array of subjects like ["Math", "Science", "English"], and use a loop to show
// them in a paragraph with ID subjectsList
    // const subjects = ['Math' , 'English' , 'Computer' , 'Islamiyat' , 'Physics' , 'Science' , 'History' , 'Urdu']
    // const div = document.querySelector("#subjectsList")
    // for (let i = 0 ; i < subjects.length ; i++) {
    //     console.log(subjects[i]) ;
    //     div.innerHTML += `<p>${subjects[i]}</p>` 
    // }
////////////////////////////////////////////////////////////
//      20
//     Write a loop that prints numbers from 10 down to 1 and shows the result inside a Given
// an array of numbers [5, 10, 15, 20], use a loop to calculate and print the sum of all
// elements

// for ( let i = 10 ; i >= 1 ; i-- ){
//     console.log(i)
// }

// const numbers = [ 5 , 10 , 15, 20]
// let sum = 0 ; 
// for (let i = 0 ; i < numbers.length ; i++) {
//     sum += numbers[i]
// }
// console.log(sum)
////////////////////////////////////////////////////////////
//      21
// . Create a loop that finds the largest number in an array [45, 67, 12, 89, 34].
// const  number = [45, 67, 12, 89, 34] ;
// let largest = 0 ;
// for (let i = 0 ; i < number.length ; i++) {
     
//     if ( number[i] > largest){
//        largest = number[i]
       
//     }
// }
// console.log(largest)
////////////////////////////////////////////////////////////
//      22
// Use a loop to count how many numbers in an array [3, 8, 6, 1, 9, 2] are even.
// for ( let i = 0 ; i <= 20 ; i++) {
//     if(i % 2 === 0 ){
//         console.log (i)
//     }
// }  
////////////////////////////////////////////////////////////
//      23
// Write a loop that calculates the average of numbers in an array [20, 30, 40, 50]
    // const numbers = [20 , 30 , 40, 50]
    // let num = 0 ;
    // for (let i = 0 ; i < numbers.length ; i++){
    //     num += numbers[i]
    //     console.log(  num / numbers.length)
    // }
    
  
////////////////////////////////////////////////////////////
//      24
//  Given an array [2, 4, 6, 8, 10], use a loop to create a new array where each value is
// multiplied by 3.
// const array = [ 2 , 4 , 6 , 8 , 10 ]
// let num = 0 ; 
// console.log(array)
// for (let i = 0 ; i < array.length ; i++ ){
//     console.log(array[i] * 3)
// }
////////////////////////////////////////////////////////////
//      25
// Loop through an array [1, 3, 5, 7, 9] and count how many elements are greater than 4
    // const array = [1, 3, 5, 7, 9] ;
    // let num = 4 ;
    // for (let i = 0 ; i < array.length ; i++){
    //     if(array[i] > num ){
    //         console.log(array[i])
    //     }
    // }
////////////////////////////////////////////////////////////
//      26
// Given an array [10, 15, 20, 25, 30], use a loop to add only the numbers divisible by 5
    // const array = [ 10 , 15 , 20 , 25 , 30]
    // let total = 0 ;
    // for (let i = 0 ; i <array.length ; i++){
    //     if(array[i] % 5 === 0){
    //         total += array[i]
    //     }
    // }
    // console.log(total)
////////////////////////////////////////////////////////////
//      27
//  Write a loop that checks if a number 25 exists in the array [10, 20, 30, 40, 25].
//  const array = [ 10, 20, 30, 40, 25] ;
//  let num = 0
//  for (let i = 0 ; i < array.length ; i++){
//     if(array[i] === 25 ){
//         console.log(array[i]  )
//     }
//  }
 
////////////////////////////////////////////////////////////
//      28
// Given two arrays [1, 2, 3] and [4, 5, 6], use a loop to create a third array containing the
// sum of corresponding elements
// const array1 = [ 1 , 2 , 3]
// const array2 = [ 4 , 5 , 0]
// const array3 = [ ]
// for (let i = 0 ; i < array1.length ; i++){
//     array3.push (array1[i] + array2[i])
// }
// console.log(array3)
////////////////////////////////////////////////////////////
//      29
// Use a loop to find the second-largest number in an array [10, 99, 23, 87, 56]
//     const number= [10, 99, 23, 87, 56] ; 
//   let largest = 0 ;
//   let second = 0 ;
//   for (let i = 0 ; i < number.length ; i++){
//     let num = number[i]
//     if(num > largest ){
//     largest = num 
//     }else if (num > second && num < largest ){
//         second = num
//     }
//   }
//   console.log(second)
////////////////////////////////////////////////////////////
//      30
//Given an array [1, 2, 3, 4, 5], reverse the array manually using a loop (don’t use
// .reverse()).
//  const array = [1, 2, 3, 4, 5]
//  for (let i = array.length; i > 0 ; i--){
//     console.log(i)
//  }
////////////////////////////////////////////////////////////
//      31
// Write a loop that finds and prints all the prime numbers between 1 and 50
// let prime = 0
// for ( let  num = 2 ; num < 50 ; num++ ){
//     prime = true
//  for (let i = 2 ; i < num ; i++){
//     if(num % i === 0 ){
//         prime = false 
//         break
//     }
//  }
//  if(prime ){
//     console.log(num)
//  }
// }

////////////////////////////////////////////////////////////
//      32
// Create a loop that finds the difference between the largest and smallest numbers in an
 const array = [11, 4, 99, 2, 47]
    let largest = 0 ; 
    let smallest = 0 ;
    for ( let i  = 0 ; i < array.length ;i++) {
         let num = array[i]
         if ( num > largest ){
            largest = num 
         }
    }
    console.log(largest)
////////////////////////////////////////////////////////////
//      33
////////////////////////////////////////////////////////////
//      34
////////////////////////////////////////////////////////////
//      35
////////////////////////////////////////////////////////////
//      36
////////////////////////////////////////////////////////////
//      37
////////////////////////////////////////////////////////////
//      38
////////////////////////////////////////////////////////////
//      39
////////////////////////////////////////////////////////////
//      40     
////////////////////////////////////////////////////////////