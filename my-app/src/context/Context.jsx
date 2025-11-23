import { createContext, useState } from 'react';
import { sendMessage } from '../config/gemini';

export const Context = createContext();

const ContextProvider = (props) => {
    const [messages, setMessages] = useState([]);

    const onSent = async (prompt) => {
        try {
            // Optimistically add the user's message immediately so UI feels snappy
            setMessages(prev => [
                ...prev,
                { role: "user", text: prompt }
            ]);

            const reply = await sendMessage(prompt);

            // append model reply when received
            setMessages(prev => [
                ...prev,
                { role: "model", text: reply }
            ]);

            return reply;
        } catch (err) {
            console.error(err);
        }
    };

    // ❌ REMOVE auto test
    // useEffect(() => {
    //     onSent('What is ReactJS?');
    // }, []);

    const contextValue = {
        messages,
        onSent
    };

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    );
};

export default ContextProvider;
