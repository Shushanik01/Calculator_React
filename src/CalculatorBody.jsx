import Calculator from './App';
import styles from './styles.module.css';


function CalculatorBody({ inputValue, actions}){
  
    const {onClick, onEqualClick, onDeleteClick, onHakadirClick} = actions

const elements = ['del', '+/-', '%', '/', '7','8','9', '*','4','5','6','-','1','2','3','+','0','.','='] 

const handleClick = (value)=>{
    if(value === '=') onEqualClick(inputValue)
    else if (value === 'del') onDeleteClick(inputValue)
    else if (value === '+/-') onHakadirClick(inputValue)
    else onClick(value)
}

return(
    <div className={styles['container']}>
    <input
    value={inputValue}
    />
    {elements.map((el, i)=> <button onClick={()=>handleClick(el)} className={styles['items']} key={i}>{el}</button>)}
    </div>
)

}
export default CalculatorBody