import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, Pager, Inject, PagerPosition } from '@syncfusion/ej2-react-pivotview';
import { updateSampleSection } from './sample-base';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs as Args } from '@syncfusion/ej2-buttons';
import { PropertyPane } from './property-pane';


/**
 * PivotView sample for Paging option.
 */

function Paging () {
    React.useEffect(() => {
        updateSampleSection();
    }, []);

    let pivotObj: PivotViewComponent;
    let pagerPositions: string[] = ['Top', 'Bottom'];
    let pageSizes: string[] = ['Row', 'Column', 'Both', 'None'];
    let pagerViewData: string[] = ['Row', 'Column', 'Both'];

    let remoteData: DataManager = new DataManager({
        url: 'https://services.syncfusion.com/react/production/api/order',
        adaptor: new WebApiAdaptor,
        crossDomain: true
    });
    let dataSourceSettings: IDataOptions = {
        type: 'JSON',
        dataSource: remoteData,
        expandAll: true,
        columns: [{ name: 'ProductName', caption: 'Product Name' }],
        rows: [{ name: 'ShipCountry', caption: 'Ship Country' }, { name: 'ShipCity', caption: 'Ship City' }],
        formatSettings: [{ name: 'UnitPrice', format: 'C0' }],
        values: [{ name: 'Quantity' }, { name: 'UnitPrice', caption: 'Unit Price' }],
        filters: []
    };

    function onDropDownChange(args: ChangeEventArgs): void {
        if (args.element.id === 'Pager_Position') {
            pivotObj.pagerSettings.position = args.value as PagerPosition;
        } else if (args.element.id === 'Pager_View') {
            if (args.value === 'Row') {
                pivotObj.pagerSettings.showRowPager = true;
                pivotObj.pagerSettings.showColumnPager = false;
            } else if (args.value === 'Column') {
                pivotObj.pagerSettings.showRowPager = false;
                pivotObj.pagerSettings.showColumnPager = true;
            } else {
                pivotObj.pagerSettings.showRowPager = pivotObj.pagerSettings.showColumnPager = true;
            }
        } else {
            if (args.value === 'Row') {
                pivotObj.pagerSettings.showRowPageSize = true;
                pivotObj.pagerSettings.showColumnPageSize = false;
            } else if (args.value === 'Column') {
                pivotObj.pagerSettings.showRowPageSize = false;
                pivotObj.pagerSettings.showColumnPageSize = true;
            } else if (args.value === 'Both') {
                pivotObj.pagerSettings.showRowPageSize = pivotObj.pagerSettings.showColumnPageSize = true;
            } else {
                pivotObj.pagerSettings.showRowPageSize = pivotObj.pagerSettings.showColumnPageSize = false;
            }
        }
    };

    function compactCheckBoxChange(args: Args): void {
        pivotObj.pagerSettings.enableCompactView = args.checked;
    };

    function inverseCheckBoxChange(args: Args): void {
        pivotObj.pagerSettings.isInversed = args.checked;
    };

    return (
        <div className='control-pane'>
            <div className='col-lg-9 control-section component-section' style={{ overflow: 'auto' }}>
                <PivotViewComponent id='PivotView' ref={(pivotview) => { pivotObj = pivotview }} dataSourceSettings={dataSourceSettings} width={'100%'} height={'600'} gridSettings={{ columnWidth: 120 }} pageSettings={{
                    rowPageSize: 10,
                    columnPageSize: 5,
                    currentColumnPage: 1,
                    currentRowPage: 1
                }} pagerSettings={{
                    position: 'Bottom',
                    enableCompactView: false,
                    showColumnPager: true,
                    showRowPager: true
                }} enablePaging={true}>
                    <Inject services={[Pager]} />
                </PivotViewComponent>
            </div>
            <div className="col-lg-3 property-section pivot-property-section">
                <PropertyPane title='Properties'>
                    <table id="property" title="Properties" style={{ width: "100%", height: "100%" }} className="pivot-property-panel-table property-panel-table">
                        <tbody>
                            <tr style={{ height: "50px" }}>
                                <td>
                                    <div className="hdrlabel">Pager Position
                                    </div>
                                </td>   
                                <td>
                                    <div>
                                        <DropDownListComponent change={onDropDownChange.bind(this)} id="Pager_Position" dataSource={pagerPositions} index={1} />
                                    </div>
                                </td>
                            </tr>
                            <tr style={{ height: "50px" }}>
                                <td>
                                    <div className="hdrlabel">Show Pager
                                    </div>
                                </td>
                                <td>
                                    <div>
                                        <DropDownListComponent change={onDropDownChange.bind(this)} id="Pager_View" dataSource={pagerViewData} index={2} />
                                    </div>
                                </td>
                            </tr>
                            <tr style={{ height: "50px" }}>
                                <td>
                                    <div className="hdrlabel">Show Page Size
                                    </div>
                                </td>
                                <td>
                                    <div>
                                        <DropDownListComponent change={onDropDownChange.bind(this)} id="Page_Size" dataSource={pageSizes} index={2} />
                                    </div>
                                </td>
                            </tr>
                            <tr style={{ height: "50px" }}>
                                <td>
                                    <div className="hdrlabel">Compact View
                                    </div>
                                </td>
                                <td>
                                    <div>
                                        <CheckBoxComponent id='Compact_View' change={compactCheckBoxChange.bind(this)} ></CheckBoxComponent>
                                    </div>
                                </td>
                            </tr>
                            <tr style={{ height: "50px" }}>
                                <td>
                                    <div className="hdrlabel">Inverse Pager
                                    </div>
                                </td>
                                <td>
                                    <div>
                                        <CheckBoxComponent id='Inverse' change={inverseCheckBoxChange.bind(this)} ></CheckBoxComponent>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </PropertyPane>
            </div>
        </div>
    )
}

export default Paging;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Paging />);