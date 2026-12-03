import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    GridComponent, Inject, ColumnsDirective, ColumnDirective, DetailRow, Toolbar,
    PdfExport, ExcelExport, Page
} from '@syncfusion/ej2-react-grids';
import { employeeData, hierarchyOrderdata, customerData } from '../data';
import { updateSampleSection } from './sample-base';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

function HierarchyExport() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let grid: GridComponent;
    const secondChildGrid: any = {
        dataSource: customerData,
        queryString: 'CustomerID',
        columns: [
            { field: 'CustomerID', headerText: 'Customer ID', textAlign: 'Right', width: 75 },
            { field: 'ContactName', headerText: 'Contact Name', width: 100 },
            { field: 'Address', headerText: 'Address', width: 120 },
            { field: 'Country', headerText: 'Country', width: 100 }
        ]
    };
    const childGrid: any = {
        dataSource: hierarchyOrderdata,
        queryString: 'EmployeeID',
        allowPaging: true,
        pageSettings: { pageSize: 6, pageCount: 5 },
        columns: [
            { field: 'OrderID', headerText: 'Order ID', textAlign: 'Right', width: 120 },
            { field: 'ShipCity', headerText: 'Ship City', width: 120 },
            { field: 'Freight', headerText: 'Freight', width: 120 },
            { field: 'ShipName', headerText: 'Ship Name', width: 150 }
        ],
        childGrid: secondChildGrid
    };

    function toolbarClick(args: ClickEventArgs): void {
        if (args.item.id === 'MasterDetailsExport_excelexport') {
            grid.excelExport({ hierarchyExportMode: 'All' } as any);
        }
        if (args.item.id === 'MasterDetailsExport_pdfexport') {
            grid.pdfExport({ hierarchyExportMode: 'All' });
        }
    }

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent id='MasterDetailsExport' ref={r => grid = r} dataSource={employeeData} childGrid={childGrid} toolbar={['PdfExport', 'ExcelExport']}
                    allowPdfExport={true} allowExcelExport={true} toolbarClick={toolbarClick.bind(this)}>
                    <ColumnsDirective>
                        <ColumnDirective field='EmployeeID' headerText='Employee ID' width='125' textAlign='Right' />
                        <ColumnDirective field='FirstName' headerText='Name' width='125' />
                        <ColumnDirective field='Title' headerText='Title' width='180' />
                        <ColumnDirective field='HireDate' headerText='Hire Date' width='135' format='yMd' textAlign='Right' />
                        <ColumnDirective field='ReportsTo' headerText='Reports To' width='135' textAlign='Right' />
                    </ColumnsDirective>
                    <Inject services={[DetailRow, Toolbar, PdfExport, ExcelExport, Page]} />
                </GridComponent>
            </div>
        </div>
    )
}
export default HierarchyExport;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<HierarchyExport />);