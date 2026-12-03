import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, RowDD, Inject, Sort, Toolbar, ToolbarItems, FilterSettingsModel, EditSettingsModel, Filter, Edit} from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { SampleBase } from './sample-base';

export class Source extends SampleBase<{}, {}> {
    public grid: GridComponent | null;
    public destGrid: GridComponent | null;
    public filterSettings: FilterSettingsModel = {type: 'Excel'};
    public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
    public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    public customeridRule: Object = { required: true, minLength: 5};
    public orderidRules: Object = { required: true, number: true };
    public freightRules: Object = { required: true, min: 0 };
    public data: Object[] = orderDetails;
    public destData: Object[] = [];
    public rowDropSettings: Object = { targetID: 'DestGrid' };
    public srcSelectionSettings: Object = { type: 'Multiple' };
    public destSelectionSettings: Object = { type: 'Multiple' };
    public rowDropSettings2: Object = { targetID: 'Grid' };
    public rowDragStart = () => {
        if (this.destGrid.isEdit) {
            if (this.destGrid.editModule.formObj.validate()) {
                this.destGrid.endEdit();
            } else {
                this.destGrid.closeEdit();
            }
        }
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <p>Drag and Drop Rows between two Grids</p>
                    <div style={{ display: 'inline-block' }}>
                        <div style={{ float: 'left', width: '49%' }}>
                            <GridComponent ref={(g) => {this.grid = g;}} id="Grid" dataSource={this.data} allowPaging={true} pageSettings={{ pageCount: 1 }} allowSorting={true} editSettings={this.editSettings} allowFiltering={true} filterSettings={this.filterSettings} toolbar={this.toolbar} allowRowDragAndDrop={true} rowDropSettings={this.rowDropSettings} selectionSettings={this.srcSelectionSettings}>
                                <ColumnsDirective>
                                <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' validationRules={this.orderidRules} isPrimaryKey={true} type='number'></ColumnDirective>
                                <ColumnDirective field='CustomerName' headerText='Customer Name' width='130' validationRules={this.customeridRule} type='string'></ColumnDirective>
                                <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' validationRules={this.freightRules} editType='numericedit' type='number' />
                                </ColumnsDirective>
                                <Inject services={[Page, RowDD, Sort, Toolbar, Filter, Edit]} />
                            </GridComponent>
                        </div>
                        <div style={{ float: 'right', width: '49%' }}>
                            <GridComponent ref={(g) => {this.destGrid = g;}} dataSource={this.destData} id="DestGrid" allowPaging={true} pageSettings={{ pageCount: 2 }} allowSorting={true} editSettings={this.editSettings} allowFiltering={true} filterSettings={this.filterSettings} toolbar={this.toolbar} allowRowDragAndDrop={true} rowDropSettings={this.rowDropSettings2} selectionSettings={this.destSelectionSettings}>
                                <ColumnsDirective>
                                <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' validationRules={this.orderidRules} isPrimaryKey={true} type='number'></ColumnDirective>
                                <ColumnDirective field='CustomerName' headerText='Customer Name' width='130' validationRules={this.customeridRule} type='string'></ColumnDirective>
                                <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' validationRules={this.freightRules} editType='numericedit' type='number' />
                                </ColumnsDirective>
                                <Inject services={[Page, RowDD, Sort, Toolbar, Filter, Edit]} />
                            </GridComponent>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Source />);