import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Resize, Inject, Sort, Toolbar, ToolbarItems, FilterSettingsModel, EditSettingsModel, Filter, Edit} from '@syncfusion/ej2-react-grids';
import { orderDetails } from '../data';
import { updateSampleSection } from './sample-base';

function ColumnResizing() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const filterSettings: FilterSettingsModel = {type: 'Excel'};
    const toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
    const editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    const customeridRule: Object = { required: true, minLength: 5};
    const orderidRules: Object = { required: true, number: true };
    const freightRules: Object = { required: true, min: 0 };
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div style={{ overflowX: 'auto', marginLeft: '4px' }}>
                    <GridComponent dataSource={orderDetails} allowResizing={true} height='400' width='850' autoFit={true} allowSorting={true} editSettings={editSettings} allowFiltering={true} filterSettings={filterSettings} toolbar={toolbar}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' minWidth='115' width='150' maxWidth='200' textAlign='Right' validationRules={orderidRules} isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' minWidth='115' width='150' validationRules={customeridRule}></ColumnDirective>
                            <ColumnDirective field='Freight' headerText='Freight' minWidth='115' width='120' format='C2' textAlign='Right' validationRules={freightRules} editType='numericedit'/>
                            <ColumnDirective field='ShippedDate' headerText='Shipped Date' allowResizing={false} width='150' format='yMd' textAlign='Right' editType='datepickeredit'/>
                            <ColumnDirective field='ShipCountry' headerText='Ship Country' minWidth='115' width='150' editType='dropdownedit'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Resize, Sort, Toolbar, Filter, Edit]} />
                    </GridComponent>
                </div>
            </div>
        </div>
    )
}
export default ColumnResizing;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ColumnResizing />);