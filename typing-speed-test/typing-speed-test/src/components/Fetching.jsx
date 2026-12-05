import { useState, useEffect } from 'react'
import UserInput from './UserInput'
import ResultsPage from './ResultsPage'


export default function Fetching() {
    const url_endpoint = "https://dummyjson.com/quotes/random"

    const [loading, setLoading] = useState(false)
    const [buttonClick, setButtonClick] = useState(false)
    const [textFinished, setTextFinished] = useState(false)
    const [finishTime, setFinishTime] = useState(0)

    const [quote, setquote] = useState({
        "id": 0,
        "quote": " ",
        "author": " "
    })

    function getTime(timer_){
        setFinishTime(timer_)
        setTextFinished(true)
    }

    
    async function fetchUrl(){
        try{
            setLoading(true)
            setButtonClick(true)
            setTextFinished(false)
            let response = await fetch(url_endpoint);
            if(!response.ok) throw new Error("HTTP Request not responded")
            let response_json = await response.json()

            setquote({
                "id": response_json.id,
                "quote": response_json.quote,
                "author": response_json.author
            })

            return await response.json()
        }
        catch(err){
            return {Error: err}
        }
        finally{
            setLoading(false)
            setButtonClick(false)
        }
    }

    useEffect(function() {
        fetchUrl()
    }, [])

    return (
        <>
            <main>
                <button 
                onClick={fetchUrl}
                className="border p-1.5 rounded-md hover:cursor-pointer m-6 bg-gray-400 text-white font-bold">
                    Get Me a Quote
                </button>

                <div className="m-6">
                    {loading 
                    ? (buttonClick ? "Loading ...": " ") 
                    : quote.id !== 0 ? (
                        <p className="flex flex-col gap-2">
                            <span className="font-bold">Author: </span><span>{quote.author}</span>
                            <span className="font-bold">Quote: </span><span>{quote.quote}</span>
                        </p>
                        ) : "Couldn't Load a quote! Try Again"
                    }
                </div>
            </main>

            {textFinished ?<ResultsPage wordLength={quote.quote.length} timer={finishTime} /> : <UserInput quote={quote.quote} finishText={getTime}/> }
        </>
    )
}