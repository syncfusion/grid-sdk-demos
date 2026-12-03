import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, GroupingBar, IDataOptions, IDataSet, Inject, DateGroup, LoadEventArgs } from '@syncfusion/ej2-react-pivotview';
import { ColumnRenderEventArgs } from '@syncfusion/ej2-react-pivotview';
import { SampleBase } from './sample-base';
import { extend } from '@syncfusion/ej2-base';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { MultiSelectComponent, CheckBoxSelection } from '@syncfusion/ej2-react-dropdowns';
import { GroupSettingsModel } from '@syncfusion/ej2-pivotview/src/model/datasourcesettings-model';
import { PropertyPane } from './property-pane';
import * as gData from './pivot-data/gData.json';


/**
 * PivotView Grouping Sample
 */
/* tslint:disable */
let data: any = (gData as any).data;
let selectedGroups: string[] = ['Years', 'Months', 'Days'];
let groupData: string[] = ['Years', 'Quarters', 'Months', 'Days'];
let dataSourceSettings: IDataOptions = {
    dataSource: extend([], data, null, true) as IDataSet[],
    expandAll: false,
    enableSorting: true,
    formatSettings: [{ name: 'Amount', format: 'C0' }, { name: 'Sold', format: 'N0' },
    { name: 'Date', type: 'date', format: 'dd/MM/yyyy-hh:mm a' }],
    rows: [{ name: 'Date', caption: 'Date' }],
    columns: [{ name: 'Product_ID', caption: 'Product ID' },
    { name: 'Products', caption: 'Products' }],
    values: [{ name: 'Sold', caption: 'Unit Sold' },
    { name: 'Amount', caption: 'Sold Amount' }],
    filters: [],
    groupSettings: [{ name: 'Date', type: 'Date', groupInterval: ['Years', 'Months', 'Days'] },
    { name: 'Product_ID', type: 'Number', rangeInterval: 4 }]
};

export class Grouping extends SampleBase<{}, {}> {

    public numberGroup: NumericTextBoxComponent;
    public pivotObj: any;

    beforeColumnsRender(args: ColumnRenderEventArgs): void {
        if (args.dataSourceSettings.rows.length > 3 && (args.columns[0].width as number) <= 250) {
            args.columns[0].width = 285;
        }
    }

    applyGroupSettings(args: any): void {
        if (args.name === 'select') {
            if (selectedGroups.indexOf(args.itemData) === -1) {
                selectedGroups.push(args.itemData);
            }
        } else {
            if (selectedGroups.indexOf(args.itemData) > -1) {
                var index = selectedGroups.indexOf(args.itemData);
                selectedGroups.splice(index, 1);
            }
        }
    }

    onClick(): void {
        let groupSettings: GroupSettingsModel[] = [];
        if (selectedGroups.length > 0) {
            groupSettings.push({ name: 'Date', type: 'Date', groupInterval: selectedGroups as DateGroup[] });
        }
        if (this.numberGroup.value > 1) {
            groupSettings.push({ name: 'Product_ID', type: 'Number', rangeInterval: this.numberGroup.value });
        }
        this.pivotObj.dataSourceSettings.groupSettings = groupSettings;
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-8 control-section' id='pivot-table-section' style={{ overflow: 'initial' }}>
                    <PivotViewComponent id='PivotView' ref={(scope) => { this.pivotObj = scope; }} dataSourceSettings={dataSourceSettings} width={'100%'} height={'450'} showGroupingBar={true} gridSettings={{ columnWidth: 140, columnRender: this.beforeColumnsRender }}>
                        <Inject services={[GroupingBar]} />
                    </PivotViewComponent>
                </div>
                <div className="col-lg-4 property-section pivot-table-property-section">
                    <PropertyPane title='Properties'>
                        <table id="property" title="Properties" style={{ width: '100%', height: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td>
                                        <div>Group Date by:
                                        </div>
                                    </td>
                                    <td style={{ paddingBottom: '16px' }}>
                                        <div className="datecls">
                                            <MultiSelectComponent id="dategroup" dataSource={groupData}
                                                mode="CheckBox" enableSelectionOrder={false} showDropDownIcon={true} popupWidth={'150'} width={'150'} value={selectedGroups}
                                                placeholder={'Search group'} filterBarPlaceholder={'Search group'}
                                                select={this.applyGroupSettings.bind(this)} removed={this.applyGroupSettings.bind(this)} aria-label={'multiselect'}>
                                                <Inject services={[CheckBoxSelection]} />
                                            </MultiSelectComponent>
                                        </div>
                                    </td>
                                </tr>
                                <tr className="input2cls" style={{ height: '50px' }}>
                                    <td>
                                        <div>Group Product ID by:
                                        </div>
                                    </td>
                                    <td style={{ paddingBottom: '16px' }}>
                                        <div className="numbercls">
                                            <NumericTextBoxComponent id="numbergroup" ref={(scope) => { this.numberGroup = scope; }} value={4} width={'150'} placeholder={'Example: 4'}
                                                format={'###'} min={1} max={10}>
                                            </NumericTextBoxComponent>
                                        </div>
                                    </td>
                                </tr>
                                <tr style={{ height: '50px' }}>
                                    <td></td>
                                    <td>
                                        <div style={{ float: 'right', marginRight: "4px" }}>
                                            <ButtonComponent id='group-apply' onClick={this.onClick.bind(this)} isPrimary={true}>Apply</ButtonComponent>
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
root.render(<Grouping />);