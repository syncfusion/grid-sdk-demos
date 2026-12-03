import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, Edit, Inject, Filter,Sort, Selection, Group } from '@syncfusion/ej2-react-grids';
import { data } from '../data';
import { SampleBase } from './sample-base';


export class KeyboardNavigation extends SampleBase<{}, {}> {
  public toolbarOptions: any = ['Add', 'Edit', 'Delete','Update','Cancel'];
  public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Normal'  };
  public editparams: any = { params: { popupHeight: '300px' } };
  public validationRules = { required: true };
  public orderidRules: Object = { required: true, number: true };
  public pageSettings: Object = { pageCount: 5 };
  public filterSettings: any = { type: 'Menu' };
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GridComponent dataSource={data} toolbar={this.toolbarOptions} allowPaging={true} allowFiltering={true} editSettings={this.editSettings} pageSettings={this.pageSettings} filterSettings={{ type: 'Menu' }} 
          allowSorting = {true} allowGrouping ={true} selectionSettings={{ type: 'Multiple' }}>
            <ColumnsDirective>
              <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' validationRules={this.orderidRules} isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' validationRules={this.validationRules}></ColumnDirective>
              <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' editType='numericedit'></ColumnDirective>
              <ColumnDirective field='OrderDate' headerText='Order Date' textAlign='Right' editType='datepickeredit' format='yMd' width='170' allowGrouping={false} ></ColumnDirective>
              <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit' edit={this.editparams} ></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Page, Toolbar, Edit, Filter, Sort, Group, Selection]} />
          </GridComponent>
          <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our 
            <a target="_blank"
              href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
        </div>
      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<KeyboardNavigation />);