'use client'
import { ThemeProvider, createTheme, CssBaseline, PaletteMode } from '@mui/material'
import { useContext, useEffect, useState, useMemo, createContext } from 'react'

export const ColorModeContext = createContext({ toggleColorMode: () => { } })

export const ColorModeProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [mode, setMode] = useState<PaletteMode>('light')
    const [isInitialized, setIsInitialized] = useState<boolean>(false);

    useEffect(() => {
        const savedMode = localStorage.getItem("mode") as PaletteMode | null;
        const initialMode = savedMode || "light";

        setMode(initialMode);
        setIsInitialized(true);
    }, []);

    const colorMode = useMemo(
        () => ({
            toggleColorMode: () => {
                setMode(prevMode => {
                    const newMode = prevMode === 'light' ? 'dark' : 'light';
                    localStorage.setItem("mode", newMode);
                    return newMode;
                });
            },
        }),
        [],
    )

    const theme = useMemo(() => createTheme({ palette: { mode } }), [mode])

    return (
        <ColorModeContext.Provider value={colorMode}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ColorModeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ColorModeProvider");
    }
    return context;
};