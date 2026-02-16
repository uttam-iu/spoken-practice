import React, { useState, useRef, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const App = () => {
  const [input, setInput] = useState("");
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef(null);
  const intervalRef = useRef(null);
  const bottomRef = useRef(null);

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "24px";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [displayText]);

  const handleStop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    window.speechSynthesis.cancel();
    setIsTyping(false);
  };

  const handleSearch = async () => {
    if (!input || isTyping) return;

    window.speechSynthesis.cancel();
    setDisplayText("");
    setIsTyping(true);
    // const userPrompt = input;
    setInput(""); 

    try {
      // const genAI = new GoogleGenerativeAI(API_KEY);
      // const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      // const result = await model.generateContent(userPrompt);
      // const response = await result.response;
      const fullText = "Arun Kumar Chattopadhyay (3 September 1926 – 24 July 1980), known professionally as Uttam Kumar (Bengali pronunciation: [ut̪ːɔm kumar]),[1] was an Indian actor, director, producer, screenwriter, composer and playback singer who predominantly worked in Bengali cinema.[2] Widely regarded as one of the greatest and most successful actors in the history of Indian cinema,[3][4] Kumar dominated Bengali cinema from the 1950s throughout the 1970s, being referred to as 'Mahanayak' (Bengali for `The Great Hero`).[5] His accolades include five National Awards and four Filmfare Awards.[6] In a career spanning over five decades, Kumar worked in 211 films, till his death in 1980. After a few years of acting in plays, he made his film debut in the 1948 film Drishtidan in a supporting role, produced by M. P. Productions. By the early 1950s, he had graduated to lead roles and had his first box office hit with Basu Paribar (1952), following a series of unsuccessful ventures. He first gained popularity with Sharey Chuattor (1953), where he starred opposite his frequent co-star Suchitra Sen. He consistently starred in top-grossing films from the mid-1950s to the 1960s, such as Champadangar Bou, Agni Pariksha, Shap Mochan, Sabar Uparey, Sagarika, Ekti Raat, Harano Sur, Pathey Holo Deri, Indrani, Maya Mriga, Saptapadi, Bipasha, Bhranti Bilash, Deya Neya, Kokhono Megh, as well as some of his most acclaimed performances include Upahar, Raat Bhore, Saheb Bibi Golam, Shyamali, Marutirtha Hinglaj, Bicharak, Abak Prithibi, Kuhak, Khokababur Pratyabartan, Jhinder Bondi, Sesh Anka, Uttarayan, Jatugriha, Nayak, Chowringhee, Chiriyakhana and Antony Firingee. He achieved further superstardom and appreciation in the 1970s, for starring in several successful ventures with different genres, including Nishi Padma, Rajkumari, Bilambita Loy, Dhanyee Meye, Chhadmabeshi, Stree, Mem Saheb, Andha Atit, Bon Palashir Padabali, Amanush, Sanyasi Raja, Agnishwar, Mouchak, Bagh Bondi Khela, Sabyasachi, Ananda Ashram, Bandie, Nishan, Dhanraj Tamang, Brojobuli, Pankhiraj, Dui Prithibi, Ogo Bodhu Shundori and Kalankini Kankabati. Apart from acting, Kumar showed his versatility in another fields, including as a director and screenwriter of films such as Sudhu Ekti Bachhar, Bon Palashir Padabali and Kalankini Kankabati, as a composer in Kal Tumi Aleya and Sabyasachi, and as a singer in Nabajanma.Kumar was the first recipient of the National Award in the Best Actor category for his work in Antony Firingee and Chiriyakhana.[7][8] He is the namesake of Mahanayak Uttam Kumar metro station in Tollygunge and the Mahanayak Samman Award given by the Government of West Bengal."
      // response.text();
      const words = fullText.split(" ");
      
      let index = 0;
      intervalRef.current = setInterval(() => {
        if (index < words.length) {
          setDisplayText((prev) => prev + (index === 0 ? "" : " ") + words[index]);
          index++;
        } else {
          clearInterval(intervalRef.current);
          setIsTyping(false);
        }
      }, 500);

      const utterance = new SpeechSynthesisUtterance(fullText);
      utterance.rate = 1.5;
      window.speechSynthesis.speak(utterance);

    } catch (er) {
      console.error(er);
      setDisplayText("Error: Something went wrong.");
      setIsTyping(false);
    }
  };

  return (
    <div style={{ 
      display: "flex", 
      flexDirection: "column", 
      height: "100vh", 
      backgroundColor: "#131314", // Gemini dark theme
      color: "#e3e3e3",
      fontFamily: "sans-serif"
    }}>
      
      <main style={{ 
        flex: 1, 
        overflowY: "auto", 
        padding: "40px 20px 180px 20px", 
        display: "flex",
        justifyContent: "center" 
      }}>
        <div style={{ 
          maxWidth: "800px", 
          width: "100%", 
          fontSize: "18px", 
          lineHeight: "1.6", 
          whiteSpace: "pre-wrap" 
        }}>
          {displayText && (
            <div style={{ padding: "20px 0" }}>
              {displayText}
              <span className={`cursor ${isTyping ? "typing" : "blink"}`} style={{ 
                color: "#4b90ff", 
                fontWeight: "bold", 
                marginLeft: "4px",
                fontSize: "22px" 
              }}>|</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </main>

    
      <footer style={{ 
        position: "fixed", 
        bottom: 0, 
        left: 0, 
        right: 0, 
        padding: "20px", 
        background: "linear-gradient(transparent, #131314 40%)" 
      }}>
        <div style={{ 
          maxWidth: "800px", 
          margin: "0 auto", 
          backgroundColor: "#1e1f20", 
          borderRadius: "28px", 
          display: "flex", 
          alignItems: "flex-end", 
          padding: "10px 20px", 
          border: "1px solid #444746" 
        }}>
          <textarea
            ref={textareaRef}
            rows="1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { 
              if (e.key === "Enter" && !e.shiftKey) { 
                e.preventDefault(); 
                handleSearch(); 
              } 
            }}
            placeholder="Ask Gemini..."
            style={{ 
              flex: 1, 
              background: "transparent", 
              border: "none", 
              outline: "none", 
              fontSize: "16px", 
              color: "white", 
              padding: "10px 0", 
              resize: "none", 
              maxHeight: "150px",
              fontFamily: "inherit"
            }}
          />

          <div style={{ marginLeft: "12px", marginBottom: "4px" }}>
            {isTyping ? (
              <button onClick={handleStop} style={actionButtonStyle}>
                <div style={{ width: "12px", height: "12px", backgroundColor: "white" }} />
              </button>
            ) : (
              <button onClick={handleSearch} disabled={!input} style={{ 
                ...actionButtonStyle, 
                backgroundColor: input ? "#4b90ff" : "#333",
                cursor: input ? "pointer" : "default" 
              }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill={input ? "white" : "#888"}>
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </button>
            )}
          </div>
        </div>
        <div style={{ 
          textAlign: "center", 
          fontSize: "12px", 
          color: "#8e918f", 
          marginTop: "12px" 
        }}>
          This can make mistakes. Check important info.
        </div>
      </footer>

      <style>{`
        .blink { animation: blink-animation 1s steps(2, start) infinite; }
        @keyframes blink-animation { to { visibility: hidden; } }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-thumb { background: #444746; border-radius: 10px; }
        ::-webkit-scrollbar-track { background: transparent; }
      `}</style>
    </div>
  );
};

const actionButtonStyle = {
  width: "40px", 
  height: "40px", 
  borderRadius: "50%", 
  border: "none", 
  display: "flex", 
  alignItems: "center", 
  justifyContent: "center",
  transition: "background 0.3s"
};

export default App;