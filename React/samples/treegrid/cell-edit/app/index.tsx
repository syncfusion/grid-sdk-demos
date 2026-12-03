import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Edit, Toolbar, Page } from '@syncfusion/ej2-react-treegrid';
import { retailInventoryData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
const SAMPLE_CSS = `
  .status-badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-low-stock {
  background: #fef3c7;
  color: #92400e;
}

.status-pending {
  background: #dbeafe;
  color: #1d4ed8;
}

.status-out-stock {
  background: #fee2e2;
  color: #991b1b;
}

.status-discontinued {
  background: #e5e7eb;
  color: #374151;
}`;
export class CellEdit extends SampleBase<{}, {}> {

    public treegridObj: TreeGridComponent;

    public toolbarOptions: any = ['Add', 'Delete', 'Update', 'Cancel'];
    public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' };

    public statusTemplate = (props: any): JSX.Element => {
        const statusClass =
            props.status === 'Active'
                ? 'status-active'
                : props.status === 'Low Stock'
                    ? 'status-low-stock'
                    : props.status === 'Pending Restock'
                        ? 'status-pending'
                        : props.status === 'Out of Stock'
                            ? 'status-out-stock'
                            : 'status-discontinued';

        return (
            <span className={`status-badge ${statusClass}`}>
                {props.status}
            </span>
        );
    };

    render() {
        return (
            <div className='control-pane'>
                <style>{SAMPLE_CSS}</style>
                <div className='control-section'>
                    <TreeGridComponent
                        ref={treegrid => this.treegridObj = treegrid}
                        dataSource={retailInventoryData}
                        idMapping="productId"
                        parentIdMapping="parentId"
                        treeColumnIndex={1}
                        allowPaging={true}
                        toolbar={this.toolbarOptions}
                        editSettings={this.editSettings}
                        height="500"
                    >
                        <ColumnsDirective>

                        <ColumnDirective
                            field="productId"
                            headerText="Product ID"
                            isPrimaryKey={true}
                            textAlign="Right"
                            width="100"
                            validationRules={{ required: true }}
                        />

                        <ColumnDirective
                            field="productName"
                            headerText="Product Name"
                            width="150"
                            validationRules={{ required: true }}
                        />

                        <ColumnDirective
                            field="supplier"
                            headerText="Supplier"
                            width="180"
                            validationRules={{ required: true }}
                        />

                        <ColumnDirective
                            field="stockQty"
                            headerText="Stock Qty"
                            textAlign="Right"
                            width="90"
                            editType="numericedit"
                            validationRules={{ required: true, number: true }}
                        />

                        <ColumnDirective
                            field="unitPrice"
                            headerText="Unit Price (₹)"
                            textAlign="Right"
                            width="120"
                            editType="numericedit"
                            validationRules={{ required: true, number: true }}
                        />

                        <ColumnDirective
                            field="status"
                            headerText="Status"
                            width="150"
                            template={this.statusTemplate}
                            editType="dropdownedit"
                            validationRules={{ required: true }}
                        />

                    </ColumnsDirective>

                        <Inject services={[Edit, Toolbar, Page]} />
                    </TreeGridComponent>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CellEdit />);