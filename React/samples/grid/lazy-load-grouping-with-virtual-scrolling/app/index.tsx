import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Group, LazyLoadGroup, VirtualScroll, Sort } from '@syncfusion/ej2-react-grids';
import { SampleBase } from './sample-base';
import { createLazyLoadData } from '../data';

export class LazyLoadGroupingWithVirtualScrolling extends SampleBase<{}, {}> {
    public groupOptions: Object = { enableLazyLoading: true, columns: ['ProductName', 'CustomerName'] };
    public lazyLoadData: Object = createLazyLoadData();

    render() {
        return (
            <div className='control-pane'>
            <div className='control-section'>
                    <GridComponent dataSource={this.lazyLoadData} allowSorting={true} height={400} enableVirtualization={true} allowGrouping={true} groupSettings={this.groupOptions}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' textAlign="Right" width='120' allowGrouping={false} ></ColumnDirective>
                            <ColumnDirective field='ProductName' headerText='Product Name' width='160' ></ColumnDirective>
                            <ColumnDirective field='ProductID' headerText='Product ID' textAlign="Right" width='120' ></ColumnDirective>
                            <ColumnDirective field='CustomerID' headerText='Customer ID' width='120' ></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='160' ></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Group, LazyLoadGroup, VirtualScroll, Sort]} />
                    </GridComponent>
                </div>


            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<LazyLoadGroupingWithVirtualScrolling />);