import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Aggregate, Edit, Toolbar, Group, AggregateColumnsDirective, FilterSettingsModel, Filter, AggregateColumnDirective, AggregateDirective, AggregatesDirective } from '@syncfusion/ej2-react-grids';
import { data } from '../data';
import { updateSampleSection } from './sample-base';

function ReactiveAggregate() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  function footerSum(props): any {
    return (<span>Sum: {props.Sum}</span>)
  }
  function groupFooterSum(props): any {
    return (<span>Sum: {props.Sum}</span>)
  }
  function groupcFooterAvg(props): any {
    return (<span>Average: {props.Average}</span>)
  }
  const pageSettings: Object = { pageCount: 5 };
  const filterSettings: FilterSettingsModel = {type: 'Excel'};
  const groupSettings: Object = { showDropArea: false, columns: ['CustomerID'] };
  const toolbarOptions: any = ['Delete', 'Update', 'Cancel'];
  const editSettings: any = { allowEditing: true, allowDeleting: true, mode: 'Batch' };
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GridComponent dataSource={data} allowPaging={true} pageSettings={pageSettings} toolbar={toolbarOptions} allowFiltering={true} filterSettings={filterSettings} editSettings={editSettings} allowGrouping={true} groupSettings={groupSettings}>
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
                <AggregateColumnDirective field='Freight' type='Sum' format='C2' footerTemplate={footerSum}> </AggregateColumnDirective>
              </AggregateColumnsDirective>
            </AggregateDirective>
            <AggregateDirective>
              <AggregateColumnsDirective>
                <AggregateColumnDirective field='Freight' type='Sum' format='C2' groupFooterTemplate={groupFooterSum}> </AggregateColumnDirective>
              </AggregateColumnsDirective>
            </AggregateDirective>
            <AggregateDirective>
              <AggregateColumnsDirective>
                <AggregateColumnDirective field='Freight' type='Average' format='C2' groupCaptionTemplate={groupcFooterAvg}> </AggregateColumnDirective>
              </AggregateColumnsDirective>
            </AggregateDirective>
          </AggregatesDirective>
          <Inject services={[Page, Aggregate, Edit, Toolbar, Group, Filter]} />
        </GridComponent>
      </div>
    </div>
  )
}
export default ReactiveAggregate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ReactiveAggregate />);