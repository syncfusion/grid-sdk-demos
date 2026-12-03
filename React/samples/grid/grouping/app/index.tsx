import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Group, Edit, Toolbar, Sort, Inject, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { orderDataSource } from '../data';
import { SampleBase } from './sample-base';
import { DialogComponent } from '@syncfusion/ej2-react-popups';

let refresh: Boolean;
export class Grouping extends SampleBase<{}, {}> {
    public toolbarOptions: any = ['Edit', 'Update', 'Cancel'];
    public editSettings: any = { allowEditing: true };
    public editparams: any = { params: { popupHeight: '300px' } };
    public validationRule: Object = { required: true};
    public orderidRules: Object = { required: true, number: true };
    public format: any = {type:'dateTime',format:'M/d/y hh:mm a'};
    public filterSettings: FilterSettingsModel = {type: 'Excel'};
    public groupOptions: Object = { showGroupedColumn: false, columns: ['ShipCountry'] };
    private gridInstance: GridComponent;
    private visible = false;
    private animationSettings: Object = { effect: 'None' };
    private alertDialogInstance: DialogComponent;
    private alertButtons = [{
        click: () => {  
            this.alertDialogInstance.hide();
        },
        buttonModel: { content: 'OK', isPrimary: true }
    }];
    public dataBound() {
        if(refresh) {
            this.gridInstance.groupColumn('ShipCountry');
            refresh = false;
        }
    }
    public load() {
        refresh = (this as any).refreshing;
    }
    public columnDragStart(args: any) {
        if (args.column.field === 'OrderDate') {
            this.alertDialogInstance.show();
        }
    }
    public created() {
        this.gridInstance.on('columnDragStart', this.columnDragStart, this);
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent dataSource={orderDataSource} allowPaging={true} ref={ grid => this.gridInstance = grid} toolbar={this.toolbarOptions} pageSettings={{ pageCount: 5 }} allowFiltering={true} filterSettings={this.filterSettings} editSettings={this.editSettings} allowGrouping={true} groupSettings={this.groupOptions} allowSorting={true} height="320"
                    dataBound={this.dataBound.bind(this)} load={this.load} created={this.created}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='140' textAlign='Right' validationRules={this.orderidRules} isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' validationRules={this.validationRule}></ColumnDirective>
                            <ColumnDirective field='Freight' headerText='Freight' width='140' format='C2' textAlign='Right' editType='numericedit' ></ColumnDirective>
                            <ColumnDirective field='OrderDate' headerText='Order Date' editType='datetimepickeredit' allowGrouping={false} format= {this.format} width='160' ></ColumnDirective>
                            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit' edit={this.editparams} ></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Page, Group, Sort, Edit, Toolbar, Filter]} />
                    </GridComponent>
                    <DialogComponent id="alertDialog" header='Grouping' visible={this.visible} animationSettings={this.animationSettings} width='300px' content='Grouping is disabled for this column' ref={alertdialog => this.alertDialogInstance = alertdialog} target='.control-section' buttons={this.alertButtons} ></DialogComponent>
                    <div className="e-dsalign">Source:
                    <a href="https://en.wikipedia.org/wiki/List_of_prolific_inventors" target='_blank'>Wikipedia: List of Prolific inventors</a>
                    </div>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Grouping />);