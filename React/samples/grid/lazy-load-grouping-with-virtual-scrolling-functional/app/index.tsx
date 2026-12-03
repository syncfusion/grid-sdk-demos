import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Group, LazyLoadGroup, VirtualScroll, Sort } from '@syncfusion/ej2-react-grids';
import { updateSampleSection } from './sample-base';
import { createLazyLoadData } from '../data';

function LazyLoadGroupingWithVirtualScrolling() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const groupOptions: Object = { enableLazyLoading: true, columns: ['ProductName', 'CustomerName'] };
    const lazyLoadData: Object = createLazyLoadData();
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent dataSource={lazyLoadData} allowSorting={true} height={400} enableVirtualization={true} allowGrouping={true} groupSettings={groupOptions}>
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
export default LazyLoadGroupingWithVirtualScrolling;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<LazyLoadGroupingWithVirtualScrolling />);