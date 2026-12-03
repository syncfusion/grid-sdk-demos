import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet, FieldList, Inject } from '@syncfusion/ej2-react-pivotview';
import { updateSampleSection } from './sample-base';
import * as pivotData from './pivot-data/Pivot_Data.json';


/**
 * PivotView Value Sorting sample.
 */

/* tslint:disable */
let Pivot_Data: IDataSet[] = (pivotData as any).data;
let dataSourceSettings: IDataOptions = {
    valueSortSettings: {
        columnHeaderText: 'FY 2022##In Stock',
        headerDelimiter: '##',
        columnSortOrder: 'Descending',
        rowHeaderText: 'France',
        rowSortOrder: 'Ascending'
    },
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

function ValueSorting () {

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <PivotViewComponent id='PivotView' dataSourceSettings={dataSourceSettings} width={'100%'} height={'300'} showFieldList={true} showValuesButton={true} enableValueSorting={true} gridSettings={{columnWidth: 140}}>
                    <Inject services={[FieldList]} />
                </PivotViewComponent>
            </div>
            <p>
                More information on the value sorting can be found in this <a target="_blank"
                    href="https://ej2.syncfusion.com/react/documentation/pivotview/sorting#value-sorting">
                documentation section</a>.
            </p>
        </div>
    )
}

export default ValueSorting;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ValueSorting />);