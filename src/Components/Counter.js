import './../Styles/Counter.css';
import { useState } from 'react';

const Counter = ({label,theme}) => {
    const className = `counter-Wrapper ${theme}`;
    const [count,setCount] = useState(0);
    const handleDec = () => {
        setCount(count-1);
    }
    const handleInc = () => {
        setCount(count+1);
    }
    const handleChange =(e) =>{
        const val = e.target.value;
        setCount(val);
    }
    return (
        <div className = {className}>
             <h1>Counter {label}</h1>
             <button onClick = {handleDec}> - </button>
             &nbsp;
             <input type="number" placeholder = "Enter Value" onChange={handleChange}></input>
             &nbsp;
             {count}
             &nbsp;
             <button onClick = {handleInc}> + </button>
        </div>
    )
}
export default Counter;