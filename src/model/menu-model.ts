export default interface MenuModel {
    text: string;
    path: string;
    icon: React.ReactNode;
    subMenus: MenuModel[];
}