import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Page, Edit, CommandColumn, Sort, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { data } from '../data';
import { updateSampleSection } from './sample-base';

function CommandColumnEdit() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  const filterSettings: FilterSettingsModel = {type: 'Excel'};
  const editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, allowEditOnDblClick: false };
  const editparams: any = { params: { popupHeight: '300px' } };
  const validationRule: Object = { required: true };
  const commands: any = [{ type: 'Edit', buttonOption: { iconCss: ' e-icons e-edit', cssClass: 'e-flat' } },
  { type: 'Delete', buttonOption: { iconCss: 'e-icons e-delete', cssClass: 'e-flat' } },
  { type: 'Save', buttonOption: { iconCss: 'e-icons e-update', cssClass: 'e-flat' } },
  { type: 'Cancel', buttonOption: { iconCss: 'e-icons e-cancel-icon', cssClass: 'e-flat' } }];
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GridComponent id='gridcomp' dataSource={data} allowPaging={true} pageSettings={{ pageCount: 5 }} editSettings={editSettings} allowSorting={true} allowFiltering={true} filterSettings={filterSettings}>
          <ColumnsDirective>
            <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' isPrimaryKey={true} validationRules={validationRule}></ColumnDirective>
            <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' validationRules={validationRule}></ColumnDirective>
            <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' editType='numericedit' ></ColumnDirective>
            <ColumnDirective field='OrderDate' headerText='Order Date' editType='datepickeredit' format='yMd' width='170' ></ColumnDirective>
            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit' edit={editparams} ></ColumnDirective>
            <ColumnDirective headerText='Manage Records' width='160' commands={commands}></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Page, CommandColumn, Edit, Sort, Filter]} />
        </GridComponent>
      </div>
    </div>
  )
}
export default CommandColumnEdit;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<CommandColumnEdit />);