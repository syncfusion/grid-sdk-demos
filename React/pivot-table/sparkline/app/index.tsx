import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet } from '@syncfusion/ej2-react-pivotview';
import { GridSettings } from '@syncfusion/ej2-pivotview/src/pivotview/model/gridsettings';
import { SampleBase } from './sample-base';

import { SparklineComponent, SparklineTooltip } from '@syncfusion/ej2-react-charts';
import * as rData from './pivot-data/sparkLine.json';
import { DropDownList } from '@syncfusion/ej2-react-dropdowns';

/**
 * PivotView SparkLine Sample.
 */
let Pivot_Data: IDataSet[] = (rData as any).data;
let chartType = 'Column';
let isDropDownExist = true;
let chartData: string[] = ['Line', 'Column', 'Area', 'WinLoss'];
let obj = {};
let sparkline: SparklineComponent;
SparklineComponent.Inject(SparklineTooltip);
let dataSourceSettings: IDataOptions = {
    enableSorting: true,
    dataSource: Pivot_Data,
    rows: [{ name: 'Region' }, { name: 'Product' }],
    columns: [{ name: 'Year' }],
    values: [{ name: 'Amount' }],
    formatSettings: [{ name: 'Amount', format: 'C0' }, { name: 'Month' }],
    sortSettings: [{ name: 'Month', membersOrder: ['January'] }],
    expandAll: false,
    filters: [],
    drilledMembers: [{ name: 'Region', items: ['Asia'] }]
};

export class SparkLine extends SampleBase<{}, {}> {
    public gridSettings: GridSettings = {
        columnWidth: 110,
        rowHeight: 70,
        queryCellInfo: this.queryCellInfo.bind(this),
        columnRender: this.columnRender.bind(this),
        headerCellInfo: this.headerCellInfo.bind(this)
    } as GridSettings;
    public pivotObj: PivotViewComponent;
    
    queryCellInfo(args): void {
        let colIndex = Number(args.cell.getAttribute('aria-colindex')) - 1;
        if (args.data[colIndex].isGrandSum && args.data[colIndex].columnHeaders == '') {
            args.cell.innerText = '';
            let div = document.createElement('div');
            div.id = 'chart' + args.data[colIndex].rowIndex;
            div.style.marginTop = '20px';
            args.cell.appendChild(div);

            let data: any = [];
            for (let i = 1; i < Object.keys(args.data).length - 1; i++) {
                let object = {
                    x: i,
                    xval: args.data[i].columnHeaders,
                    yval: args.data[i].actualValue,
                };
                data.push(object);
            }
            obj[args.data[colIndex].rowIndex] = data;
        }
    }

    headerCellInfo(args): void {
        if (args.cell?.column?.customAttributes?.cell.type == 'grand sum') {
            let input = document.createElement('input');
            input.type = 'text';
            input.tabIndex = 1;
            input.id = 'grandTotal_dropdown';
            args.node.style.textAlign = 'right';
            args.node.querySelector('.e-pivotcell-container').appendChild(input);
            args.node.querySelector('.e-headertext').style.alignSelf = 'unset';
            if (this.pivotObj && this.pivotObj.enableRtl) {
                const headerText: HTMLElement = args.node.querySelector('.e-headertext') as HTMLElement;
                if (headerText) {
                    headerText.style.textAlign = 'left';
                }
            }
            args.node.querySelector('.e-headertext').innerText = 'Total Sales Comparison';
            isDropDownExist = true;
        }
    }

    columnRender(args): void {
        args.columns[0].width = 175;
        for (let i = 1; i < args.columns.length - 1; i++) {
            args.columns[i].width = 140;
        }
        args.columns[args.columns.length - 1].width = 500;
    }

    onDataBound(): void {
        if (isDropDownExist) {
            isDropDownExist = false;
            let chartTypeDropDown: DropDownList = new DropDownList({
                floatLabelType: 'Auto',
                dataSource: chartData,
                value: chartType,
                width: 200,
                change: (args: any) => {
                    chartType = args.value;
                    this.pivotObj.refreshData();
                },
            });
            chartTypeDropDown.appendTo('#grandTotal_dropdown');
        }
        let keys = Object.keys(obj);
        for (let i = 0; i < Object.keys(obj).length; i++) {
            sparkline = new SparklineComponent({
                height: '60px',
                lineWidth: 1,
                type: chartType as any,
                valueType: 'Category',
                dataSource: obj[keys[i]],
                xName: 'xval',
                yName: 'yval',
                enableRtl: this.pivotObj ? this.pivotObj.enableRtl : false,
                markerSettings: {
                    visible: ['High', 'Low'],
                    size: 3,
                },
                highPointColor: 'blue',
                lowPointColor: 'red',
                tiePointColor: 'pink',
                tooltipSettings: {
                    format: '${xval}: $ ${yval}',
                    visible: true,
                    trackLineSettings: {
                        visible: true,
                        color: '#033e96',
                        width: 1
                    }
                },
            });
            sparkline.appendTo('#chart' + keys[i]);
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section' id='pivot-table-section'>
                    <PivotViewComponent id='PivotView_sparkline' ref={(pivotview) => { this.pivotObj = pivotview }} dataSourceSettings={dataSourceSettings} width={'100%'} height={'450'} gridSettings={this.gridSettings}
                        showTooltip={false} dataBound={this.onDataBound}>
                    </PivotViewComponent>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SparkLine />);