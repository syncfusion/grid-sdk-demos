import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Sort, Page, Aggregate, Edit, Toolbar, Group, AggregateColumnsDirective, FilterSettingsModel, Filter, AggregateColumnDirective, AggregateDirective, AggregatesDirective} from '@syncfusion/ej2-react-grids';
import { data } from '../data';
import { SampleBase } from './sample-base';

export class ReactiveAggregate extends SampleBase<{}, {}> { 
  public footerSum(props):any{
    return(<span>Sum: {props.Sum}</span>)
  } 
  public groupFooterSum(props):any{
    return(<span>Sum: {props.Sum}</span>)
  }
  public groupcFooterAvg(props):any{
    return(<span>Average: {props.Average}</span>)
  } 
  public pageSettings: Object = { pageCount: 5};
  public filterSettings: FilterSettingsModel = {type: 'Excel'};
  public groupSettings: Object = {showDropArea:false, columns:['CustomerID']};
  public toolbarOptions: any = ['Delete', 'Update', 'Cancel'];
  public editSettings: any = { allowEditing: true, allowDeleting: true, mode: 'Batch' };
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GridComponent dataSource={data} allowPaging={true} pageSettings={this.pageSettings} allowSorting={true} allowFiltering={true} filterSettings={this.filterSettings} toolbar={this.toolbarOptions} editSettings={this.editSettings} allowGrouping={true} groupSettings={this.groupSettings}>
            <ColumnsDirective>             
            <ColumnDirective field='OrderID' headerText='Customer Name' isPrimaryKey={true} width='150'></ColumnDirective>
              <ColumnDirective field='CustomerID' headerText='Customer ID' width='150'></ColumnDirective>
              <ColumnDirective field='Freight' headerText='Freight' editType='numericedit' width='120' format='C2' textAlign='Right' ></ColumnDirective>
              <ColumnDirective field='OrderDate' headerText='Order Date' editType='datepickeredit' format='yMd' width='170' ></ColumnDirective>
              <ColumnDirective field='ShipCountry' headerText='Ship Country' editType='dropdownedit' width='150'></ColumnDirective>
            </ColumnsDirective>
            <AggregatesDirective>
                <AggregateDirective>
                  <AggregateColumnsDirective>
                  <AggregateColumnDirective field='Freight' type='Sum' format='C2' footerTemplate={this.footerSum}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                  </AggregateDirective>
                  <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='Freight' type='Sum' format='C2' groupFooterTemplate={this.groupFooterSum}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                  </AggregateDirective>
                  <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='Freight' type='Average' format='C2' groupCaptionTemplate={this.groupcFooterAvg}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                </AggregateDirective>
            </AggregatesDirective>
            <Inject services={[Page,Aggregate, Edit, Toolbar, Group, Sort, Filter]} />
          </GridComponent>
        </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ReactiveAggregate />);