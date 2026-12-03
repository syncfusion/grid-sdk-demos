import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { SampleBase } from './sample-base';

import { PivotViewComponent, IDataOptions, IDataSet, GroupingBar, FieldList, VirtualScroll , Toolbar, ExcelExport, Inject } from '@syncfusion/ej2-react-pivotview';
import { Menu } from '@syncfusion/ej2-react-navigations';
import { Browser } from '@syncfusion/ej2-base';

/**
 * PivotView Default Sample.
 */

let dataSourceSettings: IDataOptions = {
    url: 'https://services.syncfusion.com/react/production/api/pivot/post',
    mode: 'Server',
    expandAll: true,
    enableSorting: true,
    columns: [ { name: 'Year', caption: 'Production Year' },
    ],
    values: [
        { name: 'Sold', caption: 'Units Sold' },
        { name: 'Amount', caption: 'Sold Amount' }
    ],
    rows: [{ name: 'Country' }, {name: 'Products'}],
    formatSettings: [{ name: 'Amount', format: 'C0' }, { name: 'Sold', format: 'N0' }],
    filters: []
};

export class PivotTableExporting extends SampleBase<{}, {}> {

    public pivotObj: any;
    public toolbarOptions: any = ['Chart', 'FieldList'];

    toolbarRender(args): void {
        args.customToolbar.splice(0, 0, {
            prefixIcon: 'e-menu-icon e-pivotview-excel-export e-icons',
            tooltipText: 'Excel Export as Pivot',
            click: this.toolbarClicked.bind(this),
        });
        args.customToolbar.splice(1, 0, {
            type: 'Separator'
        });
        args.customToolbar.splice(2, 0, {
            template: '<ul id="grid_menu"></ul>',
            id: 'custom_toolbar'
        });
        args.customToolbar.splice(3, 0, {
            type: 'Separator'
        });
    }

    onDataBound(): void {
        if (Browser.isDevice && this.pivotObj && this.pivotObj.enableRtl) {
            document.querySelector('.control-section').classList.add('e-rtl');
        }
        if (document.querySelector('#grid_menu .e-menu-item') == null) {
            let menuItems = [
                {
                    iconCss: 'e-toolbar-grid e-icons',
                    items: [
                        { text: 'Compact Layout', id: 'Compact' },
                        { text: 'Tabular Layout', id: 'Tabular' },
                    ],
                },
            ];
            new Menu(
                { items: menuItems, select: this.gridToolbarClicked },
                '#grid_menu'
            );
        }
    }

    toolbarClicked(): void {
        this.pivotObj.exportAsPivot();
    }

    gridToolbarClicked(args: any): void {
        if (this.pivotObj && this.pivotObj.gridSettings && this.pivotObj.gridSettings.layout !== args.item.id && (args.item.id == 'Compact' || args.item.id == 'Tabular')) {
            this.pivotObj.setProperties({
                gridSettings: {
                    layout: args.item.id
                },
                displayOption: {
                    view: 'Both', primary: 'Table'
                },
            }, true);
            this.pivotObj.refresh();
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <PivotViewComponent id='PivotView' ref={d => this.pivotObj = d} dataSourceSettings={dataSourceSettings} width={'100%'} height={'450'} showToolbar={true} allowPdfExport={true}
                        gridSettings={{ columnWidth: Browser.isDevice ? 100 : 120 }} showFieldList={true} showGroupingBar={true} allowDataCompression={true} allowExcelExport={true}
                        displayOption={{ view: 'Both' }} toolbar={this.toolbarOptions} chartSettings={{
                            title: 'Sales Analysis', primaryYAxis: { border: { width: 0 } }, legendSettings: { visible: false, },
                            chartSeries: { type: 'Bar', animation: { enable: false } }
                        }} toolbarRender={this.toolbarRender.bind(this)} dataBound={this.onDataBound}>
                        <Inject services={[FieldList, Toolbar, ExcelExport, GroupingBar, VirtualScroll]} />
                    </PivotViewComponent>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<PivotTableExporting />);