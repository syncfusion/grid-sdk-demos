import { createRoot } from 'react-dom/client';
import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Inject, Sort, Edit, Toolbar, VirtualScroll,
    AdvancedFilter, EditSettingsModel, Freeze, Column, LoadEventArgs
} from '@syncfusion/ej2-react-grids';
import { ticketdata } from '../data';
import { SampleBase } from './sample-base';

export class AdvancedFiltering extends SampleBase<{}, {}> {
    private gridRef: GridComponent | null = null;
    public toolbarOptions: string[] = ['Edit', 'Delete', 'AdvancedFilter'];
    public editSettings: EditSettingsModel = { allowEditing: true, allowDeleting: true, mode: 'Dialog' };
    public initialAdvancedFilterRule = {
        condition: 'and',
        rules: [{
            field: 'Status',
            label: 'Status',
            type: 'string',
            operator: 'notequal',
            value: 'done'
        }]
    };
    public advancedFilterSettings = {
        queryBuilderSettings: {
            rule: this.initialAdvancedFilterRule
        }
    };

    public actionBegin = (args: any): void => {
        if (!this.gridRef) {
            return;
        }

        const hideColumns = (visible: boolean): void => {
            const fields = ['Title', 'TypeofRequest', 'CreatedDate'];
            fields.forEach((field) => {
                const column = this.gridRef?.getColumnByField(field) as Column | undefined;
                if (column) {
                    column.visible = visible;
                }
            });
        };

        if (args.requestType === 'beginEdit' || args.requestType === 'add') {
            hideColumns(false);
        }

        if (args.requestType === 'save' || args.requestType === 'cancel') {
            hideColumns(true);
        }
    };

    public load(args: LoadEventArgs) {
        if (args) {
            args.enableSeamlessScrolling = true;
        }
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section row'>
                    <GridComponent dataSource={ticketdata} enableVirtualization={true} allowSorting={true} allowAdvancedFiltering={true} toolbar={this.toolbarOptions}
                        editSettings={this.editSettings} rowHeight={45} pageSettings={{ pageSize: 50 }} height={400} advancedFilterSettings={this.advancedFilterSettings} ref={(grid) => this.gridRef = grid} actionBegin={this.actionBegin} load={this.load.bind(this)}>
                        <ColumnsDirective>
                            <ColumnDirective field='TicketID' headerText='Ticket ID' textAlign='Right' width='120' isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='Title' headerText='Title' width='260' allowEditing={false}></ColumnDirective>
                            <ColumnDirective field='TypeofRequest' headerText='Type' width='150' allowEditing={false}></ColumnDirective>
                            <ColumnDirective field='Assignee' headerText='Assignee' width='150' editType='dropdownedit'></ColumnDirective>
                            <ColumnDirective field='Priority' headerText='Priority' width='130' editType='dropdownedit'></ColumnDirective>
                            <ColumnDirective field='Status' headerText='Status' width='130' editType='dropdownedit'></ColumnDirective>
                            <ColumnDirective field='CreatedDate' headerText='Created Date' width='140' textAlign='Right' format='yMd' allowEditing={false}></ColumnDirective>
                            <ColumnDirective field='DueDate' headerText='Due Date' width='140' textAlign='Right' format='yMd' editType='datepickeredit'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Sort, Edit, Toolbar, VirtualScroll, AdvancedFilter, Freeze]} />
                    </GridComponent>
                </div>
            </div>
        );
    }
}

export default AdvancedFiltering;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AdvancedFiltering />);