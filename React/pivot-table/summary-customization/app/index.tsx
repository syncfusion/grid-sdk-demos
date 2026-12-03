import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, Inject, IDataSet } from '@syncfusion/ej2-react-pivotview';
import { RadioButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    DropDownListComponent, CheckBoxSelection, MultiSelectComponent, SelectEventArgs,
    RemoveEventArgs, PopupEventArgs
} from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import * as pivotData from './pivot-data/Pivot_Data.json';


/**
 * PivotView Grouping bar Sample
 */
/* tslint:disable */
let Pivot_Data: IDataSet[] = (pivotData as any).data;
let dataSourceSettings: IDataOptions = {
    enableSorting: true,
    drilledMembers: [{ name: 'Country', items: ['France', 'Germany'] }],
    filterSettings: [{ name: 'Products', items: ['Gloves', 'Helmets', 'Shorts', 'Vests'], type: 'Include' }],
    columns: [{ name: 'Year' }, { name: 'Order_Source', caption: 'Order Source' }],
    rows: [{ name: 'Country' }, { name: 'Products' }],
    formatSettings: [{ name: 'Amount', format: 'C0' }],
    dataSource: Pivot_Data,
    expandAll: false,
    values: [{ name: 'In_Stock', caption: 'In Stock' }, { name: 'Sold', caption: 'Units Sold' },
    { name: 'Amount', caption: 'Sold Amount' }],
    filters: [{ name: 'Product_Categories', caption: 'Product Categories' }],
    showGrandTotals: true,
    grandTotalsPosition: 'Bottom',
};

let values: { [key: string]: Object }[] = [
    { Name: 'Country' },
    { Name: 'Year' }
];

let options: { [key: string]: Object; }[] = [
    { value: 'grandTotals', text: 'Grand Totals' },
    { value: 'subTotals', text: 'Sub-totals' }
];

let field: any = { text: 'Name' };
let placeholder: string = "Select fields to hide its sub-totals";

export class SummaryCustomization extends SampleBase<{}, {}> {

    public pivotObj: any;
    public optionsdll: DropDownListComponent;

