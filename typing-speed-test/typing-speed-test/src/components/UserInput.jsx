import { useState, useEffect, useRef } from 'react'
import Timer from './Timer'

export default function UserInput({ quote, finishText }) {
    const [timer, setTimer] = useState(0)
    const [clicked, setClicked] = useState(false)
    const [displayRed, setDisplayRed] = useState(false)


    let inputRef = useRef(null)
    let counterRef = useRef(0)

    let textFinished = false;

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

    function updateCounterRef(e) {
        if(e.key == "Backspace"){
            if (counterRef.current >= 1) {
                counterRef.current -= 1;
            }
        }
        else {
            counterRef.current += 1;
        }
    }

    function matchLetters() {
        let doLettersMatch = quote[counterRef.current - 1] == inputRef.current?.value.at(-1)
        if (doLettersMatch == false){
            setDisplayRed(true)
        }
        else if (doLettersMatch == true){
            setDisplayRed(false)
        }

        textFinished = inputRef.current?.value.length == quote.length
        if (textFinished){
            finishText()
        }
    }

    // useEffect(() => {
    //     if (!clicked) return; 
    //     const intID = setInterval(() => {
    //         setTimer(prev => prev + 1)
    //     }, 1000)

    //     return(
    //         function () {
    //             clearInterval(intID)
    //         }
    //     )
    // }, [clicked])

    return (
        <>
            <label className="m-6">
                Type Here:  
                <input ref={inputRef} type="text" id="userInput" placeholder="Try to imitate the quote text here ..."
                onKeyDown={updateCounterRef}
                onChange={matchLetters}
                onClick={handleKeyDown}
                className={`${displayRed ? "text-green-600" : "text-black"} p-2 rounded-md bg-gray-300 hover:opacity-70 ml-4 w-1/2`}/>
            </label>

            {/* <Timer timer={timer}/> */}

            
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