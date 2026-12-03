import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Sort, Inject, Filter } from '@syncfusion/ej2-react-grids';
import { DataManager, ODataV4Adaptor, Query, DataOptions } from '@syncfusion/ej2-data';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { updateSampleSection } from './sample-base';

function LoadingAnimation() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const data = new DataManager({ url: 'https://services.odata.org/V4/Northwind/Northwind.svc/Orders', adaptor: new ODataV4Adaptor });
    let gridInstance: GridComponent;
    const indicatortypes: { [key: string]: Object }[] = [
        { id: 'Shimmer', name: 'Shimmer' },
        { id: 'Spinner', name: 'Spinner' }
    ];
    const fields: Object = { text: 'name', value: 'id' };
    let indicatorDropDown: DropDownListComponent;
    function indicatorChange(e): void {
        if (indicatorDropDown.value === 'Shimmer') {
            gridInstance.loadingIndicator.indicatorType = 'Shimmer';
            gridInstance.refresh();
        } else {
            gridInstance.loadingIndicator.indicatorType = 'Spinner';
            gridInstance.refresh();
        }
    };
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
                            <DropDownListComponent dataSource={indicatortypes} value="Shimmer" change={indicatorChange.bind(this)} fields={fields} ref={(indicateDropDown) => { indicatorDropDown = indicateDropDown; }} />
                        </div>
                    </div>
                </div>
                <GridComponent id="Grid" dataSource={data} ref={grid => gridInstance = grid} allowPaging={true} pageSettings={{ pageCount: 3 }} loadingIndicator={{ indicatorType: 'Shimmer' }} allowFiltering={true} allowSorting={true}>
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
export default LoadingAnimation;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<LoadingAnimation />);