    onChange(args: any): void {
        if (args.value === 'None') {
            this.pivotObj.setProperties({ dataSourceSettings: { showGrandTotals: false } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showRowGrandTotals: true } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showColumnGrandTotals: true } }, true);
            this.pivotObj.dataSourceSettings.showGrandTotals = true;
        }
        else {
            this.pivotObj.setProperties({ dataSourceSettings: { showGrandTotals: true } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showRowGrandTotals: true } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showColumnGrandTotals: true } }, true);
            if (args.value === 'Column') {
                this.pivotObj.dataSourceSettings.showColumnGrandTotals = false;
            } else if (args.value === 'Row') {
                this.pivotObj.dataSourceSettings.showRowGrandTotals = false;
            } else if (args.value === 'Both') {
                this.pivotObj.dataSourceSettings.showGrandTotals = false;
            }
        }
        this.pivotObj.refreshData();
    }

    onChange0(args: any): void {
        (document.getElementById('grandsum') as HTMLElement).style.display = 'none';
        (document.getElementById('subsum') as HTMLElement).style.display = 'none';
        if (args.value == 'grandTotals') {
            (document.getElementById('grandsum') as HTMLElement).style.display = '';
        } else if (args.value == 'subTotals') {
            (document.getElementById('subsum') as HTMLElement).style.display = '';
        }
    }

    onChange1(args: any): void {
        if (args.value === 'Top') {
            this.pivotObj.setProperties({ dataSourceSettings: { grandTotalsPosition: 'Bottom' } }, true);
            this.pivotObj.dataSourceSettings.grandTotalsPosition = 'Top';
        }
        else if (args.value === 'Bottom') {
            this.pivotObj.setProperties({ dataSourceSettings: { grandTotalsPosition: 'Top' } }, true);
            this.pivotObj.dataSourceSettings.grandTotalsPosition = 'Bottom';
        }
        this.pivotObj.refreshData();
    }

    onChange2(args: any): void {
        if (args.value === 'None') {
            this.pivotObj.setProperties({ dataSourceSettings: { showSubTotals: false } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showRowSubTotals: true } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showColumnSubTotals: true } }, true);
            this.pivotObj.dataSourceSettings.showSubTotals = true;
        }
        else {
            this.pivotObj.setProperties({ dataSourceSettings: { showSubTotals: true } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showRowSubTotals: true } }, true);
            this.pivotObj.setProperties({ dataSourceSettings: { showColumnSubTotals: true } }, true);
            if (args.value === 'Column') {
                this.pivotObj.dataSourceSettings.showColumnSubTotals = false;
            } else if (args.value === 'Row') {
                this.pivotObj.dataSourceSettings.showRowSubTotals = false;
            } else if (args.value === 'Both') {
                this.pivotObj.dataSourceSettings.showSubTotals = false;
            }
        }
        this.pivotObj.refreshData();
    }

    onChange3(args: any): void {
        if (args.value === 'Top') {
            this.pivotObj.setProperties({ dataSourceSettings: { subTotalsPosition: 'Top' } }, true);
        }
        else if (args.value === 'Bottom') {
            this.pivotObj.setProperties({ dataSourceSettings: { subTotalsPosition: 'Bottom' } }, true);
        }
        else if (args.value === 'Auto') {
            this.pivotObj.setProperties({ dataSourceSettings: { subTotalsPosition: 'Auto' } }, true);
        }
        this.pivotObj.refreshData();
    }

    select(args: SelectEventArgs): void {
        for (let i: number = 0; i < this.pivotObj.dataSourceSettings.columns.length; i++) {
            if ((this.pivotObj.dataSourceSettings.columns[i].name || this.pivotObj.dataSourceSettings.columns[i].caption) === (args.itemData as any).Name) {
                this.pivotObj.dataSourceSettings.columns[i].showSubTotals = false;
            }
        }
        for (let i: number = 0; i < this.pivotObj.dataSourceSettings.rows.length; i++) {
            if ((this.pivotObj.dataSourceSettings.rows[i].name || this.pivotObj.dataSourceSettings.rows[i].caption) === (args.itemData as any).Name) {
                this.pivotObj.dataSourceSettings.rows[i].showSubTotals = false;
            }
        }
        this.pivotObj.refreshData();
    }
    removed(args: RemoveEventArgs): void {
        for (let i: number = 0; i < this.pivotObj.dataSourceSettings.columns.length; i++) {
            if ((this.pivotObj.dataSourceSettings.columns[i].name || this.pivotObj.dataSourceSettings.columns[i].caption) === (args.itemData as any).Name) {
                this.pivotObj.dataSourceSettings.columns[i].showSubTotals = true;
            }
        }
        for (let i: number = 0; i < this.pivotObj.dataSourceSettings.rows.length; i++) {
            if ((this.pivotObj.dataSourceSettings.rows[i].name || this.pivotObj.dataSourceSettings.rows[i].caption) === (args.itemData as any).Name) {
                this.pivotObj.dataSourceSettings.rows[i].showSubTotals = true;
            }
        }
        this.pivotObj.refreshData();
    }
    open(args: PopupEventArgs): void {
        (args.popup.element.querySelector(".e-filter-parent") as HTMLElement).style.display = 'none';
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-9 control-section'>
                    <PivotViewComponent id='PivotView' ref={(scope) => { this.pivotObj = scope; }} dataSourceSettings={dataSourceSettings} width={'100%'} height={'500'} gridSettings={{ columnWidth: 140 }}>
                    </PivotViewComponent>
                </div>
                <div className="col-lg-3 property-section pivot-table-property-section">
                    <PropertyPane title='Properties'>
                        <table id="property" title="Properties" style={{ width: '100%', height: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: 'auto' }}>
                                        <div className="total-options" style={{ paddingLeft: 0, marginRight: '10px' }}>Totals:
                                        </div>
                                    </td>
                                    <td style={{ width: 'auto' }}>
                                        <div>
                                            <DropDownListComponent enabled={true} ref={(scope) => { this.optionsdll = scope; }}
                                                change={this.onChange0.bind(this)} width={"100%"} id="options" type='text' tabIndex={0}
                                                dataSource={options} fields={{ value: 'value', text: 'text' }} value="grandTotals" />
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <div id="grandsum">
                            <table className="property-panel-table">
                                <tbody>
                                    <tr>
                                        <td>
                                            <div style={{ fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap' }}>
                                                Grand totals position
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio5" change={this.onChange1.bind(this)} label='Top' name='position' value="Top"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio6" checked={true} change={this.onChange1.bind(this)} label='Bottom' name='position' value="Bottom"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap', paddingLeft: '0' }}>
                                                    Hide grand totals
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio1" change={this.onChange.bind(this)} label='Row' name='Total' value="Row"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio2" change={this.onChange.bind(this)} label='Column' name='Total' value="Column"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio3" change={this.onChange.bind(this)} label='Both' name='Total' value="Both"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio4" checked={true} change={this.onChange.bind(this)} label='None' name='Total' value="None"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div id="subsum" style={{ display: 'none' }}>
                            <table className="property-panel-table">
                                <tbody>
                                    <tr>
                                        <td>
                                            <div style={{ fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap' }}>
                                                Sub-totals position
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio7" change={this.onChange3.bind(this)} label='Top' name='position1' value="Top"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio8" change={this.onChange3.bind(this)} label='Bottom' name='position1' value="Bottom"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio9" checked={true} change={this.onChange3.bind(this)} label='Auto' name='position1' value="Auto"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap', paddingLeft: '0' }}>
                                                    Hide sub-totals
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio10" change={this.onChange2.bind(this)} label='Row' name='Total1' value="Row"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio11" change={this.onChange2.bind(this)} label='Column' name='Total1' value="Column"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio12" change={this.onChange2.bind(this)} label='Both' name='Total1' value="Both"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div style={{ paddingLeft: 0 }}>
                                                <RadioButtonComponent id="radio13" checked={true} change={this.onChange2.bind(this)} label='None' name='Total1' value="None"></RadioButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap', paddingLeft: '0' }}>
                                                    Hide specific sub-totals
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colSpan={2}>
                                            <div>
                                                <MultiSelectComponent id="summary-values" dataSource={values} fields={field} mode="CheckBox"
                                                    showClearButton={true} enableSelectionOrder={false} showDropDownIcon={true} placeholder={placeholder}
                                                    select={this.select.bind(this)} removed={this.removed.bind(this)} open={this.open.bind(this)}>
                                                    <Inject services={[CheckBoxSelection]} />
                                                </MultiSelectComponent>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </PropertyPane>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SummaryCustomization />);