import { Link } from 'react-router-dom';
import { useMemo, useRef, useState } from 'react';

type LanguageTestProps = {
  words: string[];
  thisLingo: string;
  nextLabel: string;
  nextPath: string;
};

function LanguageTest_UncontrolledComponent({
  words,
  thisLingo,
  nextLabel,
  nextPath,
}: LanguageTestProps) {
  const [correctGuesses, setCorrectGuesses] = useState(0);
  const [totalGuesses, setTotalGuesses] = useState(0);
  const [availableWords, setAvailableWords] = useState(words);

  const guessInputRef = useRef<HTMLInputElement>(null);

  const currentWord = useMemo(() => {
    if (availableWords.length === 0) {
      return { index: -1, englishWord: undefined as string | undefined, translatedWord: '' };
    }

    const index = Math.floor(Math.random() * availableWords.length);
    const [englishWord, translatedWord] = availableWords[index].split(':');
    return { index, englishWord, translatedWord };
  }, [availableWords]);

  function onSubmit() {
    if (!guessInputRef.current || currentWord.englishWord === undefined) {
      return;
    }

    const guess = guessInputRef.current.value.trim().toLowerCase();

    if (guess === currentWord.translatedWord) {
      setCorrectGuesses((prev) => prev + 1);
      setAvailableWords((prev) => prev.filter((_, i) => i !== currentWord.index));
    }

    guessInputRef.current.value = '';
    guessInputRef.current.focus();
    setTotalGuesses((prev) => prev + 1);
  }

  return (
    <>
      <h1>{thisLingo} test</h1>

      <div hidden={currentWord.englishWord === undefined}>
        <div className="wordPanel">
          <b>{currentWord.englishWord}</b>
        </div>

        <div className="guessPanel">
          <input
            type="text"
            placeholder={`What's it in ${thisLingo}?`}
            autoFocus
            ref={guessInputRef}
            onKeyUp={(e) => {
              if (e.key === 'Enter') {
                onSubmit();
              }
            }}
          />
          <button onClick={onSubmit}>Submit</button>
        </div>
      </div>

      <div className="resultPanel">
        Correct guesses: {correctGuesses} out of {totalGuesses}
      </div>

      <Link to={nextPath}>{nextLabel}</Link>
    </>
  );
}

export default LanguageTest_UncontrolledComponent;
