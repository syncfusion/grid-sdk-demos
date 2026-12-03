import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet } from '@syncfusion/ej2-react-pivotview';
import { SampleBase } from './sample-base';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';


/**
 * PivotView sample for Remote data source.
 */

export class Remote extends SampleBase<{}, {}> {
    private pivotObj: PivotViewComponent;
    private fields: object = { text: 'text', value: 'value' };
    private contentTypes: { [key: string]: Object }[] = [
        { 'value': 'JSON', 'text': 'JSON' },
        { 'value': 'CSV', 'text': 'CSV' }
    ];

    private remoteData: DataManager = new DataManager({
        url: 'https://services.syncfusion.com/react/production/api/order',
        adaptor: new WebApiAdaptor,
        crossDomain: true
    });
    private jsonReport: IDataOptions = {
        url: '',
        dataSource: this.remoteData as DataManager,
        type: 'JSON',
        expandAll: true,
        filters: [],
        columns: [{ name: 'ProductName', caption: 'Product Name' }],
        rows: [{ name: 'ShipCountry', caption: 'Ship Country' }, { name: 'ShipCity', caption: 'Ship City' }],
        formatSettings: [{ name: 'UnitPrice', format: 'C0' }],
        values: [{ name: 'Quantity' }, { name: 'UnitPrice', caption: 'Unit Price' }]
    };

    private csvReport: IDataOptions = {
        url: 'https://services.syncfusion.com/react/production/api/product',
        type: 'CSV',
        expandAll: false,
        enableSorting: true,
        formatSettings: [{ name: 'Total Cost', format: 'C0' }, { name: 'Total Revenue', format: 'C0' }, { name: 'Total Profit', format: 'C0' }],
        drilledMembers: [{ name: 'Item Type', items: ['Baby Food'] }],
        rows: [
            { name: 'Region' },
            { name: 'Country' }
        ],
        columns: [
            { name: 'Item Type' },
            { name: 'Sales Channel' }
        ],
        values: [
            { name: 'Total Cost' },
            { name: 'Total Revenue' },
            { name: 'Total Profit' }
        ],
        filters: []
    };


    ddlOnChange(args: ChangeEventArgs): void {
        if (args.value === 'JSON') {
            this.pivotObj.dataSourceSettings = this.jsonReport;
        } else if (args.value === 'CSV') {
            this.pivotObj.dataSourceSettings = this.csvReport;
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section component-section'>
                    <div id='dropdown-control' style={{ marginBottom: '5px' }}>
                        <table style={{ maxWidth: '330px' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td>
                                        <div><b>Content Type:</b>
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ paddingLeft: '5px'}}>
                                            <div>
                                                <DropDownListComponent placeholder={'Content Type'} fields={this.fields} change={this.ddlOnChange.bind(this)} id="contenttype" index={0} enabled={true} dataSource={this.contentTypes} />
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <PivotViewComponent id='PivotView' ref={(pivotview) => { this.pivotObj = pivotview }} dataSourceSettings={this.jsonReport} width={'100%'} height={'300'} gridSettings={{ columnWidth: 120 }}>
                    </PivotViewComponent>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Remote />);