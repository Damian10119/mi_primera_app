import {useState} from 'react'

function Counter(){
    const [count, setCount] = useState(0)
    const [a, setA] = useState(0)
    const [b, setB] = useState(1)

    const Fibbonacci = ()=>{
        setCount(b)
        const siguiente = a+b
        setA(b)
        setB(siguiente)
    }

    const Reseteo = ()=>{
        setCount(0)
        setA(0)
        setB(1)
    }

    
    

    return(
        <div className='counter' >
            <h2>Counter Fibbonacci: {count}</h2>
            <div className='buttons'>
                <button onClick={Reseteo}>Reset</button>
                <button onClick={Fibbonacci}>+</button>

            </div>

        </div>
    )


}

export default Counter