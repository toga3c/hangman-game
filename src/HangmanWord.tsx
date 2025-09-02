type HangmanWordProps = {
    guessedLetters: string[]
    wordToGuess: string
    reveal?: boolean
}

export function HangmanWord({ guessedLetters, wordToGuess, reveal=false} : HangmanWordProps){

    return (
        <div 
            style={{ 
                display: "flex", 
                gap: ".25rem", 
                fontSize: "6rem",
                fontWeight: "bold", 
                textTransform:"uppercase", 
                fontFamily: "monospace",
         }}
         >
            {wordToGuess.split("").map((letter, index) => (
                <span 
                    key={index}
                    style={{
                        display: "inline-block",
                        borderBottom: ".1em solid black",
                        marginRight: "0.2em",
                    }}>
                    <span
                    style={{visibility: guessedLetters.includes(letter) || reveal ? "visible" : "hidden",
                    color: !guessedLetters.includes(letter) && reveal? "red" : "black"

                    }}
                    >
                    {letter}        
                    </span>
                </span>
            ))}
         </div>
    )
}