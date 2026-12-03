import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet, Inject, Toolbar, PDFExport, ExcelExport, FieldList } from '@syncfusion/ej2-react-pivotview';
import { updateSampleSection } from './sample-base';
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

function ClassicLayout() {

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    let pivotObj: any;
    let repeatLabelSwitch: any;
    let toolbarOptions: any = ['Export', 'FieldList'];
    function onChange() {
        if (pivotObj.gridSettings.layout === 'Compact') {
            pivotObj.gridSettings.layout = 'Tabular';
            repeatLabelSwitch.disabled = false;
        } else {
            pivotObj.gridSettings.layout = 'Compact';
            repeatLabelSwitch.disabled = true;
        }
    }

    function onRepeatLabelChange() {
        if (pivotObj.gridSettings.repeatItemLabels) {
            pivotObj.setProperties({ gridSettings: { repeatItemLabels: false } });
            pivotObj.refreshData();
        } else {
            pivotObj.setProperties({ gridSettings: { repeatItemLabels: true } });
            pivotObj.refreshData(); 
        }
    }

    return (
        <div className='control-pane'>
            <div className='control-section' style={{ overflow: 'initial' }}>
                <div className="switch-container">
                    <div className="tabular-layout-switch">
                        <label id="layout-label" className="pivot-switch-label" htmlFor="layout-switch">Classic Layout</label>
                        <SwitchComponent id="layout-switch" checked={true} cssClass="pivot-layout-switch" change={onChange.bind(this)}></SwitchComponent>
                    </div>
                    <div className="repeat-label-switch">
                        <label id="repeat-label" className="pivot-switch-label" htmlFor="repeatlabel-switch">Repeating Labels</label>
                        <SwitchComponent id="repeatlabel-switch" ref={(scope) => { repeatLabelSwitch = scope; }} cssClass="pivot-repeatlabel-switch" change={onRepeatLabelChange.bind(this)}></SwitchComponent>
                    </div>
                </div>
                <div>
                    <PivotViewComponent id='PivotView' ref={(scope) => { pivotObj = scope; }} dataSourceSettings={dataSourceSettings} showFieldList={true} width={'100%'} height={'450'} allowExcelExport={true} allowPdfExport={true} showToolbar={true} toolbar={toolbarOptions} gridSettings={{ columnWidth: Browser.isDevice ? 100 : 120, layout: 'Tabular' }}>
                        <Inject services={[FieldList, Toolbar, PDFExport, ExcelExport,]} />
                    </PivotViewComponent>
                </div>
            </div>
        </div>
    )
}

export default ClassicLayout;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ClassicLayout />);