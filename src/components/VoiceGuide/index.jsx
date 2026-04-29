import { useState, useEffect } from 'react';
import './VoiceGuide.css';

const EXPLANATION_SCRIPT = `
  Assalam-o-Alaikum! TodoFlow project mein khush-amdeed. 
  Yeh aik professional task management application hai jisay modern web technologies istemal kartay hue banaya gaya hai.
  
  Is project ki foundation mein humne React 18 aur Vite ka istemal kiya hai, jo isay bohot fast aur responsive banata hai. Styling ke liye humne vanilla CSS ka istemal kiya hai taakay design par mukammal control rahay.
  
  Project ki architecture bohot simple aur organized hai. Is mein char baray components hain. 
  Pehla, root App component, jo tamam data aur state ko manage karta hai.
  Doosra, TodoInput component, jahan se aap naye kaam shamil kar saktay hain aur unki priority set kar saktay hain—jesay High, Medium, ya Low.
  Teesra, TodoList component, jo aapko tasks ko filter aur sort karnay ki sahulat deta hai. Aap apnay tasks ko status, date, ya priority ke mutabiq dekh saktay hain.
  Chotha, TodoItem component, jo har task ko khoobsurti se display karta hai aur aapko inline editing aur delete karnay ka option deta hai.
  
  Is app ka design 'Glassmorphism' par mabni hai, jis mein vibrant colors, smooth animations, aur dark-mode ka istemal kiya gaya hai taakay yeh dekhnay mein intehai premium lagay. 
  
  Yeh project na sirf functional hai balkay iska code structure bhi industry standards ke mutabiq hai. 
  Umeed hai ke aapko yeh project pasand ayega. Shukriya!
`;

function VoiceGuide() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [synth, setSynth] = useState(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSynth(window.speechSynthesis);
    }
  }, []);

  const speak = () => {
    if (!synth) return;

    if (isSpeaking) {
      synth.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(EXPLANATION_SCRIPT);
    utterance.lang = 'ur-PK';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    
    // Try to find an Urdu or Hindi voice (which sounds similar) if available
    const voices = synth.getVoices();
    const urduVoice = voices.find(v => v.lang.startsWith('ur') || v.lang.startsWith('hi'));
    if (urduVoice) utterance.voice = urduVoice;

    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    synth.speak(utterance);
  };

  if (!synth) return null;

  return (
    <button 
      className={`voice-guide-btn ${isSpeaking ? 'voice-guide-btn--active' : ''}`}
      onClick={speak}
      title={isSpeaking ? 'Stop Explanation' : 'Start Voice Explanation'}
      aria-label="Toggle Voice Guide"
    >
      <div className="voice-guide-btn__icon">
        {isSpeaking ? (
          <span className="waves">
            <span className="wave"></span>
            <span className="wave"></span>
            <span className="wave"></span>
          </span>
        ) : (
          "🎙️"
        )}
      </div>
      <span className="voice-guide-btn__text">
        {isSpeaking ? 'Stop Guide' : 'Project Guide'}
      </span>
    </button>
  );
}

export default VoiceGuide;
