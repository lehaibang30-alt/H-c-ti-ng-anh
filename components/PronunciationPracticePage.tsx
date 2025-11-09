import React, { useState, useEffect } from 'react';

// Check if SpeechRecognition is available in the browser
// Fix: Cast `window` to `any` to access non-standard browser APIs.
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const recognition = SpeechRecognition ? new SpeechRecognition() : null;

if (recognition) {
  recognition.continuous = false;
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
}

const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "She sells seashells by the seashore.",
  "How can a clam cram in a clean cream can?",
  "I have a meeting at three thirty in the afternoon.",
  "The weather today is exceptionally beautiful.",
];

const PronunciationPracticePage: React.FC<{ addXP: (amount: number) => void }> = ({ addXP }) => {
  const [currentSentence, setCurrentSentence] = useState(sentences[0]);
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    if (!recognition) return;

    recognition.onresult = (event: any) => {
      const recognizedText = event.results[0][0].transcript;
      setTranscript(recognizedText);
      compareSentences(currentSentence, recognizedText);
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setFeedback('Error during recognition. Please try again.');
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
  }, [currentSentence]);

  const compareSentences = (original: string, recognized: string) => {
    const originalWords = original.toLowerCase().replace(/[.,?!]/g, '').split(' ');
    const recognizedWords = recognized.toLowerCase().split(' ');
    
    let correctWords = 0;
    originalWords.forEach(word => {
        if (recognizedWords.includes(word)) {
            correctWords++;
        }
    });

    const accuracy = Math.round((correctWords / originalWords.length) * 100);
    setScore(accuracy);

    if (accuracy >= 90) {
      setFeedback('Excellent! That was almost perfect.');
      addXP(15);
    } else if (accuracy >= 70) {
      setFeedback('Good job! A little more practice will make it perfect.');
      addXP(10);
    } else if (accuracy >= 50) {
      setFeedback('You\'re getting there! Keep trying.');
      addXP(5);
    } else {
      setFeedback('Let\'s try that one again.');
    }
  };

  const startListening = () => {
    if (!recognition || isListening) return;
    setTranscript('');
    setFeedback('');
    setScore(null);
    setIsListening(true);
    recognition.start();
  };

  const nextSentence = () => {
    const newIndex = (sentences.indexOf(currentSentence) + 1) % sentences.length;
    setCurrentSentence(sentences[newIndex]);
    setTranscript('');
    setFeedback('');
    setScore(null);
  };
  
  if (!recognition) {
      return (
          <div className="p-4 bg-red-100 text-red-800 rounded-lg">
              <h3 className="font-bold">Speech Recognition Not Supported</h3>
              <p>Sorry, your browser does not support the Speech Recognition feature. Please try using a different browser like Chrome or Firefox.</p>
          </div>
      )
  }

  return (
    <div className="animate-fade-in text-center">
      <h2 className="text-2xl font-bold text-orange-600 mb-2">Pronunciation Practice</h2>
      <p className="text-gray-500 mb-6">Read the sentence aloud and get feedback.</p>

      <div className="p-6 bg-[#EBECF0] rounded-2xl shadow-[6px_6px_12px_#c5c5c5,-6px_-6px_12px_#ffffff] mb-6">
        <p className="text-2xl font-semibold text-gray-800">{currentSentence}</p>
      </div>

      <button
        onClick={startListening}
        disabled={isListening}
        className={`w-24 h-24 rounded-full text-white font-bold transition-all duration-300 flex items-center justify-center mx-auto shadow-lg
          ${isListening ? 'bg-red-500 animate-pulse' : 'bg-orange-500 hover:bg-orange-600'}`}
      >
        <i className={`fas fa-microphone-alt text-4xl ${isListening ? 'fa-beat' : ''}`}></i>
      </button>
      <p className="text-gray-500 mt-2 text-sm">{isListening ? 'Listening...' : 'Tap to speak'}</p>
      
      {transcript && (
          <div className="mt-6 p-4 bg-white rounded-lg shadow-inner">
            <h3 className="font-bold text-gray-700">You said:</h3>
            <p className="italic text-gray-600">"{transcript}"</p>
            {score !== null && (
                <div className="mt-2">
                    <p className={`font-bold text-lg ${score >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                        Accuracy: {score}%
                    </p>
                    <p className="font-semibold text-gray-800">{feedback}</p>
                </div>
            )}
          </div>
      )}

      <button onClick={nextSentence} className="mt-6 w-full py-3 bg-gray-400 text-white font-bold rounded-xl shadow-md hover:bg-gray-500 transition-colors">
          Next Sentence <i className="fas fa-arrow-right ml-2"></i>
      </button>
    </div>
  );
};

export default PronunciationPracticePage;