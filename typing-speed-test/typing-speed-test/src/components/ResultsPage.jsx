export default function ResultsPage({ wordLength, timer }) {
    let wpm ;
    function calculateResults() {
        let to_words = wordLength / 5
        wpm = (to_words / (timer / 60)).toFixed(1)
        return [wpm]
    }
    return (
        <h1 className="m-6">
            <span className="text-2xl">
                You got: <span className="font-bold">{calculateResults()[0]} WPM</span>
            </span>
        </h1>
    )
}