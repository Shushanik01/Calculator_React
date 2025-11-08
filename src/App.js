import CalculatorBody from "./CalculatorBody.jsx";
import { Fragment } from "react/jsx-runtime";
import { useState } from "react";

function Calculator(){

  const[inputValue, setInputValue] = useState('');

  const handleButton = (value)=>{
    setInputValue(prev=> prev + value)
  };

const handleHakadir = (value)=>{
    setInputValue((Number(value) * -1).toString())
}

const handleEqual = (value)=>{

  if(value.includes('%')) {
    let numbers = value.split('%')
    if(numbers.length === 2 && numbers[1] !== ''){
      let firstNum = Number(numbers[0])
      let secondNum = Number(numbers[1])

      let result = (firstNum * secondNum) / 100
      setInputValue(result.toString())

    } else{
       setInputValue((Number(numbers[0])/100).toString())
    }
  }
    
   else {setInputValue(eval(value).toString())}
};

const handleDelete = (inputValue)=>{
  setInputValue(inputValue.slice(0, -1))
}

// const handleTokos = (a,b) =>{
//   if(a && b){
//     setInputValue(eval((a * b) / 100).toString())
//   } else if (a){
//     setInputValue(eval(a * 0.01).toString())
//   } else{
//     setInputValue(0)
//   }
// } 
  return(
    <Fragment>
     
      <CalculatorBody
      inputValue={inputValue}
      actions ={{
        onClick: handleButton,
        onEqualClick: handleEqual,
        onDeleteClick: handleDelete,
        onHakadirClick: handleHakadir
      }}
      />
      
    </Fragment>
  )
}
export default Calculator