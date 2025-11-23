import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const useColorMode = () => useContext(ThemeContext);

export default function ThemeProvider({ children }) {
    const [mode, setMode] = useState(() => {
        try {
            const stored = localStorage.getItem('theme');
            if (stored) return stored;
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        } catch (e) { }
        return 'light';
    });

    useEffect(() => {
        try {
            if (mode === 'dark') document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', mode);
        } catch (e) { }
    }, [mode]);

    const toggle = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'));

    return (
        <ThemeContext.Provider value={{ mode, toggle }}>
            {children}
        </ThemeContext.Provider>
    );
}
