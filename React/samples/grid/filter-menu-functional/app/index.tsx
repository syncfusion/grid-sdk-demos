import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Sort, Filter, Inject, FilterType } from '@syncfusion/ej2-react-grids';
import { updateSampleSection } from './sample-base';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { Query, DataManager, UrlAdaptor } from '@syncfusion/ej2-data';

function FilterMenu() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const SAMPLE_CSS = `
    span.e-input-group.e-ddl[aria-controls="ddlelement_popups"],
    span.e-input-group.e-ddl[aria-controls="ddlelement"] {
        margin-right: 15px;
    }`;
    let checkBoxInstance: CheckBoxComponent;
    let immediateCheckBoxInstance: CheckBoxComponent;
    const hostUrl: string = 'https://services.syncfusion.com/react/production/';
    const data: DataManager = new DataManager({ url: hostUrl + 'api/UrlDataSource', adaptor: new UrlAdaptor  });
    const query: Query = new Query().addParams('dataCount', '10000');
    let gridInstance: GridComponent;
    const filterType: { [key: string]: Object }[] = [
        { text: 'Menu', value: 'Menu' },
        { text: 'Checkbox', value: 'CheckBox' },
        { text: 'Excel', value: 'Excel' },
    ];
    const filterSettings: any = { type: 'Menu' }
    const fields: Object = { text: 'text', value: 'value' };
    function onChange(sel: { itemData: { text: string, value: string } }): void {
        checkBoxInstance.checked = false;
        immediateCheckBoxInstance.checked = false;
        gridInstance.filterSettings.enableInfiniteScrolling = false;
        gridInstance.filterSettings.mode = 'Default';
        gridInstance.filterSettings.type = sel.itemData.value as FilterType;
        gridInstance.clearFiltering();
        if (gridInstance.filterSettings.type === 'Excel' || gridInstance.filterSettings.type === 'CheckBox') {
            checkBoxInstance.disabled = false;
            immediateCheckBoxInstance.disabled = false;
        } else {
            checkBoxInstance.disabled = true;
            immediateCheckBoxInstance.disabled = true;
        }
    }
    function checkboxOnChange(args: ChangeEventArgs): void {
        gridInstance.filterSettings.enableInfiniteScrolling = args.checked;
    }
    function immediateCheckboxOnChange(args: ChangeEventArgs): void {
        gridInstance.filterSettings.mode = args.checked ? 'Immediate' : 'Default';
    }
    return (
        <div className='control-pane'>
            <div className='control-section row'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ padding: '14px', display: 'inline-block' }}>
                        <DropDownListComponent id="ddlelement" dataSource={filterType} fields={fields} change={onChange.bind(this)} index={0} popupHeight="150px" width="200px" />
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        <CheckBoxComponent ref={checkBox => checkBoxInstance = checkBox} label='Enable OnDemand ' labelPosition='Before' disabled={true} change={checkboxOnChange.bind(this)}></CheckBoxComponent> 
                        <CheckBoxComponent ref={checkBox => immediateCheckBoxInstance = checkBox} label='Enable Immediate Filter ' labelPosition='Before' disabled={true} change={immediateCheckboxOnChange.bind(this)}></CheckBoxComponent>
                    </div>
                    </div>
                </div>
                <GridComponent  dataSource={data} query={query} allowSorting={true} allowPaging={true} ref={grid => gridInstance = grid} pageSettings={{ pageSize: 10, pageCount: 5 }} allowFiltering={true} filterSettings={filterSettings} clipMode='EllipsisWithTooltip'>
                    <ColumnsDirective>
                        <ColumnDirective field='EmployeeID' headerText='Employee ID' width='120' textAlign='Right'></ColumnDirective>
                        <ColumnDirective field='Employees' headerText='Employee Name' width='150'></ColumnDirective>
                        <ColumnDirective field='Designation' headerText='Designation' width='130' textAlign='Right' />
                        <ColumnDirective field='CurrentSalary' headerText='CurrentSalary' width='120' format='C2' textAlign='Right'/>
                    </ColumnsDirective>
                    <Inject services={[Filter, Page, Sort]} />
                </GridComponent>
            </div>

        </div>
    )
}
export default FilterMenu;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<FilterMenu />);