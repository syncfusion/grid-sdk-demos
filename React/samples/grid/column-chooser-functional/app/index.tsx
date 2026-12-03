import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, ToolbarItems, ColumnChooser, Inject, Sort, FilterSettingsModel, EditSettingsModel, Filter, Edit, ColumnChooserSettingsModel } from '@syncfusion/ej2-react-grids';
import { orderedData } from '../data';
import { updateSampleSection } from './sample-base';
import { ChangeEventArgs, CheckBoxComponent } from '@syncfusion/ej2-react-buttons';

function ColChooser() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const SAMPLE_CSS = `
    #immediateContainer {
      padding-bottom: 10px;
      padding-left: 10px;
      display: flex;
      justify-content: flex-end;
    }`;
    let gridInstance: GridComponent;
    const filterSettings: FilterSettingsModel = {type: 'CheckBox'};
    const editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    const customeridRule: Object = { required: true, minLength: 5};
    const orderidRules: Object = { required: true, number: true };
    const freightRules: Object = { required: true, min: 0 };
    const toolbarOptions: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'];
    const columnChooserSettings: ColumnChooserSettingsModel = { mode: 'Immediate' }; 
    function checkboxOnChange(args: ChangeEventArgs): void {
        if (args.checked) {
            gridInstance.columnChooserSettings = { mode: 'Immediate' };
        } else {
            gridInstance.columnChooserSettings = { mode: 'Default' };
        }
    }
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <style>
                    {SAMPLE_CSS}
                </style>
                <div id="immediateContainer">
                    <CheckBoxComponent label='Immediate Column Chooser Mode' labelPosition='After' checked={true} change={checkboxOnChange.bind(this)}></CheckBoxComponent>
                </div>
                <GridComponent dataSource={orderedData} toolbar={toolbarOptions} allowPaging={true} showColumnChooser={true} allowSorting={true} pageSettings={{ pageCount: 5 }} editSettings={editSettings} allowFiltering={true} filterSettings={filterSettings}
                    ref={grid => gridInstance = grid} columnChooserSettings={columnChooserSettings} clipMode='EllipsisWithTooltip'>
                    <ColumnsDirective>
                        <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' showInColumnChooser={false} validationRules={orderidRules} isPrimaryKey={true}></ColumnDirective>
                        <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' showInColumnChooser={false} validationRules={customeridRule}></ColumnDirective>
                        <ColumnDirective field='OrderDate' headerText='Order Date' width='130' format='yMd' textAlign='Right' editType='datepickeredit' validationRules={{ required: true }}/>
                        <ColumnDirective field='ShippedDate' headerText='Shipped Date' width='130' format='yMd' textAlign='Right' editType='datepickeredit' validationRules={{ required: true }} />
                        <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' validationRules={freightRules} editType='numericedit' />
                        <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Toolbar, Page, ColumnChooser, Sort, Edit, Filter]} />
                </GridComponent>
            </div>
        </div >
    )
}
export default ColChooser;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ColChooser />);