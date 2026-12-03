import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PropertyPane } from './property-pane';
import { PivotViewComponent, IDataOptions, FieldList, Inject, ConditionalFormatting, IDataSet } from '@syncfusion/ej2-react-pivotview';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from './sample-base';
import * as pivotData from './pivot-data/Pivot_Data.json';

/**
 * PivotView Sample with Calculated Fields.
 */

const SAMPLE_CSS = `
.e-pivotview {
    width: 100%;
    height: 100%;
}
#conditional-formatting-btn {
    width: 80%;
    margin-left: 20px;
}
#reset-format {
    width: 80%;
    margin-left: 20px;
}
.e-control.e-btn.e-lib.e-small.e-round.e-format-condition-button.e-icon-btn.e-flat {
    padding: 0 0 4px 0 !important;
}
#PivotViewcontainerwrapper {
    height: auto !important;
}`;
/* tslint:disable */
let Pivot_Data: IDataSet[] = (pivotData as any).data;
let dataSourceSettings: IDataOptions = {
    dataSource: Pivot_Data,
    expandAll: false,
    enableSorting: true,
    drilledMembers: [{ name: 'Country', items: ['France', 'Germany'] }],
    columns: [{ name: 'Year' }, { name: 'Order_Source', caption: 'Order Source' }],
    rows: [{ name: 'Country' }, { name: 'Products' }],
    values: [{ name: 'In_Stock', caption: 'In Stock' },
    { name: 'Sold', caption: 'Units Sold' }],
    filters: [{ name: 'Product_Categories', caption: 'Product Categories' }],
    conditionalFormatSettings: [
        {
            measure: 'In_Stock',
            value1: 5000,
            conditions: 'LessThan',
            style: {
                backgroundColor: '#80cbc4',
                color: 'black',
                fontFamily: 'Tahoma',
                fontSize: '12px'
            }
        },
        {
            value1: 3400,
            value2: 40000,
            measure: 'Sold',
            conditions: 'Between',
            style: {
                backgroundColor: '#f48fb1',
                color: 'black',
                fontFamily: 'Tahoma',
                fontSize: '12px'
            }
        }
    ]
};

export class ConditionalFormattingClass extends SampleBase<{}, {}> {

    private pivotObj: PivotViewComponent;

    applyFormat(): void {
        this.pivotObj.conditionalFormattingModule.showConditionalFormattingDialog();
    }

    resetFormat(): void {
        if (this.pivotObj.dataSourceSettings.conditionalFormatSettings.length > 0) {
            this.pivotObj.setProperties({ dataSourceSettings: { conditionalFormatSettings: [] } }, true);
            this.pivotObj.renderPivotGrid();
        }
        this.pivotObj.conditionalFormattingModule.destroy();
        document.getElementById('reset-format').blur();
    }

    render() {
        return (
            <div className='control-pane'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div className='control-section'>
                    <div className='col-lg-9 adaptive'>
                        <PivotViewComponent id='PivotView' ref={(pivotview) => { this.pivotObj = pivotview }} dataSourceSettings={dataSourceSettings} showFieldList={true} width={'100%'} height={'300'} allowConditionalFormatting={true} gridSettings={{ columnWidth: 100 }}>
                            <Inject services={[ConditionalFormatting, FieldList]} />
                        </PivotViewComponent>
                    </div>
                    <div className='col-lg-3 property-section'>
                        <PropertyPane title='Properties'>
                            <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                                <tbody>
                                    <tr style={{ height: '50px' }}>
                                        <td>
                                            <ButtonComponent id='conditional-formatting-btn' cssClass='e-primary' onClick={this.applyFormat.bind(this)}>APPLY FORMAT</ButtonComponent>
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td>
                                            <ButtonComponent id='reset-format' cssClass='e-primary' onClick={this.resetFormat.bind(this)}>RESET ALL</ButtonComponent>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </PropertyPane>
                    </div>

                </div>
            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ConditionalFormattingClass />);