import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet, Toolbar, PDFExport, ExcelExport, FieldList, Inject } from '@syncfusion/ej2-react-pivotview';
import { SampleBase } from './sample-base';
import { SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { Pivot_Data } from '../data-source';

import { Browser } from '@syncfusion/ej2-base';

/**
 * PivotView Classic layout Sample.
 */

let dataSourceSettings: IDataOptions = {
    dataSource: Pivot_Data,
    enableSorting: true,
    columns: [{ name: 'Year' }, { name: 'Quarter' }],
    rows: [{ name: 'Product_Categories', caption: 'Product Categories' }, { name: 'Products' }, {name: 'Order_Source', caption: 'Order Source'}],
    formatSettings: [{ name: 'Amount', format: 'C0' }],
    drilledMembers: [{ name: 'Product_Categories', items: ['Accessories', 'Bikes'] }, { name: 'Products', delimiter: '##', items: ['Accessories##Helmets'] }],
    filterSettings: [{
        name: 'Products', type: 'Exclude', items: ['Cleaners', 'Fenders']
    }],
    expandAll: false,
    values: [{ name: 'Sold', caption: 'Units Sold' },
    { name: 'Amount', caption: 'Sold Amount' }],
    filters: []
};

export class ClassicLayout extends SampleBase<{}, {}> {

    public pivotObj: any;
    public repeatLabelSwitch: any;
    public toolbarOptions: any = ['Export', 'FieldList'];
    onChange(args: any): void {
        if (this.pivotObj.gridSettings.layout === 'Compact') {
            this.pivotObj.gridSettings.layout = 'Tabular';
            this.repeatLabelSwitch.disabled = false;
        } else {
            this.pivotObj.gridSettings.layout = 'Compact';
            this.repeatLabelSwitch.disabled = true;
        }
    }
    onRepeatLabelChange(args: any): void {
        if (this.pivotObj.gridSettings.repeatItemLabels) {
            this.pivotObj.setProperties({ gridSettings: { repeatItemLabels: false } });
            this.pivotObj.refreshData();
        } else {
            this.pivotObj.setProperties({ gridSettings: { repeatItemLabels: true } });
            this.pivotObj.refreshData(); 
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section' style={{ overflow: 'initial' }}>
                    <div className ="switch-container">
                        <div className="tabular-layout-switch">
                            <label id="layout-label" className="pivot-switch-label" htmlFor="layout-switch">Classic Layout</label>
                            <SwitchComponent id="layout-switch" checked={true} cssClass="pivot-layout-switch" change={this.onChange.bind(this)}></SwitchComponent>
                        </div>
                        <div className="repeat-label-switch">
                            <label id="repeat-label" className="pivot-switch-label" htmlFor="repeatlabel-switch">Repeating Labels</label>
                            <SwitchComponent id="repeatlabel-switch" ref={(scope) => { this.repeatLabelSwitch = scope; }} cssClass="pivot-repeatlabel-switch" change={this.onRepeatLabelChange.bind(this)}></SwitchComponent>
                        </div>
                    </div>
                    <div>
                        <PivotViewComponent id='PivotView' ref={(scope) => { this.pivotObj = scope; }} dataSourceSettings={dataSourceSettings} showFieldList={true} width={'100%'} height={'450'} allowExcelExport={true} allowPdfExport={true} showToolbar={true} toolbar={this.toolbarOptions} gridSettings={{ columnWidth: Browser.isDevice ? 100 : 120, layout: 'Tabular' }}>
                            <Inject services={[FieldList, Toolbar, PDFExport, ExcelExport,]} />
                        </PivotViewComponent>
                    </div>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ClassicLayout />);