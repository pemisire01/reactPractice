import  { useState } from "react";

function Counter() {
    let [number, setNumber] = useState(1);

    function addNumber () {
        setNumber((prev)=> {
            if(number < 100) {
                return prev + 1;
            }else {
                return number;
            }
            
        })
    }

    function reduceNumber () {
        setNumber((prev)=> {
            if(number > 0) {
                return prev - 1;
            }else {
                return number
            }
        })
    }

    return(
        <>
        <div className="counter">
            <button className="negative" onClick={reduceNumber}>-</button>
            <h1>{number}</h1>
            <button onClick={addNumber}>+</button>
        </div>
        </>
    )
}

export default Counter;