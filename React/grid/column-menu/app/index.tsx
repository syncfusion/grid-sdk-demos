import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Resize, Group, Sort, ColumnMenu, Filter, Page, Inject, Toolbar, ToolbarItems, EditSettingsModel, Edit, ColumnMenuClickEventArgs, SelectionSettingsModel } from '@syncfusion/ej2-react-grids';
import { GroupSettingsModel, FilterSettingsModel } from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { SampleBase } from './sample-base';

import { ChangeEventArgs, DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { PropertyPane } from './property-pane';

export class ColumnMenuSample extends SampleBase<{}, {}> {
    public grid: GridComponent;
    public groupOptions: GroupSettingsModel = { showGroupedColumn: true };
    public filterSettings: FilterSettingsModel = { type: "CheckBox" };
    public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
    public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    public selectionSettings: SelectionSettingsModel= { allowColumnSelection: true };
    public customeridRule: Object = { required: true, minLength: 5};
    public orderidRules: Object = { required: true, number: true };
    public freightRules: Object = { required: true, min: 0 };
    public columnMenuOptions: { [key: string]: Object }[] = [
        { id: 'Default', text: 'Default' },
        { id: 'Custom', text: 'Custom' },
    ];
    public columnMenuClick(args: ColumnMenuClickEventArgs) {
        if (args.item.id === 'select_column') {
            this.grid.selectionModule.selectColumn(args.column.index);
            // custom function
        } else if (args.item.id === 'clear_column') {
            // custom function
            this.grid.selectionModule.clearColumnSelection();
        }
    }
    public change(e:ChangeEventArgs) {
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
            this.grid.columnMenuClick = this.columnMenuClick;
            this.grid.columnMenuItems = columnMenuItems;
        } else {
            this.grid.columnMenuClick = undefined;
            this.grid.columnMenuItems = undefined;
        }
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent id='gridcomp' ref={g => this.grid = g} dataSource={orderDetails} allowPaging={true} allowGrouping={true} allowSorting={true} selectionSettings={this.selectionSettings} editSettings={this.editSettings} toolbar={this.toolbar} allowFiltering={true} showColumnMenu={true} groupSettings={this.groupOptions} filterSettings={this.filterSettings} >
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='200' textAlign='Right' showInColumnChooser={false} validationRules={this.orderidRules} isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='200' validationRules={this.customeridRule}></ColumnDirective>
                            <ColumnDirective field='Freight' headerText='Freight' width='150' format='C2' textAlign='Right' validationRules={this.freightRules} editType='numericedit'/>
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
                            <DropDownListComponent id="columnmenu" width="120px" index={0} change={this.change.bind(this)} dataSource={this.columnMenuOptions} fields={{ text: 'text', value: 'id' }}/>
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
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ColumnMenuSample />);