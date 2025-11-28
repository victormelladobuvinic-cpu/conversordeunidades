/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/  

let numInput = document.querySelector('#num-input')

const mainBtn = document.querySelector('#main-btn')
let mainValeu = mainBtn.value
let groupOne = document.querySelector('#meters')
let groupTwo = document.querySelector('#liters')
let groupThree = document.querySelector('#kilograms')

mainBtn.addEventListener('click', function() {
    let input = parseFloat(numInput.value)
    
    function meters(num) {
      let meterToFeet =  num * 3.281 
    let feetToMeter = num / 3.281
    groupOne.innerHTML = `${num} meters = ${meterToFeet.toFixed(2)} feet | ${num} feets = ${feetToMeter.toFixed(2)} meters`  
    }
     
     meters(input)
     
     function liters(num) {
      let litersToGallon =  num * 0.264
    let gallonToLiters = num / 0.264
    groupTwo.innerHTML = `${num} liters = ${litersToGallon.toFixed(2)} gallon | ${num} gallon = ${gallonToLiters.toFixed(2)} liters`  
    }
     
     liters(input)
     
     function kilos(num) {
      let kilosToPound =  num * 2.204 
    let poundToKilo = num / 2.204
    groupThree.innerHTML = `${num} kilograms = ${kilosToPound.toFixed(2)} punds | ${num} pounds = ${poundToKilo.toFixed(2)} kilograms`  
    }
     
     kilos(input)
    
})
