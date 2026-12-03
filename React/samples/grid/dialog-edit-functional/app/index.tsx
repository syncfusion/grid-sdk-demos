import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, Edit, Inject, Sort, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { data } from '../data';

import { updateSampleSection } from './sample-base';

function DialogEdit() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  const filterSettings: FilterSettingsModel = {type: 'Excel'};
  const toolbarOptions: any = ['Add', 'Edit', 'Delete'];
  const editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Dialog' };
  const editparams: any = { params: { popupHeight: '300px' } };
  const validationRules = { required: true };
  const orderidRules: Object = { required: true, number: true };
  const pageSettings: Object = { pageCount: 5 };
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GridComponent dataSource={data} toolbar={toolbarOptions} allowPaging={true} allowSorting={true} allowFiltering={true} filterSettings={filterSettings} editSettings={editSettings} pageSettings={pageSettings}>
          <ColumnsDirective>
            <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign='Right' validationRules={orderidRules} isPrimaryKey={true}></ColumnDirective>
            <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' validationRules={validationRules}></ColumnDirective>
            <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' editType='numericedit'></ColumnDirective>
            <ColumnDirective field='OrderDate' headerText='Order Date' editType='datepickeredit' format='yMd' width='170' ></ColumnDirective>
            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit' edit={editparams} ></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Page, Toolbar, Edit, Sort, Filter]} />
        </GridComponent>
      </div>
    </div>
  );
}
export default DialogEdit;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DialogEdit />);