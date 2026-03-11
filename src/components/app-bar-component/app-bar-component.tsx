'use client'
import * as React from 'react'
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import { ColorModeContext } from '@/context/ColorContext'
import { useTheme } from '@mui/material/styles'
import { useMenuStore } from '@/store/menu/menu-store'

const AppBarComponent = () => {
    const isMenuOpen = useMenuStore((state) => state.isMenuOpen);
    const closeMenu = useMenuStore((state) => state.closeMenu);
    const openMenu = useMenuStore((state) => state.openMenu);
    const colorMode = React.useContext(ColorModeContext)

    const handleDrawerToggle = () => {
        isMenuOpen ? closeMenu() : openMenu();
    }
    const theme = useTheme();

    return (
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
            <Toolbar>
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                    sx={{ marginRight: 2 }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" noWrap component="div">
                    Dashboard
                </Typography>
                {/* Theme switch button */}
                <IconButton color="inherit" onClick={colorMode.toggleColorMode}>
                    {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
                </IconButton>
            </Toolbar>
        </AppBar>)
}

export default AppBarComponent;