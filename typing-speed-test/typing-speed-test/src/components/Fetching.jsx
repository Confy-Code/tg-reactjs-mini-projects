import { useState, useEffect } from 'react'


export default function Fetching() {
    const url_endpoint = "https://dummyjson.com/quotes/random"

    const [loading, setLoading] = useState(false)
    const [buttonClick, setButtonClick] = useState(false)

    const [quote, setquote] = useState({
        "id": 0,
        "quote": " ",
        "author": " "
    })

    
    async function fetchUrl(){
        try{
            setLoading(true)
            setButtonClick(true)
            let response = await fetch(url_endpoint);
            if(!response.ok) throw new Error("HTTP Request not responded")
            let response_json = await response.json()

            setquote({
                "id": response_json.id,
                "quote": response_json.quote,
                "author": response_json.author
            })

            console.log("=============================================")

            console.log("State quote: ", quote)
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
                    ) : "No Quote Available"
                }
            </div>
        </main>
    )
}