import { createRoot } from 'react-dom/client';
import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Inject, Sort, Filter, Edit, Toolbar, VirtualScroll,
    FilterSettingsModel, EditSettingsModel, ExcelExport, PdfExport, LoadEventArgs
} from '@syncfusion/ej2-react-grids';
import { groceryProducts } from '../data';
import { updateSampleSection } from './sample-base';
import { ClickEventArgs } from '@syncfusion/ej2-react-navigations';

function RowNumber() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let grid: GridComponent;
    const filterSettings: FilterSettingsModel = { type: 'CheckBox' };
    const editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' };
    const toolbarOptions: string[] = ['Delete', 'Update', 'Cancel', 'ExcelExport', 'PdfExport'];

    const availableStockTemplate = (props: any) => {
        return <span>{props.AvailableStock} {props.Unit}</span>;
    };

    const soldStockTemplate = (props: any) => {
        return <span>{props.SoldStock} {props.Unit}</span>;
    };

    function toolbarClick(args: ClickEventArgs): void {
        switch (args.item.id) {
            case grid.element.id + '_pdfexport':
                grid.pdfExport();
                break;
            case grid.element.id + '_excelexport':
                grid.excelExport();
                break;
        }
    }

    function load(args: LoadEventArgs) {
        if (args) {
            args.enableSeamlessScrolling = true;
        }
    }

    const actionBegin = (args: any): void => {
        if (args.requestType === 'save' && args.action === 'add') {
            if (args.data.Category === 'Beverages' || args.data.Category === 'Dairy Products') { args.data.Unit = 'Litre'; }
            else if (args.data.Category === 'Fruits' || args.data.Category === 'Vegetables' ||
                args.data.Category === 'Nuts' || args.data.Category === 'Rices') {
                args.data.Unit = 'Kg';
            } else {
                args.data.Unit = 'Pack';
            }
        }
    };

    return (
        <div className='control-pane'>
            <div className='control-section row'>
                <GridComponent dataSource={groceryProducts} ref={(g) => { grid = g }} allowSorting={true} allowFiltering={true} allowExcelExport={true} allowPdfExport={true} enableVirtualization={true} filterSettings={filterSettings}
                    toolbar={toolbarOptions} rowHeight={45} editSettings={editSettings} pageSettings={{ pageSize: 50 }} height={365} actionBegin={actionBegin} toolbarClick={toolbarClick} load={load.bind(this)}>
                    <ColumnsDirective>
                        <ColumnDirective type='RowNumber' textAlign='Center'></ColumnDirective>
                        <ColumnDirective field='ProductID' headerText='Product ID' width={120} visible={false} textAlign='Right' isPrimaryKey={true} type='number'></ColumnDirective>
                        <ColumnDirective field='ProductName' headerText='Products' width={160} validationRules={{ required: true }} allowEditing={false}></ColumnDirective>
                        <ColumnDirective field='Category' headerText='Category' width={140} validationRules={{ required: true }} allowEditing={false}></ColumnDirective>
                        <ColumnDirective field='SellingPrice' headerText='Price' width={130} format='C' textAlign='Right' editType='numericedit' validationRules={{ required: true, min: 0 }} filter={{ type: 'Menu' }} edit={{ params: { showSpinButton: false } }}></ColumnDirective>
                        <ColumnDirective field='AvailableStock' headerText='In-Stock' width={120} textAlign='Right' template={availableStockTemplate} editType='numericedit' validationRules={{ required: true, min: 0 }} filter={{ type: 'Menu' }} edit={{ params: { showSpinButton: false } }}></ColumnDirective>
                        <ColumnDirective field='SoldStock' headerText='Sold' width={120} textAlign='Right' template={soldStockTemplate} editType='numericedit' validationRules={{ required: true, min: 0 }} filter={{ type: 'Menu' }} edit={{ params: { showSpinButton: false } }}></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Sort, Filter, Edit, Toolbar, VirtualScroll, ExcelExport, PdfExport]} />
                </GridComponent>
            </div>


        </div>
    );
}

export default RowNumber;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RowNumber />);