import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Sort, Inject, Page, Aggregate, AggregateColumnsDirective, AggregateColumnDirective, AggregateDirective, AggregatesDirective, Toolbar, ToolbarItems, FilterSettingsModel, EditSettingsModel, Filter, Edit } from '@syncfusion/ej2-react-grids';
import { OverallData } from '../data';
import { SampleBase } from './sample-base';


export class AggregateDefault extends SampleBase<{}, {}> {
  public footerSum(props) {
    return (<div>Total: {props.Sum}</div>);
  }
  public footerSumNewCustomers(props) {
    return (<div>New Customers: {props.Sum}</div>);
  }
  public footerSumReturnCustomers(props) {
    return (<div>Total: {props.Sum}</div>);
  }
  public footerAvg(props) {
    return (<div>Average: {props.Average}</div>);
  }
  public footerMin(props) {
    return (<div>Min: {props.Min}</div>);
  }
  public footerMax(props) {
    return (<div >Max: {props.Max}</div>);
  }
  public filterSettings: FilterSettingsModel = { type: 'Excel' };
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GridComponent id="default-aggregate-grid" dataSource={OverallData} enableHover={false} height='300' gridLines='Vertical' allowSorting={true} allowMultiSorting={true} allowFiltering={true} filterSettings={this.filterSettings} >
            <ColumnsDirective>
              <ColumnDirective field='Month' headerText='Time Stamp' textAlign='Left' width='140' isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='Sales' headerText='Sales' width='150' textAlign='Right' format='C2'></ColumnDirective>
              <ColumnDirective field='MarketingSpend' headerText='Marketing Spent' width='190' format='C2' textAlign='Right' editType='dropdownedit' ></ColumnDirective>
              <ColumnDirective field='NewCustomers' headerText='New Customers' width='180' textAlign='Right' ></ColumnDirective>
              <ColumnDirective field='ReturningCustomers' headerText='Returning Customers' width='220' textAlign='Right'></ColumnDirective>
              <ColumnDirective field='WebTraffic' headerText='Web Traffic' width='160' textAlign='Right'></ColumnDirective>
            </ColumnsDirective>
            <AggregatesDirective>
              <AggregateDirective>
                <AggregateColumnsDirective>
                  <AggregateColumnDirective field='Sales' type='Sum' footerTemplate={this.footerSum} format='C2'> </AggregateColumnDirective>
                  <AggregateColumnDirective field='MarketingSpend' type='Sum' footerTemplate={this.footerSum} format='C2'> </AggregateColumnDirective>
                  <AggregateColumnDirective field='NewCustomers' type='Sum' footerTemplate={this.footerSumNewCustomers} format='N'> </AggregateColumnDirective>
                  <AggregateColumnDirective field='ReturningCustomers' type='Sum' footerTemplate={this.footerSumReturnCustomers} format='N'> </AggregateColumnDirective>
                </AggregateColumnsDirective>
              </AggregateDirective>
              <AggregateDirective>
                <AggregateColumnsDirective>
                  <AggregateColumnDirective field='Sales' type='Average' footerTemplate={this.footerAvg} format='C2'> </AggregateColumnDirective>
                  <AggregateColumnDirective field='MarketingSpend' type='Average' footerTemplate={this.footerAvg} format='C2'> </AggregateColumnDirective>
                  <AggregateColumnDirective field='WebTraffic' type='Max' footerTemplate={this.footerMax} format='N'> </AggregateColumnDirective>
                </AggregateColumnsDirective>
              </AggregateDirective>
              <AggregateDirective>
                <AggregateColumnsDirective>
                  <AggregateColumnDirective field='WebTraffic' type='Min' footerTemplate={this.footerMin} format='N'> </AggregateColumnDirective>
                </AggregateColumnsDirective>
              </AggregateDirective>
            </AggregatesDirective>
            <Inject services={[Page, Aggregate, Sort, Toolbar, Edit, Filter]} />
          </GridComponent>
        </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AggregateDefault />);