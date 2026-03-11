'use client'
import MenuModel from "@/model/menu-model";
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar } from "@mui/material";
import SubMenuComponent from "./sub-menu-component";
import { Settings, Home } from '@mui/icons-material';
import { useMenuStore } from '@/store/menu/menu-store';
import { redirect } from "next/navigation";

const MenuComponent: React.FC = () => {
    const drawerWidth = 240

    const isMenuOpen = useMenuStore((state) => state.isMenuOpen);
    const closeMenu = useMenuStore((state) => state.closeMenu);
    const openMenu = useMenuStore((state) => state.openMenu);

    const handleDrawerToggle = () => {
        isMenuOpen ? closeMenu() : openMenu();
    }

    const menuItems = [
        { text: 'Principal', icon: <Home />, path: '/' },
        {
            text: 'Parametrización y Control',
            icon: <Settings />,
            path: '',
            subMenus: [{
                text: 'Catalogo de Administración Empresa por Cafetería',
                icon: <Settings />,
                path: '/catalogos/administracion-empresa-por-cafeteria',
            }] as MenuModel[]
        },
    ] as MenuModel[]

    const menuHandleClick = (path: string) => () => {
        if (path) {
            redirect(path);
        }
    };

    return (
        <Drawer
            variant="persistent"
            open={isMenuOpen}
            onClose={handleDrawerToggle}
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                },
            }}
        >
            <Toolbar />
            <Box sx={{ overflow: 'auto' }}>
                <List>
                    {menuItems.map((item, index) => {
                        if (item.subMenus?.length) {
                            return (
                                <SubMenuComponent key={index} index={index} menu={item} />
                            )
                        }
                        return (
                            <ListItem key={index} >
                                <ListItemButton onClick={menuHandleClick(item.path)}>
                                    <ListItemIcon>
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText primary={item.text} />
                                </ListItemButton>
                            </ListItem>
                        )
                    })}
                </List>
            </Box>
        </Drawer>
    )
}

export default MenuComponent;