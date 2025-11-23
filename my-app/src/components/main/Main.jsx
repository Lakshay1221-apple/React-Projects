import { useContext, useEffect, useRef, useState } from "react";
import { assets } from "../../assets/assets/assets";
import { Context } from "../../context/Context";
import { useColorMode } from "../theme-provider";
import "./Main.css";

function ThemeToggle() {
    const { mode, toggle } = useColorMode();
    return (
        <button
            className="theme-toggle"
            onClick={toggle}
            aria-pressed={mode === 'dark'}
            title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
        >
            {mode === 'dark' ? '🌙' : '☀️'}
        </button>
    );
}

const Main = () => {
    const { messages, onSent } = useContext(Context);
    const [input, setInput] = useState("");
    const [isSending, setIsSending] = useState(false);
    const chatRef = useRef(null);

    // Auto-scroll when messages update (either user or model reply)
    useEffect(() => {
        if (chatRef.current) {
            // Use requestAnimationFrame to ensure DOM updated
            requestAnimationFrame(() => {
                chatRef.current.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
            });
        }
    }, [messages]);

    // Send message to Gemini
    const handleSend = async () => {
        const prompt = input.trim();
        if (!prompt || isSending) return;
        try {
            setIsSending(true);
            await onSent(prompt);
            setInput(""); // Clear after sending
            // scroll to bottom after message is appended
            requestAnimationFrame(() => {
                if (chatRef.current) {
                    chatRef.current.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
                }
            });
        } finally {
            setIsSending(false);
        }
    };

    return (
        <>
            <div className="main">
                {/* Top Navbar */}
                <div className="nav">
                    <p>Gemini</p>
                    {/* theme toggle */}
                    <ThemeToggle />
                    <img src={assets.user_icon} alt="" />
                </div>

                <div className="main-container">

                    {/* Chat Area */}
                    <div ref={chatRef} className="chat-area" aria-live="polite">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`chat-bubble ${msg.role === "user" ? "user-bubble" : "bot-bubble"
                                    }`}
                            >
                                {msg.text}
                            </div>
                        ))}
                    </div>

                    {/* Greeting + Cards (Only when no messages yet) */}
                    {messages.length === 0 && (
                        <>
                            <div className="greet">
                                <p>
                                    <span>Hello, Lakshay</span>
                                </p>
                                <p>How can I help you today?</p>
                            </div>

                            <div className="cards">
                                <div className="card">
                                    <p>
                                        Suggest beautiful places to see on an upcoming road trip
                                    </p>
                                    <img src={assets.compass_icon} alt="" />
                                </div>

                                <div className="card">
                                    <p>Briefly summarize this concept: urban planning</p>
                                    <img src={assets.bulb_icon} alt="" />
                                </div>

                                <div className="card">
                                    <p>
                                        Brainstorm team bonding activities for our work retreat
                                    </p>
                                    <img src={assets.message_icon} alt="" />
                                </div>

                                <div className="card">
                                    <p>Improve the readability of the following code</p>
                                    <img src={assets.code_icon} alt="" />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Input Box */}
                    <div className="main-bottom">
                        <div className="search-box">
                            <input
                                type="text"
                                placeholder="Enter a prompt here..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                aria-label="Message input"
                                disabled={isSending}
                                autoFocus
                            />

                            <img src={assets.gallery_icon} alt="" />
                            <img src={assets.mic_icon} alt="" />

                            {/* SEND BUTTON */}
                            <img
                                src={assets.send_icon}
                                alt="Send"
                                className={`send-btn ${isSending || !input.trim() ? 'disabled' : ''}`}
                                onClick={handleSend}
                                role="button"
                                aria-disabled={isSending || !input.trim()}
                            />
                        </div>
                    </div>

                    <p className="bottom-info">Gemini may display inaccurate information</p>
                </div>
            </div>
        </>
    );
};

// scroll-to-bottom effect when messages change is handled inside the component
// via useEffect to ensure new messages are visible.

export default Main;
