import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet, PivotFieldListComponent, Inject, FieldList as fieldList, CalculatedField } from '@syncfusion/ej2-react-pivotview';
import { Browser, setStyleAttribute } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import * as pivotData from './pivot-data/Pivot_Data.json';

/**
 * Pivot Field List default sample
 */

const SAMPLE_CSS = `
.e-pivotview {
    width: 58%;
    height: 100%;
    float: left;
}
.e-pivotfieldlist {
    width: 42%;
    height: 100%;
    float: right;
}
.e-pivotfieldlist .e-static {
    width: 100% !important;
}`;
/* tslint:disable */
let Pivot_Data: IDataSet[] = (pivotData as any).data;
let dataSourceSettings: IDataOptions = {
    dataSource: Pivot_Data,
    expandAll: false,
    allowLabelFilter: true,
    allowValueFilter: true,
    columns: [{ name: 'Year' }, { name: 'Order_Source', caption: 'Order Source' }],
    rows: [{ name: 'Country' }, { name: 'Products' }],
    values: [{ name: 'In_Stock', caption: 'In Stock' }, { name: 'Sold', caption: 'Units Sold' },
    { name: 'Amount', caption: 'Sold Amount' }],
    formatSettings: [{ name: 'Amount', format: 'C0' }],
    filters: [{ name: 'Product_Categories', caption: 'Product Categories' }],
    enableSorting: true
};

function FieldList () {
    let fieldlistObj: PivotFieldListComponent;
    let pivotObj: PivotViewComponent;

    React.useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, [])

    function afterPopulate(): void {
        if (fieldlistObj && pivotObj) {
            fieldlistObj.updateView(pivotObj);
        }
    }
    function afterPivotPopulate(): void {
        if (!Browser.isDevice && fieldlistObj && pivotObj) {
            fieldlistObj.update(pivotObj);
        }
    }
    function rendereComplete(): void {
        fieldlistObj.updateView(pivotObj);
        fieldlistObj.update(pivotObj);
    }
    function ondataBound(): void {
        pivotObj.tooltip.destroy();
        if (Browser.isDevice) {
            pivotObj.element.style.width = '100%';
            pivotObj.allowCalculatedField = true;
            pivotObj.showFieldList = true;
        }
        pivotObj.refresh();
    }
    function onLoad(): void {
        if (Browser.isDevice) {
            (this as any).renderMode = 'Popup';
            (this as any).target = '.control-section';
            setStyleAttribute(document.getElementById('PivotFieldList'), {
				'width': 0,
                'height': 0,
                'float': 'left',
                'display': 'none'
            });
        }
    }
    return (
        <div className="control-pane">
            <style>
                {SAMPLE_CSS}
            </style>
            <div className="control-section" style={{ overflow: 'auto' }}>
                <PivotViewComponent id='PivotView' ref={d => pivotObj = d} enginePopulated={afterPivotPopulate.bind(this)} width={'99%'} height={'580'} gridSettings={{ columnWidth: 140 }}>
                <Inject services={[CalculatedField, fieldList]} />
                </PivotViewComponent>
                <PivotFieldListComponent id='PivotFieldList' ref={(d: any) => fieldlistObj = d} enginePopulated={afterPopulate.bind(this)} dataSourceSettings={dataSourceSettings} renderMode={"Fixed"} allowCalculatedField={true} enableFieldSearching={true} load={onLoad} dataBound={ondataBound.bind(this)}>
                    <Inject services={[CalculatedField]} />
                </PivotFieldListComponent>
            </div>
        </div>
    );
}

export default FieldList;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<FieldList />);