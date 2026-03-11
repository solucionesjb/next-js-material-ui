import TableDataModel from "./table-data-model";

export default interface HeadCell {
    disablePadding: boolean;
    id: keyof TableDataModel;
    label: string;
    numeric: boolean;
}