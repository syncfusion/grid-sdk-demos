import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Edit, Toolbar, Page, Inject, Sort, BeforeAutoFillEventArgs, FilterSettingsModel, Filter, SelectionSettingsModel,
  AggregatesDirective, AggregateDirective, AggregateColumnsDirective, AggregateColumnDirective, Aggregate,
} from '@syncfusion/ej2-react-grids';
import { inventoryStoreData } from '../data';

import { updateSampleSection } from './sample-base';

function BatchEdit() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  let gridRef: GridComponent | null;
  const toolbarOptions: any = ['Add', 'Delete', 'Update', 'Cancel', 'Undo', 'Redo'];
  const filterSettings: FilterSettingsModel = {type: 'CheckBox'};
  const editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Batch', enableUndoRedo: true };
  const pageSettings: Object = { pageCount: 5 };
  const selectionSettings: SelectionSettingsModel = { mode: 'Cell', type: 'Multiple' };
  const getCategoryFromProduct = (productName: any): any => {
    const item = inventoryStoreData.find((data) => data.Product === productName);
    return item ? item.Category : '';
  };

  const beforeBatchSave = (args: any): void => {
    const changes: any = gridRef.getBatchChanges() as any;
    changes.addedRecords.forEach((row: any) => {
      row.Category = getCategoryFromProduct(row.Product);
    });
  };

  const cellEdit = (args: any): void => {
    if (args.type === 'edit' && args.columnName === 'Product') {
      args.cancel = true;
    }
  };
  const categoryTemplate = (props: any) => {
    const category = (props.Category || getCategoryFromProduct(props.Product) || '').toString();
    let cls = 'e-cat-default';
    if (category === 'IT Asset') cls = 'e-cat-it-asset';
    else if (category === 'IT Infrastructure') cls = 'e-cat-it-infrastructure';
    else if (category === 'Admin') cls = 'e-cat-admin';
    else if (category === 'Security') cls = 'e-cat-security';
    else if (category === 'Facilities') cls = 'e-cat-facilities';
    else if (category === 'Finance') cls = 'e-cat-finance';
    else if (category === 'Sales') cls = 'e-cat-Sales';
    else if (category === 'Marketing') cls = 'e-cat-marketing';
    else if (category === 'Training') cls = 'e-cat-training';

    return (
      <div>
        <div style={{ fontWeight: 600 }}>{props.Product}</div>
        <span className={`e-category-badge ${cls}`} style={{ marginTop: '6px' }}>
          {category}
        </span>
      </div>
    );
  };
 
  return (
    <div className='control-pane'>
      <div className='control-section'>
          <GridComponent id="BatchEdit" dataSource={inventoryStoreData} pageSettings={pageSettings} allowSorting={true} toolbar={toolbarOptions} allowPaging={true} editSettings={editSettings} allowFiltering={true} filterSettings={filterSettings}
            selectionSettings={selectionSettings} height={400} clipMode='EllipsisWithTooltip' ref={grid => gridRef = grid} cellEdit={cellEdit} beforeBatchSave={beforeBatchSave}>
          <ColumnsDirective>
            <ColumnDirective field='ID' headerText='ID' width='150' textAlign='Right' isPrimaryKey={true} validationRules={{ required: true }}></ColumnDirective>
            <ColumnDirective field='Product' headerText='Product Name' width='160' template={categoryTemplate} editType='dropdownedit' defaultValue='MacBook Pro'></ColumnDirective>
            <ColumnDirective field='VendorA' headerText='Vendor A (units)' textAlign='Right' width='160' editType='numericedit' edit={{ params: { showSpinButton: false } }}></ColumnDirective>
            <ColumnDirective field='VendorB' headerText='Vendor B (units)' textAlign='Right' width='160' editType='numericedit' edit={{ params: { showSpinButton: false } }}></ColumnDirective>
            <ColumnDirective field='VendorC' headerText='Vendor C (units)' textAlign='Right' width='160' editType='numericedit' edit={{ params: { showSpinButton: false } }}></ColumnDirective>
            <ColumnDirective field='VendorD' headerText='Vendor D (units)' textAlign='Right' width='160' editType='numericedit' edit={{ params: { showSpinButton: false } }}></ColumnDirective>
            <ColumnDirective field='UnitPrice' headerText='Price (per unit)' format='C2' width='160' textAlign='Right' editType='numericedit' edit={{ params: { showSpinButton: false } }} validationRules={{ required: true, min: 1 }}></ColumnDirective>
          </ColumnsDirective>
            <AggregatesDirective>
              <AggregateDirective>
                <AggregateColumnsDirective>
                  <AggregateColumnDirective field='VendorA' type='Sum' format='N' footerTemplate='Total: ${Sum}' />
                  <AggregateColumnDirective field='VendorB' type='Sum' format='N' footerTemplate='Total: ${Sum}' />
                  <AggregateColumnDirective field='VendorC' type='Sum' format='N' footerTemplate='Total: ${Sum}' />
                  <AggregateColumnDirective field='VendorD' type='Sum' format='N' footerTemplate='Total: ${Sum}' />
                </AggregateColumnsDirective>
              </AggregateDirective>
            </AggregatesDirective>
            <Inject services={[Page, Toolbar, Edit, Sort, Filter, Aggregate]} />
          </GridComponent>
      </div>
    </div>
  )
}
export default BatchEdit;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<BatchEdit />);