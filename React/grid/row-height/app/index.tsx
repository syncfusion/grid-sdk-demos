import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Toolbar, Inject, Sort, FilterSettingsModel, EditSettingsModel, Filter, Edit } from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { SampleBase } from './sample-base';

import { ClickEventArgs } from '@syncfusion/ej2-navigations';

export class RowHeight extends SampleBase<{}, {}> {

    /**
     * Row height sample
     */
     public filterSettings: FilterSettingsModel = {type: 'Excel'};
     public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
     public customeridRule: Object = { required: true, minLength: 5};
     public orderidRules: Object = { required: true, number: true };
     public freightRules: Object = { required: true, min: 0 };
     public toolbarOptions: any = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 
     { prefixIcon: 'e-small-icon', id: 'big', align: 'Right', tooltipText: 'Row-height-big' },
     { prefixIcon: 'e-medium-icon', id: 'medium', align: 'Right', tooltipText: 'Row-height-medium' },
     { prefixIcon: 'e-big-icon', id: 'small', align: 'Right', tooltipText: 'Row-height-small' }];
    private gridInstance: GridComponent;

    clickHandler(args: ClickEventArgs) {
        if (args.item.id === 'small') {
            this.gridInstance.rowHeight = 20;
        }
        if (args.item.id === 'medium') {
            this.gridInstance.rowHeight = 40;
        }
        if (args.item.id === 'big') {
            this.gridInstance.rowHeight = 60;
        }
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent dataSource={orderDetails} ref={grid => this.gridInstance = grid} rowHeight={20} height={400} editSettings={this.editSettings} allowFiltering={true} filterSettings={this.filterSettings} toolbar={this.toolbarOptions} toolbarClick={this.clickHandler.bind(this)} allowSorting={true}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' validationRules={this.orderidRules} isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' validationRules={this.customeridRule}></ColumnDirective>
                            <ColumnDirective field='OrderDate' headerText='Order Date' width='130' format='yMd' textAlign='Right' editType='datepickeredit'/>
                            <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' validationRules={this.freightRules} editType='numericedit'/>
                            <ColumnDirective field='ShippedDate' headerText='Shipped Date' width='140' format='yMd' textAlign='Right' editType='datepickeredit'/>
                            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit'/>
                        </ColumnsDirective>
                        <Inject services={[Toolbar, Sort, Filter, Edit]} />
                    </GridComponent>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RowHeight />);