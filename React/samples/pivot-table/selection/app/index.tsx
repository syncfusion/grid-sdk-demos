import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PropertyPane } from './property-pane';
import { PivotViewComponent, IDataOptions, IDataSet, PivotCellSelectedEventArgs } from '@syncfusion/ej2-react-pivotview';
import { SampleBase } from './sample-base';
import { SelectionMode } from '@syncfusion/ej2-pivotview';
import * as pivotData from './pivot-data/Pivot_Data.json';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';

import { SelectionType } from '@syncfusion/ej2-grids';

/**
 * PivotView Sample with Selection feature.
 */
/* tslint:disable */
let Pivot_Data: IDataSet[] = (pivotData as any).data;
let dataSourceSettings: IDataOptions = {
    enableSorting: true,
    columns: [{ name: 'Year' }, { name: 'Order_Source', caption: 'Order Source' }],
    rows: [{ name: 'Country' }, { name: 'Products' }],
    valueSortSettings: { headerDelimiter: ' - ' },
    dataSource: Pivot_Data,
    expandAll: true,
    formatSettings: [{ name: 'Amount', format: 'C0' }],
    values: [{ name: 'Sold', caption: 'Units Sold' }, { name: 'Amount', caption: 'Sold Amount' }],
    filters: []
};

export class Selection extends SampleBase<{}, {}> {

    private pivotObj: PivotViewComponent;
    private fields: object = { text: 'text', value: 'value' };
    private modes: { [key: string]: Object }[] = [
        { 'value': 'Cell', 'text': 'Cell' },
        { 'value': 'Row', 'text': 'Row Only' },
        { 'value': 'Column', 'text': 'Column Only' },
        { 'value': 'Both', 'text': 'Both' }
    ];
    private types: { [key: string]: Object }[] = [
        { 'value': 'Multiple', 'text': 'Multiple' },
        { 'value': 'Single', 'text': 'Single' }
    ];
    onSelected(args: PivotCellSelectedEventArgs): void {
        document.getElementById('EventLog').innerHTML = '';
        if (args.selectedCellsInfo.length > 0) {
            for (var cell of args.selectedCellsInfo) {
                var summMeasure = this.pivotObj.engineModule.fieldList[cell.measure] ? this.pivotObj.engineModule.fieldList[cell.measure].aggregateType + ' of ' +
                    this.pivotObj.engineModule.fieldList[cell.measure].caption : '';
                this.appendElement(
                    (cell.columnHeaders == '' ? '' : 'Column Headers: ' + '<b>' + cell.columnHeaders + '</b></br>') +
                    (cell.rowHeaders == '' ? '' : 'Row Headers: ' + '<b>' + cell.rowHeaders + '</b></br>') +
                    (summMeasure == '' ? '' : 'Measure: ' + '<b>' + summMeasure + '</b></br>') +
                    'Value: ' + '<b>' + cell.currentCell.formattedText + '</b><hr></br>');
            }
        }
    }
    modeOnChange(args: ChangeEventArgs): void {
        this.pivotObj.gridSettings.selectionSettings.mode = args.value as SelectionMode;
        this.pivotObj.renderModule.updateGridSettings();
    }
    typeOnChange(args: ChangeEventArgs): void {
        this.pivotObj.gridSettings.selectionSettings.type = args.value as SelectionType;
        this.pivotObj.renderModule.updateGridSettings();
    }
    appendElement(html: string): void {
        let span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        var log: HTMLElement = document.getElementById('EventLog');
        log.appendChild(span);
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-8 control-section' style={{ overflow: 'auto' }}>
                    <PivotViewComponent id='PivotView' ref={d => this.pivotObj = d} dataSourceSettings={dataSourceSettings} width={'100%'} height={'400'}
                        cellSelected={this.onSelected.bind(this)}
                        gridSettings={{
                            columnWidth: 120, allowSelection: true,
                            selectionSettings: { mode: 'Cell', type: 'Multiple', cellSelectionMode: 'Box' }
                        }}>
                    </PivotViewComponent>
                </div>
                <div className='col-lg-4 property-section pivottable-property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='pivot-property-panel-table property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td>
                                        <div>Selection Modes:
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <DropDownListComponent floatLabelType={'Auto'} fields={this.fields} change={this.modeOnChange.bind(this)} id="mode" index={0} enabled={true} dataSource={this.modes} />
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td>
                                        <div>Selection Types:
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <DropDownListComponent floatLabelType={'Auto'} fields={this.fields} change={this.typeOnChange.bind(this)} id="type" index={0} enabled={true} dataSource={this.types} />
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
                                        <div className="eventarea" style={{ height: '230px', overflow: 'auto' }}>
                                            <span className="EventLog" id="EventLog" style={{ wordBreak: 'normal' }}></span>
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
root.render(<Selection />);