import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PropertyPane } from './property-pane';
import { PivotViewComponent, IDataOptions, HyperCellClickEventArgs, IAxisSet, Condition } from '@syncfusion/ej2-react-pivotview';
import { HyperlinkSettingsModel, IDataSet } from '@syncfusion/ej2-react-pivotview';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { NumericTextBoxComponent, MaskedTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from './sample-base';
import * as pivotData from './pivot-data/Pivot_Data.json';


/**
 * PivotView Hyperlink Sample.
 */
/* tslint:disable */
let Pivot_Data: IDataSet[] = (pivotData as any).data;
let dataSourceSettings: IDataOptions = {
    formatSettings: [{ name: 'Amount', format: 'C0' }],
    drilledMembers: [{ name: 'Country', items: ['France', 'Germany'] }],
    filters: [{ name: 'Product_Categories', caption: 'Product Categories' }],
    rows: [{ name: 'Country' }, { name: 'Products' }],
    columns: [{ name: 'Year' }],
    values: [{ name: 'In_Stock', caption: 'In Stock' }, { name: 'Sold', caption: 'Units Sold' },
    { name: 'Amount', caption: 'Sold Amount' }],
    dataSource: Pivot_Data,
    expandAll: true
};
let hyperlinkSettings: HyperlinkSettingsModel = {
    showValueCellHyperlink: true,
    cssClass: 'e-custom-class'
};
let operators: string[] = ['Equals', 'NotEquals', 'GreaterThan', 'GreaterThanOrEqualTo',
    'LessThan', 'LessThanOrEqualTo', 'Between', 'NotBetween'];
let measures: { [key: string]: Object }[] = [
    { value: 'In_Stock', text: 'In Stock' },
    { value: 'Sold', text: 'Units Sold' },
    { value: 'Amount', text: 'Sold Amount' }
];
let options: { [key: string]: Object }[] = [
    { value: 'allcells', text: 'All cells' },
    { value: 'rowheader', text: 'Row headers' },
    { value: 'columnheader', text: 'Column headers' },
    { value: 'valuecells', text: 'Value cells' },
    { value: 'summarycells', text: 'Summary cells' },
    { value: 'conditional', text: 'Condition based option' },
    { value: 'headertext', text: 'Header based option' }
];
let measureFields: object = { text: 'text', value: 'value' };
let pivotObj: PivotViewComponent;
let optionsdll: DropDownListComponent;
let measuresddl: DropDownListComponent;
let applyBtn: ButtonComponent;
let operatorddl: DropDownListComponent;
let valueInput1: NumericTextBoxComponent;
let valueInput2: NumericTextBoxComponent;
let textInput: MaskedTextBoxComponent;
let alertButtons: Object[];

export class HyperLink extends SampleBase<{}, {}> {

    onCellClick(args: HyperCellClickEventArgs): void {
        let cell: string = '';
        if (args.currentCell.className.indexOf('e-stot') > -1 ||
            args.currentCell.className.indexOf('e-gtot') > -1 ||
            args.currentCell.className.indexOf('e-summary') > -1) {
            cell += 'Summary ';
        }
        if ((args.currentCell.querySelector('.e-headercelldiv') && !(args.data as IAxisSet).indexObject) ||
            args.currentCell.className.indexOf('e-cellvalue') > -1) {
            cell += 'Value Header ';
        } else if (args.currentCell.parentElement.className.indexOf('e-rowsheader') > -1 || args.currentCell.className.indexOf('e-rowsheader') > -1) {
            cell += 'Row Header ';
        } else if (args.currentCell.className.indexOf('e-columnsheader') > -1 ||
            args.currentCell.className.indexOf('e-pivotcell-container') > -1) {
            cell += 'Column Header ';
        } else if (args.currentCell.className.indexOf('e-valuescontent') > -1) {
            cell += 'Value ';
        }
        if (args.currentCell.querySelector('a') &&
            (args.currentCell.querySelector('a').innerText === 'France' || args.currentCell.querySelector('a').innerText === 'Germany')) {
            let country: string = args.currentCell.querySelector('a').innerText;
            args.currentCell.querySelector('a').setAttribute('data-url', (country === 'France' ?
                'https://en.wikipedia.org/wiki/France' : 'https://en.wikipedia.org/wiki/Germany'));
            args.cancel = false;
        } else {
            this.appendElement('<b>' + cell + '</b>' + ' cell click event called<hr>');
        }
    }

    onOptionChange(args: ChangeEventArgs): void {
        (document.querySelector('.text1cls') as HTMLElement).style.display = 'none';
        (document.querySelector('.text2cls') as HTMLElement).style.display = 'none';
        (document.querySelector('.measurecls') as HTMLElement).style.display = 'none';
        (document.querySelector('.conditioncls') as HTMLElement).style.display = 'none';
        (document.querySelector('.input1cls') as HTMLElement).style.display = 'none';
        (document.querySelector('.input2cls') as HTMLElement).style.display = 'none';
        (document.querySelector('.textinputcls') as HTMLElement).style.display = 'none';
        (document.querySelector('.updatecls') as HTMLElement).style.display = 'none';
        if (args.value == 'allcells') {
            pivotObj.hyperlinkSettings = {
                showHyperlink: true,
                showRowHeaderHyperlink: false,
                showColumnHeaderHyperlink: false,
                showValueCellHyperlink: false,
                showSummaryCellHyperlink: false,
                headerText: undefined,
                conditionalSettings: []
            };
        } else if (args.value == 'rowheader') {
            pivotObj.hyperlinkSettings = {
                showHyperlink: false,
                showRowHeaderHyperlink: true,
                showColumnHeaderHyperlink: false,
                showValueCellHyperlink: false,
                showSummaryCellHyperlink: false,
                headerText: undefined,
                conditionalSettings: []
            };
        } else if (args.value == 'columnheader') {
            pivotObj.hyperlinkSettings = {
                showHyperlink: false,
                showRowHeaderHyperlink: false,
                showColumnHeaderHyperlink: true,
                showValueCellHyperlink: false,
                showSummaryCellHyperlink: false,
                headerText: undefined,
                conditionalSettings: []
            };
        } else if (args.value == 'valuecells') {
            pivotObj.hyperlinkSettings = {
                showHyperlink: false,
                showRowHeaderHyperlink: false,
                showColumnHeaderHyperlink: false,
                showValueCellHyperlink: true,
                showSummaryCellHyperlink: false,
                headerText: undefined,
                conditionalSettings: []
            };
        } else if (args.value == 'summarycells') {
            pivotObj.hyperlinkSettings = {
                showHyperlink: false,
                showRowHeaderHyperlink: false,
                showColumnHeaderHyperlink: false,
                showValueCellHyperlink: false,
                showSummaryCellHyperlink: true,
                headerText: undefined,
                conditionalSettings: []
            };
        } else if (args.value == 'conditional') {
            (document.querySelector('.text1cls') as HTMLElement).style.display = '';
            (document.querySelector('.measurecls') as HTMLElement).style.display = '';
            (document.querySelector('.conditioncls') as HTMLElement).style.display = '';
            (document.querySelector('.input1cls') as HTMLElement).style.display = '';
            if (operatorddl.value === 'Between' || operatorddl.value === 'NotBetween') {
                (document.querySelector('.input2cls') as HTMLElement).style.display = '';
            }
            (document.querySelector('.updatecls') as HTMLElement).style.display = '';
        } else if (args.value == 'headertext') {
            (document.querySelector('.text2cls') as HTMLElement).style.display = '';
            (document.querySelector('.textinputcls') as HTMLElement).style.display = '';
            (document.querySelector('.updatecls') as HTMLElement).style.display = '';
        }
    }

    onClick(): void {
        if (optionsdll.value === 'conditional') {
            pivotObj.hyperlinkSettings = {
                showHyperlink: false,
                showRowHeaderHyperlink: false,
                showColumnHeaderHyperlink: false,
                showValueCellHyperlink: false,
                showSummaryCellHyperlink: false,
                headerText: undefined,
                conditionalSettings: [
                    {
                        measure: measuresddl.value as string,
                        conditions: operatorddl.value as Condition,
                        value1: valueInput1.value,
                        value2: valueInput2.value
                    }
                ]
            };
        } else if (optionsdll.value === 'headertext') {
            pivotObj.hyperlinkSettings = {
                showHyperlink: false,
                showRowHeaderHyperlink: false,
                showColumnHeaderHyperlink: false,
                showValueCellHyperlink: false,
                showSummaryCellHyperlink: false,
                headerText: textInput.value,
                conditionalSettings: []
            };
        }
    }

    onOperatorChange(args: ChangeEventArgs): void {
        if (args.value === 'Between' || args.value === 'NotBetween') {
            (document.querySelector('.input2cls') as HTMLElement).style.display = '';
        } else {
            (document.querySelector('.input2cls') as HTMLElement).style.display = 'none';
        }
    }

    onClear(): void {
        document.getElementById('EventLog').innerHTML = '';
    }

    appendElement(html: string): void {
        let span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        let log: HTMLElement = document.getElementById('EventLog');
        log.insertBefore(span, log.firstChild);
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section' style={{ overflow: 'auto' }}>
                    <div className='col-lg-8 adaptive'>
                        <PivotViewComponent id='PivotView' ref={(pivotview) => { pivotObj = pivotview }} showTooltip={false} dataSourceSettings={dataSourceSettings}
                            width={'100%'} height={'600'} gridSettings={{ columnWidth: 140 }} hyperlinkSettings={hyperlinkSettings} hyperlinkCellClick={this.onCellClick.bind(this)}></PivotViewComponent>
                    </div>
                    <div className='col-lg-4 property-section pivottable-property-section'>
                        <PropertyPane title='Properties'>
                            <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                                <tbody>
                                    <tr style={{ height: "50px" }}>
                                        <td>
                                            <div>
                                                Show Hyperlink:
                                            </div>
                                        </td>
                                        <td>
                                            <div>
                                                <DropDownListComponent ref={(scope) => { optionsdll = scope; }} index={3} width={'100%'} id="fields"
                                                    change={this.onOptionChange.bind(this)} dataSource={options} fields={measureFields}></DropDownListComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="text1cls" style={{ height: "50px", display: "none" }}>
                                        <td colSpan={2}>
                                            <div>Condition based settings:
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="measurecls" style={{ height: "50px", display: "none" }}>
                                        <td>
                                            <div>
                                                Measures:
                                            </div>
                                        </td>
                                        <td>
                                            <div>
                                                <DropDownListComponent ref={(scope) => { measuresddl = scope; }} index={0} width={'100%'} id="measures"
                                                    dataSource={measures} fields={measureFields}></DropDownListComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="conditioncls" style={{ height: "50px", display: "none" }}>
                                        <td>
                                            <div>
                                                Condition:
                                            </div>
                                        </td>
                                        <td>
                                            <div className='conditionscls'>
                                                <DropDownListComponent ref={(scope) => { operatorddl = scope; }} value={'NotEquals'} width={'100%'} id="conditions"
                                                    change={this.onOperatorChange.bind(this)} dataSource={operators}></DropDownListComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="input1cls" style={{ height: "50px", display: "none" }}>
                                        <td>
                                            <div>
                                                Value 1:
                                            </div>
                                        </td>
                                        <td>
                                            <div className="value1cls">
                                                <NumericTextBoxComponent id="value1" ref={(scope) => { valueInput1 = scope; }} value={0}
                                                    width={'100%'} placeholder='Example: 400'>
                                                </NumericTextBoxComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="input2cls" style={{ height: "50px", display: "none" }}>
                                        <td>
                                            <div>
                                                Value 2:
                                            </div>
                                        </td>
                                        <td>
                                            <div className="value2cls">
                                                <NumericTextBoxComponent id="value2" ref={(scope) => { valueInput2 = scope; }} value={0}
                                                    width={'100%'} placeholder='Example: 4000'>
                                                </NumericTextBoxComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="text2cls" style={{ height: "50px", display: "none" }}>
                                        <td colSpan={2}>
                                            <div>Header based settings:
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="textinputcls" style={{ height: "50px", display: "none" }}>
                                        <td>
                                            <div>Header Text:
                                            </div>
                                        </td>
                                        <td>
                                            <div className="textcls">
                                                <MaskedTextBoxComponent id="text" ref={(scope) => { textInput = scope; }} value={''}
                                                    width={'100%'} placeholder='Example: "FY 2025.In Stock"'>
                                                </MaskedTextBoxComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr className="updatecls" style={{ height: '50px', display: "none" }}>
                                        <td colSpan={2}>
                                            <div style={{ float: 'right', marginRight: "4px" }}>
                                                <ButtonComponent id='apply' ref={(scope) => { applyBtn = scope; }} onClick={this.onClick.bind(this)} isPrimary={true}>Apply</ButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colSpan={2}>
                                            <div><b>
                                                <hr></hr>Event Trace:
                                                </b>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td colSpan={2}>
                                            <div className="eventarea" style={{ height: '160px', overflow: 'auto' }}>
                                                <span className="EventLog" id="EventLog" style={{ wordBreak: 'normal' }}></span>
                                            </div>
                                        </td>
                                    </tr>
                                    <tr style={{ height: '50px' }}>
                                        <td colSpan={2}>
                                            <div className="evtbtn" style={{ float: 'right', marginRight: '4px' }}>
                                                <ButtonComponent id='clear' onClick={this.onClear.bind(this)} >Clear</ButtonComponent>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </PropertyPane>
                    </div>

                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<HyperLink />);