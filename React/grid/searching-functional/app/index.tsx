import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, Sort, Inject, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { categoryData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

function Searching() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const filterSettings: FilterSettingsModel = {type: 'Excel'};
    const toolbarOptions: any = ['Search'];
    return (
        <div className='control-pane'>
            <div className='control-section row'>
                <GridComponent dataSource={categoryData} toolbar={toolbarOptions} allowSorting={true} allowFiltering={true} filterSettings={filterSettings} allowPaging={true} pageSettings={{ pageSize: 10, pageCount: 5 }} >
                    <ColumnsDirective>
                        <ColumnDirective field='CategoryName' headerText='Category Name' width='170'></ColumnDirective>
                        <ColumnDirective field='ProductName' headerText='Product Name' width='150'></ColumnDirective>
                        <ColumnDirective field='QuantityPerUnit' headerText='Quantity PerUnit' width='180' textAlign='Right' />
                        <ColumnDirective field='UnitsInStock' headerText='Units In Stock' width='150' textAlign='Right' />
                    </ColumnsDirective>
                    <Inject services={[Toolbar, Page, Sort, Filter]} />
                </GridComponent>
            </div>

        </div>
    )
}
export default Searching;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Searching />);