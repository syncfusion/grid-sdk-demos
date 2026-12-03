import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, GroupingBar, IDataOptions, IDataSet, Inject } from '@syncfusion/ej2-react-pivotview';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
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
    columns: [{ name: 'Year' }, { name: 'Order_Source', caption: 'Order Source' }],
    rows: [{ name: 'Country' }, { name: 'Products' }],
    formatSettings: [{ name: 'Amount', format: 'C0' }],
    dataSource: Pivot_Data,
    expandAll: false,
    values: [{ name: 'Sold', caption: 'Units Sold' },
    { name: 'Amount', caption: 'Sold Amount' }],
    filters: []
};

export class GroupingBarSample extends SampleBase<{}, {}> {

    public pivotObj: any;

    onFilter(args: any): void {
        this.pivotObj.groupingBarSettings.showFilterIcon = args.checked;
    }
    onSort(args: any): void {
        this.pivotObj.groupingBarSettings.showSortIcon = args.checked;
    }
    onRemove(args: any): void {
        this.pivotObj.groupingBarSettings.showRemoveIcon = args.checked;
    }
    onValueType(args: any): void {
        this.pivotObj.groupingBarSettings.showValueTypeIcon = args.checked;
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-9 control-section' id='pivot-table-section' style={{ overflow: 'initial' }}>
                    <PivotViewComponent id='PivotView' ref={(scope) => { this.pivotObj = scope; }} dataSourceSettings={dataSourceSettings} width={'100%'} height={'450'} showGroupingBar={true} groupingBarSettings={{showFieldsPanel: true}} gridSettings={{columnWidth: 140}} showValuesButton={true}>
                        <Inject services={[GroupingBar]} />
                    </PivotViewComponent>
                </div>
                <div className="col-lg-3 property-section">
                    <PropertyPane title='Properties'>
                        <table id="property" title="Properties" style={{ width: '100%', height:'100%'}}>
                            <tbody>
                                <tr style={{height:'50px'}}>
                                    <td>
                                        <div>
                                            <CheckBoxComponent id='sort' checked={true} label='Show Sort Icon' change={this.onSort.bind(this)} ></CheckBoxComponent>
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{height:'50px'}}>
                                    <td>
                                        <div>
                                            <CheckBoxComponent id='filter' checked={true} label='Show Filter Icon' change={this.onFilter.bind(this)} ></CheckBoxComponent>
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{height:'50px'}}>
                                    <td>
                                        <div>
                                            <CheckBoxComponent id='summary' checked={true} label='Show Value Type Icon' change={this.onValueType.bind(this)} ></CheckBoxComponent>
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{height:'50px'}}>
                                    <td>
                                        <div>
                                            <CheckBoxComponent id='remove' checked={true} label='Show Remove Icon' change={this.onRemove.bind(this)} ></CheckBoxComponent>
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
root.render(<GroupingBarSample />);