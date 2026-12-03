import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Filter, Inject, Group, Sort, Reorder, Edit } from '@syncfusion/ej2-react-grids';
import { categoryData, data } from '../data';
import { SampleBase } from './sample-base';

export class Rtl extends SampleBase<{}, {}> {

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section row'>
                    <GridComponent dataSource={data} allowPaging={true} allowFiltering={true} height={365} allowReordering={true}
                        editSettings={{ allowEditing: true, allowAdding: false, allowDeleting: false, mode: 'Normal' }}
                        allowGrouping={true} enableRtl={true} filterSettings={{ type: 'Menu' }} allowSorting={true}
                        pageSettings={{ pageSize: 10, pageCount: 2 }}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' isPrimaryKey={true} width='120' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' textAlign='Left'></ColumnDirective>
                            <ColumnDirective field='OrderDate' editType='datepickeredit' headerText='Order Date' width='130' format='yMd'
                                textAlign='Right' allowGrouping={false} />
                            <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right' />
                            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='170' textAlign='Left'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Page, Group, Sort, Reorder, Edit, Filter]} />
                    </GridComponent>
                </div>


            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Rtl />);