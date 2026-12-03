import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, Pager, Inject, PagerPosition } from '@syncfusion/ej2-react-pivotview';
import { SampleBase } from './sample-base';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs as Args } from '@syncfusion/ej2-buttons';
import { PropertyPane } from './property-pane';


/**
 * PivotView sample for Paging option.
 */

export class Paging extends SampleBase<{}, {}> {
    private pivotObj: PivotViewComponent;
    private pagerPositions: string[] = ['Top', 'Bottom'];
    private pageSizes: string[] = ['Row', 'Column', 'Both', 'None'];
    private pagerViewData: string[] = ['Row', 'Column', 'Both'];

    private remoteData: DataManager = new DataManager({
        url: 'https://services.syncfusion.com/react/production/api/order',
        adaptor: new WebApiAdaptor,
        crossDomain: true
    });
    private dataSourceSettings: IDataOptions = {
        type: 'JSON',
        dataSource: this.remoteData,
        expandAll: true,
        columns: [{ name: 'ProductName', caption: 'Product Name' }],
        rows: [{ name: 'ShipCountry', caption: 'Ship Country' }, { name: 'ShipCity', caption: 'Ship City' }],
        formatSettings: [{ name: 'UnitPrice', format: 'C0' }],
        values: [{ name: 'Quantity' }, { name: 'UnitPrice', caption: 'Unit Price' }],
        filters: []
    };

    onDropDownChange(args: ChangeEventArgs): void {
        if (args.element.id === 'Pager_Position') {
            this.pivotObj.pagerSettings.position = args.value as PagerPosition;
        } else if (args.element.id === 'Pager_View') {
            if (args.value === 'Row') {
                this.pivotObj.pagerSettings.showRowPager = true;
                this.pivotObj.pagerSettings.showColumnPager = false;
            } else if (args.value === 'Column') {
                this.pivotObj.pagerSettings.showRowPager = false;
                this.pivotObj.pagerSettings.showColumnPager = true;
            } else {
                this.pivotObj.pagerSettings.showRowPager = this.pivotObj.pagerSettings.showColumnPager = true;
            }
        } else {
            if (args.value === 'Row') {
                this.pivotObj.pagerSettings.showRowPageSize = true;
                this.pivotObj.pagerSettings.showColumnPageSize = false;
            } else if (args.value === 'Column') {
                this.pivotObj.pagerSettings.showRowPageSize = false;
                this.pivotObj.pagerSettings.showColumnPageSize = true;
            } else if (args.value === 'Both') {
                this.pivotObj.pagerSettings.showRowPageSize = this.pivotObj.pagerSettings.showColumnPageSize = true;
            } else {
                this.pivotObj.pagerSettings.showRowPageSize = this.pivotObj.pagerSettings.showColumnPageSize = false;
            }
        }
    };

    compactCheckBoxChange(args: Args): void {
        this.pivotObj.pagerSettings.enableCompactView = args.checked;
    };

    inverseCheckBoxChange(args: Args): void {
        this.pivotObj.pagerSettings.isInversed = args.checked;
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-9 control-section component-section' style={{ overflow: 'auto' }}>
                    <PivotViewComponent id='PivotView' ref={(pivotview) => { this.pivotObj = pivotview }} dataSourceSettings={this.dataSourceSettings} width={'100%'} height={'600'} gridSettings={{ columnWidth: 120 }} pageSettings={{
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
                                            <DropDownListComponent change={this.onDropDownChange.bind(this)} id="Pager_Position" dataSource={this.pagerPositions} index={1} />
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
                                            <DropDownListComponent change={this.onDropDownChange.bind(this)} id="Pager_View" dataSource={this.pagerViewData} index={2} />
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
                                            <DropDownListComponent change={this.onDropDownChange.bind(this)} id="Page_Size" dataSource={this.pageSizes} index={2} />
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
                                            <CheckBoxComponent id='Compact_View' change={this.compactCheckBoxChange.bind(this)} ></CheckBoxComponent>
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
                                            <CheckBoxComponent id='Inverse' change={this.inverseCheckBoxChange.bind(this)} ></CheckBoxComponent>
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
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Paging />);