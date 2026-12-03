import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Resize, Group, Sort, ColumnMenu, Filter, Page, Inject, Toolbar, ToolbarItems, EditSettingsModel, Edit, SelectionSettingsModel, ColumnMenuClickEventArgs } from '@syncfusion/ej2-react-grids';
import { GroupSettingsModel, FilterSettingsModel } from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { updateSampleSection } from './sample-base';

import { ChangeEventArgs, DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { PropertyPane } from './property-pane';

function ColumnMenuSample() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let grid: GridComponent;
    const groupOptions: GroupSettingsModel = { showGroupedColumn: true };
    const filterSettings: FilterSettingsModel = { type: "CheckBox" };
    const toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
    const editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    const selectionSettings: SelectionSettingsModel= { allowColumnSelection: true };
    const customeridRule: Object = { required: true, minLength: 5};
    const orderidRules: Object = { required: true, number: true };
    const freightRules: Object = { required: true, min: 0 };
    const columnMenuOptions: { [key: string]: Object }[] = [
        { id: 'Default', text: 'Default' },
        { id: 'Custom', text: 'Custom' },
    ];
    function columnMenuClick(args: ColumnMenuClickEventArgs) {
        if (args.item.id === 'select_column') {
            grid.selectionModule.selectColumn(args.column.index);
            // custom function
        } else if (args.item.id === 'clear_column') {
            // custom function
            grid.selectionModule.clearColumnSelection();
        }
    }
    function change(e:ChangeEventArgs) {
        let gridMenuOption: any = e.value;
        if (gridMenuOption === 'Custom') {
            let columnMenuItems: any = [
                'SortAscending',
                'SortDescending',
                'Group',
                'Ungroup',
                'Filter',
                { text: 'Select Column', id: 'select_column' },
                { text: 'Clear column selection', id: 'clear_column' },
            ];
            grid.columnMenuClick = columnMenuClick;
            grid.columnMenuItems = columnMenuItems;
        } else {
            grid.columnMenuClick = undefined;
            grid.columnMenuItems = undefined;
        }
    }
    return (
        <div className='control-pane'>
            <div className='col-md-9 control-section'>
                <GridComponent id='gridcomp' ref={g => grid = g} dataSource={orderDetails} allowPaging={true} allowGrouping={true} allowSorting={true} selectionSettings={selectionSettings} editSettings={editSettings} toolbar={toolbar} allowFiltering={true} showColumnMenu={true} groupSettings={groupOptions} filterSettings={filterSettings} >
                    <ColumnsDirective>
                        <ColumnDirective field='OrderID' headerText='Order ID' width='200' textAlign='Right' showInColumnChooser={false} validationRules={orderidRules} isPrimaryKey={true}></ColumnDirective>
                        <ColumnDirective field='CustomerName' headerText='Customer Name' width='200' validationRules={customeridRule}></ColumnDirective>
                        <ColumnDirective field='Freight' headerText='Freight' width='150' format='C2' textAlign='Right' validationRules={freightRules} editType='numericedit'/>
                        <ColumnDirective field='ShipCountry' headerText='Ship Country' width='200' editType='dropdownedit'></ColumnDirective>
                        <ColumnDirective field='ShipCity' headerText='Ship City' width='200'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Resize, Group, Sort, ColumnMenu, Filter, Page, Edit, Toolbar]} />
                </GridComponent>
            </div>
            <div className='col-md-3 property-section'>
                <PropertyPane title='Properties'>
                    <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%', marginBottom: '20px' }}>
                    <tbody>
                        <tr>
                        <td>
                            <div>Column menu</div>
                        </td>
                        <td>
                            <div>
                            <DropDownListComponent id="columnmenu" width="120px" index={0} change={change.bind(this)} dataSource={columnMenuOptions} fields={{ text: 'text', value: 'id' }}/>
                            </div>
                        </td>
                        </tr>
                    </tbody>
                    </table>
                </PropertyPane>
            </div>
        </div>
    )
}
export default ColumnMenuSample;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ColumnMenuSample />);