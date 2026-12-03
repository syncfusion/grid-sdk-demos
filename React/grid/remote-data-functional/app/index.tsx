import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Inject } from '@syncfusion/ej2-react-grids';
import { DataManager, WebApiAdaptor, Query, DataOptions } from '@syncfusion/ej2-data';
import { updateSampleSection } from './sample-base';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';


function RemoteDataBinding() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const hostUrl = 'https://services.syncfusion.com/react/production/';
    const data = new DataManager({ url: hostUrl + 'api/Orders', adaptor: new WebApiAdaptor });
    let gridInstance: GridComponent;
    const onChanged = (args: any) =>  {
        gridInstance.dataSource = new DataManager({ url: hostUrl + 'api/Orders', adaptor: new WebApiAdaptor, enableCache: args.checked });
    }
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div style={{ display: 'flex' }}>
                    <div id="export-cache-container">
                        <label htmlFor="unchecked"> Enable Cache </label>
                        <div>
                            <SwitchComponent id="unchecked" checked={false} change={onChanged.bind(this)}></SwitchComponent>
                        </div>
                    </div>
                </div>
                <GridComponent id="Grid" dataSource={data} ref={grid => gridInstance = grid} allowPaging={true} >
                    <ColumnsDirective>
                        <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right'></ColumnDirective>
                        <ColumnDirective field='CustomerID' headerText='Customer ID' width='160'></ColumnDirective>
                        <ColumnDirective field='EmployeeID' headerText='Employee ID' width='120' textAlign='Right' />
                        <ColumnDirective field='Freight' headerText='Freight' width='150' format='C2' textAlign='Right' />
                        <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Page]} />
                </GridComponent>
            </div>
            <div id='waitingpopup' className='waitingpopup'>
                <span id='gif' className='image'></span>
            </div>
        </div>
    )
}
export default RemoteDataBinding;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteDataBinding />);