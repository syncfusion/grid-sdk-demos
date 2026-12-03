import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective,Selection, RowDD, Group, Inject, Sort, Toolbar, ToolbarItems, FilterSettingsModel, EditSettingsModel, Filter, Edit } from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { SampleBase } from './sample-base';
import { DialogComponent } from '@syncfusion/ej2-react-popups';

export class DragWithinGrid extends SampleBase<{}, {}> {
  private gridInstance: GridComponent;
  public filterSettings: FilterSettingsModel = {type: 'Excel'};
  public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
  public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
  public customeridRule: Object = { required: true, minLength: 5};
  public orderidRules: Object = { required: true, number: true };
  public freightRules: Object = { required: true, min: 0 };
  private visible = false;
  private animationSettings: Object = { effect: 'None' };
  private alertDialogInstance: DialogComponent;
  private alertButtons = [{
      click: () => {  
          this.alertDialogInstance.hide();
      },
      buttonModel: { content: 'OK', isPrimary: true }
  }];
  public columnDragStart(args: any) {
    if (args.column.field === 'ShipCountry') {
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
          <GridComponent ref={ grid => this.gridInstance = grid} dataSource={orderDetails} allowRowDragAndDrop={true} allowSorting={true} editSettings={this.editSettings} allowFiltering={true} filterSettings={this.filterSettings} toolbar={this.toolbar} allowGrouping={true} height='400' selectionSettings={{ type: 'Multiple' }} created={this.created}>
            <ColumnsDirective>
              <ColumnDirective field='OrderID' isPrimaryKey={true} headerText='Order ID' width='120' textAlign='Right' validationRules={this.orderidRules} ></ColumnDirective>
              <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' validationRules={this.customeridRule}></ColumnDirective>
              <ColumnDirective field='OrderDate' headerText='Order Date' width='100' format='yMd' textAlign='Right' editType='datepickeredit'/>
              <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' validationRules={this.freightRules} editType='numericedit'/>
              <ColumnDirective field='ShipCity' headerText='Ship City' width='150'></ColumnDirective>
              <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' allowGrouping={false} editType='dropdownedit'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[RowDD, Selection, Group, Sort, Toolbar, Filter, Edit]} />
          </GridComponent>
          <DialogComponent id="alertDialog" header='Grouping' visible={this.visible} animationSettings={this.animationSettings} width='300px' content='Grouping is disabled for this column' ref={alertdialog => this.alertDialogInstance = alertdialog} target='.control-section' buttons={this.alertButtons} ></DialogComponent>
        </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<DragWithinGrid />);