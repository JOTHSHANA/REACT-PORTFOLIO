import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import IconButton from '@mui/material/IconButton';
import NightsStayIcon from '@mui/icons-material/NightsStay';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

const theme = createTheme({
    palette: {
        mode: "light",
    },
});

const lightModeProperties = {
    "--background": "#f3ecdf",
    "--background-1": "#fffaf3",
    "--icons": "#1d4334",
    "--icons-rev": "#c4622d",
    "--icons-bg": "#efe2cc",
    "--button": "#1d4334",
    "--text": "#1c1712",
    "--gray-text": "#6e655c",
    "--button-hover": "#143226",
    "--button-hover-1": "#f0d8b8",
    "--card-hover": "#fff6ea",
    "--light-hover": "#e7d3b4",
    "--menu-hover": "#c4622d",
    "--card": "#fffaf3",
    "--grad": "radial-gradient(1200px 700px at 8% -10%, #f7d7a8 0%, transparent 55%), radial-gradient(900px 600px at 110% 8%, #d7e4d4 0%, transparent 46%), linear-gradient(165deg, #f7f1e6 0%, #f3ecdf 48%, #efe4d0 100%)",
    "--float": "linear-gradient(135deg, #1d4334 0%, #c4622d 100%)",
    "--nav": "rgba(243, 236, 223, 0.86)",
    "--line": "rgba(28, 23, 18, 0.14)",
    "--shadow": "0 18px 40px rgba(68, 42, 18, 0.12)",
    "--wipe": "#14110e",
};

const darkModeProperties = {
    "--background": "#14110e",
    "--background-1": "#221c17",
    "--icons": "#e7b15a",
    "--icons-rev": "#f3d7a1",
    "--icons-bg": "#2a231c",
    "--button": "#e7b15a",
    "--text": "#f6f0e6",
    "--gray-text": "#cbbba6",
    "--button-hover": "#f3d7a1",
    "--button-hover-1": "#3a2e22",
    "--card-hover": "#2c241c",
    "--light-hover": "#3a2e22",
    "--menu-hover": "#e7b15a",
    "--card": "#1c1814",
    "--grad": "radial-gradient(900px 520px at 0% 0%, rgba(196, 98, 45, 0.28) 0%, transparent 50%), radial-gradient(800px 500px at 100% 0%, rgba(231, 177, 90, 0.16) 0%, transparent 46%), linear-gradient(165deg, #1a1612 0%, #12100e 55%, #0d0c0a 100%)",
    "--float": "linear-gradient(135deg, #e7b15a 0%, #c4622d 100%)",
    "--nav": "rgba(20, 17, 14, 0.82)",
    "--line": "rgba(246, 240, 230, 0.14)",
    "--shadow": "0 18px 40px rgba(0, 0, 0, 0.35)",
    "--wipe": "#f3ecdf",
};

const setCustomProperties = (mode) => {
    const root = document.documentElement;
    const entries = Object.entries(mode === "dark" ? darkModeProperties : lightModeProperties);
    entries.forEach(([key, value]) => root.style.setProperty(key, value));
    root.dataset.theme = mode;
};

export default function CustomizedSwitches() {
    const [darkMode, setDarkMode] = useState(false);
    const [wipe, setWipe] = useState(null);

    useEffect(() => {
        const preferredTheme = localStorage.getItem("preferredTheme");
        const mode = preferredTheme === "dark" ? "dark" : "light";
        setDarkMode(mode === "dark");
        setCustomProperties(mode);
    }, []);

    const toggleDarkMode = () => {
        const nextIsDark = !darkMode;
        const mode = nextIsDark ? "dark" : "light";
        const color = nextIsDark ? darkModeProperties["--background"] : lightModeProperties["--background"];
        setWipe({ color, id: Date.now() });
        window.setTimeout(() => {
            setDarkMode(nextIsDark);
            setCustomProperties(mode);
            localStorage.setItem("preferredTheme", mode);
        }, 430);
        window.setTimeout(() => setWipe(null), 980);
    };

    return (
        <ThemeProvider theme={theme}>
            <IconButton className="theme-toggle" sx={{ ml: 1 }} onClick={toggleDarkMode} color="inherit" aria-label="Toggle color theme">
                {darkMode ? <WbSunnyIcon sx={{ color: "var(--icons)" }} /> : <NightsStayIcon sx={{ color: "var(--icons)" }} />}
            </IconButton>
            {wipe && createPortal(
                <div key={wipe.id} className="theme-wipe" style={{ background: wipe.color }} />,
                document.body
            )}
        </ThemeProvider>
    );
}
