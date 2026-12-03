import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, ToolbarItems, ColumnChooser, Inject, Sort, FilterSettingsModel, EditSettingsModel, Filter, Edit, ColumnChooserSettingsModel } from '@syncfusion/ej2-react-grids';
import { orderedData } from '../data';
import { SampleBase } from './sample-base';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';

const SAMPLE_CSS = `
 #immediateContainer {
    padding-bottom: 10px;
    padding-left: 10px;
    display: flex;
    justify-content: flex-end;
}`;
export class ColChooser extends SampleBase<{}, {}> {
    public gridInstance!: GridComponent;
    public filterSettings: FilterSettingsModel = {type: 'CheckBox'};
    public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    public columnChooserSettings: ColumnChooserSettingsModel = { mode: 'Immediate' };  
    public customeridRule: Object = { required: true, minLength: 5};
    public orderidRules: Object = { required: true, number: true };
    public freightRules: Object = { required: true, min: 0 };
    public toolbarOptions: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'];
    public checkboxOnChange = (args: ChangeEventArgs): void => {
        if (args.checked) {
            this.gridInstance.columnChooserSettings = { mode: 'Immediate' };
        } else {
            this.gridInstance.columnChooserSettings = { mode: 'Default' };
        }
    };
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <style>
                        {SAMPLE_CSS}
                    </style>
                    <div id="immediateContainer">
                        <CheckBoxComponent label='Immediate Column Chooser Mode' labelPosition='After' checked={true} change={this.checkboxOnChange}></CheckBoxComponent>
                    </div>
                    <GridComponent dataSource={orderedData} ref={grid => this.gridInstance = grid} toolbar={this.toolbarOptions} allowPaging={true} showColumnChooser={true} pageSettings={{ pageCount: 5 }} allowSorting={true} editSettings={this.editSettings} allowFiltering={true} filterSettings={this.filterSettings}
                        columnChooserSettings={this.columnChooserSettings} clipMode='EllipsisWithTooltip'>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' showInColumnChooser={false} validationRules={this.orderidRules} isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' showInColumnChooser={false} validationRules={this.customeridRule}></ColumnDirective>
                            <ColumnDirective field='OrderDate' headerText='Order Date' width='130' format='yMd' textAlign='Right' editType='datepickeredit' validationRules={{ required: true }}/>
                            <ColumnDirective field='ShippedDate' headerText='Shipped Date' width='130' format='yMd' textAlign='Right' editType='datepickeredit' validationRules={{ required: true }} />
                            <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' validationRules={this.freightRules} editType='numericedit'/>
                            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Toolbar, Page, ColumnChooser, Sort, Filter, Edit]} />
                    </GridComponent>
                </div>
            </div >
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ColChooser />);