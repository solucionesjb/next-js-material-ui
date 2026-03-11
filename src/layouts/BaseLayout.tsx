'use client'
import AppBarComponent from '@/components/app-bar-component/app-bar-component'
import MenuComponent from '@/components/menu/menu-component'
import { CssBaseline, Box } from '@mui/material'

export const BaseLayout: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBarComponent />
            <MenuComponent />
            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                {children}
            </Box>
        </Box>
    )
}

export default BaseLayout