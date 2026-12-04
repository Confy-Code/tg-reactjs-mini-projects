import { useState, useEffect, useRef } from 'react'
import Timer from './Timer'

export default function UserInput() {
    const [timer, setTimer] = useState(0)
    const [clicked, setClicked] = useState(false)
    let inputRef = useRef(null)

    function handleKeyDown(e) {
        setClicked(true)
    }

    function pauseTimer(){
        setClicked(false)
    }

    function resetTimer() {
        setClicked(false)
        setTimer(0)
    }

    useEffect(() => {
        if (!clicked) return; 
        const intID = setInterval(() => {
            setTimer(prev => prev + 1)
        }, 1000)

        return(
            function () {
                clearInterval(intID)
            }
        )
    }, [clicked])

    console.log(inputRef.current?.value)

    return (
        <>
            <label className="m-6">
                Type Here:  
                <input ref={inputRef} type="text" id="userInput" placeholder="Try to imitate the quote text here ..."
                onClick={handleKeyDown}
                className="p-2 rounded-md bg-gray-300 hover:opacity-70 ml-4 w-1/2"/>
            </label>

            <Timer timer={timer}/>

            
            <div className="flex justify-center items-center gap-2"> 
                <button 
                onClick={pauseTimer}
                className="m-3 p-1.5 rounded-md bg-gray-600 text-white font-bold hover:cursor-pointer">
                    Pause The Timer
                </button>

                <button 
                onClick={resetTimer}
                className="m-3 p-1.5 rounded-md bg-gray-600 text-white font-bold hover:cursor-pointer">
                    Reset The Timer
                </button>
            </div>
        </>
    )
}