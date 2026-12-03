import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Sort, Inject, Page, Aggregate, AggregateColumnsDirective, AggregateColumnDirective, AggregateDirective, AggregatesDirective, Toolbar, ToolbarItems, FilterSettingsModel, EditSettingsModel, Filter, Edit } from '@syncfusion/ej2-react-grids';
import { OverallData } from '../data';
import { updateSampleSection } from './sample-base';


function AggregateDefault() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  function footerSum(props) {
    return (<div>Total: {props.Sum}</div>);
  }
  function footerSumNewCustomers(props) {
    return (<div>New Customers: {props.Sum}</div>);
  }
  function footerSumReturnCustomers(props) {
    return (<div>Return Customers: {props.Sum}</div>);
  }
  function footerAvg(props) {
    return (<div>Average: {props.Average}</div>);
  }
  function footerMin(props) {
    return (<div>Min: {props.Min}</div>);
  }
  function footerMax(props) {
    return (<div >Max: {props.Max}</div>);
  }
  const filterSettings: FilterSettingsModel = { type: 'Excel' };
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GridComponent id="default-aggregate-grid" dataSource={OverallData} height='300' enableHover={false} gridLines='Vertical' allowSorting={true} allowMultiSorting={true} allowFiltering={true} filterSettings={filterSettings} >
          <ColumnsDirective>
          <ColumnDirective field='Month' headerText='Time Stamp' textAlign='Left' width='140' clipMode='EllipsisWithTooltip' isPrimaryKey={true}></ColumnDirective>
            <ColumnDirective field='Sales' headerText='Sales' width='150' textAlign='Right' clipMode='EllipsisWithTooltip' format='C2'></ColumnDirective>
            <ColumnDirective field='MarketingSpend' headerText='Marketing Spent' width='190' clipMode='EllipsisWithTooltip' format='C2' textAlign='Right' editType='dropdownedit' ></ColumnDirective>
            <ColumnDirective field='NewCustomers' headerText='New Customers' width='180' clipMode='EllipsisWithTooltip' textAlign='Right' ></ColumnDirective>
            <ColumnDirective field='ReturningCustomers' headerText='Returning Customers' clipMode='EllipsisWithTooltip' width='220' textAlign='Right'></ColumnDirective>
            <ColumnDirective field='WebTraffic' headerText='Web Traffic' width='160' textAlign='Right' clipMode='EllipsisWithTooltip'></ColumnDirective>
          </ColumnsDirective>
          <AggregatesDirective>
            <AggregateDirective>
              <AggregateColumnsDirective>
                <AggregateColumnDirective field='Sales' type='Sum' footerTemplate={footerSum} format='C2'> </AggregateColumnDirective>
                <AggregateColumnDirective field='MarketingSpend' type='Sum' footerTemplate={footerSum} format='C2'> </AggregateColumnDirective>
                <AggregateColumnDirective field='NewCustomers' type='Sum' footerTemplate={footerSumNewCustomers} format='N'> </AggregateColumnDirective>
                <AggregateColumnDirective field='ReturningCustomers' type='Sum' footerTemplate={footerSumReturnCustomers} format='N'> </AggregateColumnDirective>
              </AggregateColumnsDirective>
            </AggregateDirective>
            <AggregateDirective>
              <AggregateColumnsDirective>
                <AggregateColumnDirective field='Sales' type='Average' footerTemplate={footerAvg} format='C2'> </AggregateColumnDirective>
                <AggregateColumnDirective field='MarketingSpend' type='Average' footerTemplate={footerAvg} format='C2'> </AggregateColumnDirective>
                <AggregateColumnDirective field='WebTraffic' type='Max' footerTemplate={footerMax} format='N'> </AggregateColumnDirective>
              </AggregateColumnsDirective>
            </AggregateDirective>
            <AggregateDirective>
              <AggregateColumnsDirective>
                <AggregateColumnDirective field='WebTraffic' type='Min' footerTemplate={footerMin} format='N'> </AggregateColumnDirective>
              </AggregateColumnsDirective>
            </AggregateDirective>
          </AggregatesDirective>
          <Inject services={[Page, Aggregate, Sort, Toolbar, Edit, Filter]} />
        </GridComponent>
      </div>
    </div>
  )
}
export default AggregateDefault;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AggregateDefault />);