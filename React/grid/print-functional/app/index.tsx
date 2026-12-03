import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, Inject, ColumnsDirective, ColumnDirective, Sort, DetailRow, Toolbar, HierarchyGridPrintMode, Page, ToolbarItems, FilterSettingsModel, EditSettingsModel, Filter, Edit } from '@syncfusion/ej2-react-grids';
import { employeeData, hierarchyOrderdata, customerData } from '../data';
import { updateSampleSection } from './sample-base';
import { ToolbarComponent, ItemsDirective, ItemDirective } from '@syncfusion/ej2-react-navigations';
import { removeClass, addClass } from '@syncfusion/ej2-base';


function Print() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let grid: GridComponent;
    const filterSettings: FilterSettingsModel = {type: 'Excel'};
    const toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Print'];
    const editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    const firstnameRule: Object = { required: true, minLength: 5};
    const employeeidRules: Object = { required: true, number: true };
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
        hierarchyPrintMode: 'All',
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
    function click(e: MouseEvent): void {
        let element: HTMLElement = e.target as HTMLElement;

        if (!element.classList.contains('e-tbar-btn-text') && !element.classList.contains('e-tbar-btn')) {
            return;
        }

        element = (element.tagName === 'BUTTON' ? element.firstElementChild : element) as HTMLElement;
        removeClass([].slice.apply(document.getElementsByClassName('e-ghidden')), 'e-ghidden');
        addClass([element.parentElement.parentElement], 'e-ghidden');
        grid.hierarchyPrintMode = grid.childGrid.hierarchyPrintMode = element.innerHTML as HierarchyGridPrintMode;
    }
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='e-statustext'>Select Hierarchy PrintMode</div>
                <ToolbarComponent id="toolbar" onClick={click.bind(this)} >
                    <ItemsDirective>
                        <ItemDirective text="Expanded" />
                        <ItemDirective text="All" cssClass="e-ghidden" />
                        <ItemDirective text="None" />
                    </ItemsDirective>
                </ToolbarComponent>
                <br />
                <GridComponent ref={r => grid = r} dataSource={employeeData} childGrid={childGrid} editSettings={editSettings} allowFiltering={true} filterSettings={filterSettings} toolbar={toolbar}
                    allowSorting={true} hierarchyPrintMode={'All'} cssClass={document.querySelector('.fluent2-highcontrast') ? 'e-print-fluent2-highcontrast' : ''}>
                    <ColumnsDirective>
                        <ColumnDirective field='EmployeeID' headerText='Employee ID' width='125' textAlign='Right' validationRules={employeeidRules} isPrimaryKey={true}/>
                        <ColumnDirective field='FirstName' headerText='Name' width='125' validationRules={firstnameRule}/>
                        <ColumnDirective field='Title' headerText='Title' width='180' />
                        <ColumnDirective field='HireDate' headerText='Hire Date' width='135' format='yMd' textAlign='Right' editType='datepickeredit'/>
                        <ColumnDirective field='ReportsTo' headerText='Reports To' width='135' textAlign='Right' />
                    </ColumnsDirective>
                    <Inject services={[DetailRow, Toolbar, Sort, Page, Filter, Edit]} />
                </GridComponent>
            </div>


        </div>
    )
}
export default Print;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Print />);