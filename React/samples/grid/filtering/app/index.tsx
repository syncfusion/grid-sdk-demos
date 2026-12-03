import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Filter, Inject, Sort } from '@syncfusion/ej2-react-grids';
import { categoryData } from '../data';
import { SampleBase } from './sample-base';

import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { PropertyPane } from './property-pane';
export class Filtering extends SampleBase<{}, {}> {

    private gridInstance: GridComponent;
    public checkboxObj: CheckBoxComponent;
    private filData: { [key: string]: Object }[] = [
        { id: '1', category: 'All' },
        { id: '2', category: 'Beverages' },
        { id: '3', category: 'Condiments' },
        { id: '4', category: 'Confections' },
        { id: '5', category: 'Dairy Products' },
        { id: '6', category: 'Grains/Cereals' },
        { id: '7', category: 'Meat/Poultry' },
        { id: '8', category: 'Produce' },
        { id: '9', category: 'Seafood' }
    ];
    private fields: Object = { text: 'category', value: 'id' };
    public onChange(sel: { itemData: { item: number, category: string } }): void {
        if (sel.itemData.category === 'All') {
            this.gridInstance.clearFiltering();
        } else {
            this.gridInstance.filterByColumn('CategoryName', 'equal', sel.itemData.category);
        }
    }
    public onChanged(args: ChangeEventArgs): void {
        if (args.checked) {
            this.gridInstance.filterSettings.showFilterBarOperator = true;
        }
        else {
            this.gridInstance.filterSettings.showFilterBarOperator = false;
        }
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-9 control-section'>
                    <div style={{ padding: '14px 0' }}>
                        <div className="select-wrap">
                            <DropDownListComponent id="ddlelement" dataSource={this.filData} fields={this.fields} change={this.onChange.bind(this)} placeholder="Select category to filter" width="200px" />
                        </div>
                    </div>
                    <GridComponent dataSource={categoryData} allowPaging={true} allowSorting={true} ref={grid => this.gridInstance = grid} pageSettings={{ pageSize: 10, pageCount: 5 }} allowFiltering={true}>
                        <ColumnsDirective>
                            <ColumnDirective field='CategoryName' headerText='Category Name' width='150'></ColumnDirective>
                            <ColumnDirective field='ProductName' headerText='Product Name' width='150'></ColumnDirective>
                            <ColumnDirective field='UnitsInStock' headerText='Units In Stock' width='150' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Discontinued' headerText='Discontinued' width='150' textAlign='Center' displayAsCheckBox= {true} type='boolean' ></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Filter, Page, Sort]} />
                    </GridComponent>
                </div>

                <div className='col-lg-3 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr>
                                    <td style={{ width: '70%' }}>
                                        <div>Enable Filterbar operator </div>
                                    </td>
                                    <td style={{ width: '30%', padding: '10px 10px 10px 0px' }}>
                                        <CheckBoxComponent ref={(scope) => { this.checkboxObj = scope; }} change={this.onChanged.bind(this)} aria-label="Enable Filterbar operator"></CheckBoxComponent>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>


            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Filtering />);