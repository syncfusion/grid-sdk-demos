import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet, FieldList, DrillThrough, Inject } from '@syncfusion/ej2-react-pivotview';
import { updateSampleSection } from './sample-base';
import * as pivotData from './pivot-data/Pivot_Data.json';


/**
 * PivotView Value Sorting sample.
 */

/* tslint:disable */
let Pivot_Data: IDataSet[] = (pivotData as any).data;
let dataSourceSettings: IDataOptions = {
    values: [{ name: 'In_Stock', caption: 'In Stock' }, { name: 'Sold', caption: 'Units Sold' },
    { name: 'Amount', caption: 'Sold Amount' }],
    formatSettings: [{ name: 'Amount', format: 'C0' }],
    columns: [{ name: 'Year' }, { name: 'Order_Source', caption: 'Order Source' }],
    dataSource: Pivot_Data,
    expandAll: false,
    enableSorting: true,
    rows: [{ name: 'Country' }, { name: 'Products' }],
    filters: [{ name: 'Product_Categories', caption: 'Product Categories' }]
};

function DrillThroughComponent () {

    React.useEffect(() => {
        updateSampleSection();
    }, [])

    return (
        <div className='control-pane'>
            <div className='control-section' style={{ overflow: 'initial' }}>
                <PivotViewComponent id='PivotView' dataSourceSettings={dataSourceSettings} showTooltip={false} width={'100%'} height={'300'} showFieldList={true} allowDrillThrough={true} gridSettings={{ columnWidth: 140 }}>
                    <Inject services={[FieldList, DrillThrough]} />
                </PivotViewComponent>
            </div>
        </div>
    )
}

export default DrillThroughComponent;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DrillThroughComponent />);