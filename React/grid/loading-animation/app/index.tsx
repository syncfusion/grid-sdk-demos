import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Sort, Inject, Filter } from '@syncfusion/ej2-react-grids';
import { DataManager, ODataV4Adaptor, Query, DataOptions } from '@syncfusion/ej2-data';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from './sample-base';

export class LoadingAnimation extends SampleBase<{}, {}> {
    public data = new DataManager({ url: 'https://services.odata.org/V4/Northwind/Northwind.svc/Orders', adaptor: new ODataV4Adaptor  });
    public gridInstance: GridComponent;
    public indicatortypes: { [key: string]: Object }[] = [
        { id: 'Shimmer', name: 'Shimmer' },
        { id: 'Spinner', name: 'Spinner' }
    ];
    private fields: Object = { text: 'name', value: 'id' };
    private indicatorDropDown: DropDownListComponent;
    public indicatorChange(e): void {
        if (this.indicatorDropDown.value === 'Shimmer') {
            this.gridInstance.loadingIndicator.indicatorType = 'Shimmer';
            this.gridInstance.refresh();
        } else {
            this.gridInstance.loadingIndicator.indicatorType = 'Spinner';
            this.gridInstance.refresh();
        }
    };
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                <div style={{ paddingBottom: '20px' }}>
                <div style={{ display: 'inline-block', paddingRight: '10px' }}>
                  <div style={{ display: 'inline-block', paddingRight: '10px' }}>
                    <span>
                     Indicator Type
                        </span>
                  </div>
                  <div style={{ display: 'inline-block', paddingRight: '10px' }}>
                    <DropDownListComponent dataSource={this.indicatortypes} value="Shimmer" change={this.indicatorChange.bind(this)} fields={this.fields} ref={(indicatorDropDown) => { this.indicatorDropDown = indicatorDropDown; }}/>
                  </div>
                </div>
              </div>
                    <GridComponent id="Grid" dataSource={this.data} ref={grid => this.gridInstance = grid} allowPaging={true} pageSettings={{ pageCount: 3 }} loadingIndicator= {{ indicatorType: 'Shimmer' }} allowFiltering={true} allowSorting={true}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='130' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='CustomerID' headerText='Customer ID' width='150'></ColumnDirective>
                            <ColumnDirective field='EmployeeID' headerText='Employee ID' width='100' textAlign='Right' />
                            <ColumnDirective field='Freight' headerText='Freight' width='100' format='C2' textAlign='Right' />
                            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Page, Sort, Filter]} />
                    </GridComponent>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<LoadingAnimation />);