import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { Grid, GridComponent, ColumnsDirective, ColumnDirective, Page, Group, Sorts, DataResult, Sort, Inject, DataStateChangeEventArgs } from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { SampleBase } from './sample-base';
import { Ajax } from '@syncfusion/ej2-base';


export class CustomBinding extends SampleBase<{}, {}> {
  public orderService: OrderService = new OrderService();
  private grid: Grid;
  public data;
  rendereComplete() {
    let state = { skip: 0, take: 10 };
    this.dataStateChange(state);
  }
  public dataStateChange(state : DataStateChangeEventArgs) {
    this.orderService.execute(state).then(( gridData ) => {this.grid.dataSource = gridData} );
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GridComponent dataSource={this.data} ref={g => this.grid = g} allowPaging={true} allowSorting={true} pageSettings={{ pageCount: 4, pageSize: 10 }} allowGrouping={true} dataStateChange={this.dataStateChange.bind(this)}>
            <ColumnsDirective>
              <ColumnDirective field='OrderID' headerText='Order ID' width='120' allowGrouping={false}></ColumnDirective>
              <ColumnDirective field='CustomerID' headerText='Customer Name' width='150'></ColumnDirective>
              <ColumnDirective field='ShipName' headerText='Ship Name' width='120' />
              <ColumnDirective field='ShipCity' headerText='Ship City' width='150'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Page, Group, Sort]} />
          </GridComponent>
        </div>
      </div>
    )
  }
}
export class OrderService {

  public ajax: Ajax = new Ajax({
      type: 'GET', mode: true,
      onFailure: (e: Error) => { return false; }
  });

  private BASE_URL: string = 'https://services.odata.org/V4/Northwind/Northwind.svc/Orders';

  public execute(state: DataStateChangeEventArgs): Promise<DataResult> {
      return this.getData(state);
  }

  private getData(state: DataStateChangeEventArgs): Promise<DataResult> {
      const pageQuery = `$skip=${state.skip}&$top=${state.take}`;
      let sortQuery: string = '';

      if ((state.sorted || []).length) {
          sortQuery = `&$orderby=` + (state).sorted.map((obj: Sorts) => {
              return obj.direction === 'descending' ? `${obj.name} desc` : obj.name;
          }).reverse().join(',');
      }

      this.ajax.url = `${this.BASE_URL}?${pageQuery}${sortQuery}&$count=true`;

      return this.ajax.send().then((response: any) => {
          let data: any = JSON.parse(response);
          return { result: data['value'], count: parseInt(data['@odata.count'], 10) };
      });
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CustomBinding />);