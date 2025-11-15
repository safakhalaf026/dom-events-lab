/*------------------------------- Declare Variables ---------------------------------*/
let num1 = []
let num2 = []
let operator
let equals

/*------------------------------- Cached Element References -------------------------*/
const buttonElement = document.querySelectorAll('.button')
const numberElement = document.querySelectorAll('.number')
const operatorElement = document.querySelectorAll('.operator')
const equalElement = document.querySelectorAll('.equals')
const displayElement = document.querySelector('.display')

/*------------------------------- Capture Button Values -----------------------------*/
for (button of buttonElement) {
  button.addEventListener('click', (event) => {
    if(num2.length === 0 && operator == undefined && event.target.classList.contains('number')){
         num1.push(event.target.innerText)
         displayElement.innerText = num1.join('') 
    }else if(event.target.classList.contains('operator')){
         operator = event.target.innerText
         displayElement.innerText = (num1.join('') + operator)
    }else if(event.target.classList.contains('equals')){
         equals = event.target.innerText
    } else if(num1.length !== 0 && operator !== undefined && event.target.classList.contains('number') ){
         num2.push(event.target.innerText )
         displayElement.innerText = (num1.join('') + operator + num2.join('') ) 
    }
/*------------------------------- Perform Math Logic --------------------------------*/
if(operator === '+' && equals ==='='){
    displayElement.innerText = (Number(num1.join('')) + Number(num2.join('')))
}else if(operator === '-' && equals ==='='){
    displayElement.innerText = (Number(num1.join('')) - Number(num2.join('')))
}else if(operator === '*' && equals ==='='){
    displayElement.innerText = (Number(num1.join('')) * Number(num2.join('')))
}if(operator === '/' && equals ==='='){
    displayElement.innerText = (Number(num1.join('')) / Number(num2.join('')))
}else if (operator === 'C' ){
    displayElement.innerText = ' '
    num1 = []
    num2 = [] 
    operator = undefined
    equals = undefined
}
})
}


