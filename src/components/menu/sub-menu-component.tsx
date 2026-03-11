'use client'
import { useState } from 'react';
import { Collapse, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { ExpandLess, ExpandMore, StarBorder } from '@mui/icons-material';
import { redirect } from 'next/navigation';
import MenuModel from '@/model/menu-model';

interface SubMenuComponentProps { index: number, menu: MenuModel }

const SubMenuComponent: React.FC<SubMenuComponentProps> = ({ index, menu }) => {
    const [open, setOpen] = useState(false);

    const menuHandleClick = () => {
        setOpen(!open);
    };

    const subMenuHandleClick = (path: string) => () => {
        redirect(path);
    };

    return (
        <>
            <ListItemButton key={index} onClick={menuHandleClick}>
                <ListItemIcon>
                    {menu.icon}
                </ListItemIcon>
                <ListItemText primary={menu.text} />
                {open ? <ExpandLess /> : <ExpandMore />}
            </ListItemButton>
            <Collapse in={open} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                    {menu.subMenus.map((subMenu, subIndex) => (
                        <ListItemButton sx={{ pl: 4 }} onClick={subMenuHandleClick(subMenu.path)} key={subIndex}>
                            <ListItemIcon>
                                <StarBorder />
                            </ListItemIcon>
                            <ListItemText primary={subMenu.text} />
                        </ListItemButton>
                    ))}
                </List>
            </Collapse>
        </>
    )
}

export default SubMenuComponent;