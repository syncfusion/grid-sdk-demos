import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Resize, Sort, ContextMenu, Page, ExcelExport, PdfExport, Edit, Inject, Filter } from '@syncfusion/ej2-react-grids';
import { GroupSettingsModel, FilterSettingsModel, ContextMenuItem, EditSettingsModel } from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { updateSampleSection } from './sample-base';


function ContextMenuSample() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const filterSettings: FilterSettingsModel = {type: 'Excel'};
    const groupOptions: GroupSettingsModel = { showGroupedColumn: true };
    const contextMenuItems: ContextMenuItem[] = ['AutoFit', 'AutoFitAll',
        'SortAscending', 'SortDescending', 'Copy', 'Edit', 'Delete', 'Save',
        'Cancel', 'PdfExport', 'ExcelExport', 'CsvExport', 'FirstPage', 'PrevPage',
        'LastPage', 'NextPage'];
    const editing: EditSettingsModel = { allowDeleting: true, allowEditing: true }
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent id='gridcomp' dataSource={orderDetails} allowPaging={true} allowSorting={true} allowFiltering={true} filterSettings={filterSettings}
                    allowExcelExport={true} allowPdfExport={true} contextMenuItems={contextMenuItems}
                    editSettings={editing}>
                    <ColumnsDirective>
                        <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' isPrimaryKey={true}></ColumnDirective>
                        <ColumnDirective field='CustomerName' headerText='Customer Name' width='160'></ColumnDirective>
                        <ColumnDirective field='Freight' headerText='Freight' format='C2' textAlign='Right' width='120' editType='numericedit' />
                        <ColumnDirective field='ShipName' headerText='Ship Name' width='200'></ColumnDirective>
                        <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit'></ColumnDirective>
                        <ColumnDirective field='ShipCity' headerText='Ship City' width='150'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Resize, Sort, ContextMenu, Page, ExcelExport, Edit, PdfExport, Filter]} />
                </GridComponent>
            </div>
        </div >
    )
}
export default ContextMenuSample;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ContextMenuSample />);