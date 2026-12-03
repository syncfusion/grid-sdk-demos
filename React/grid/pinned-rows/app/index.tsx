import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Freeze, ContextMenuItem, ContextMenu, VirtualScroll, Sort, Selection, Inject, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { supportData } from '../data';
import { SampleBase } from './sample-base';


function ratingDetail(props): any {
    if (props.Rating === "Satisfied") {
        return (
            <div className="statusvalue e-satisfiedcolor">
                <span className="statustxt e-satisfiedcolor">Satisfied</span>
            </div>
        );
    }
    if (props.Rating === "Very Satisfied") {
        return (
            <div className="statusvalue e-verysatisfiedcolor">
                <span className="statustxt e-verysatisfiedcolor">Very Satisfied</span>
            </div>
        );
    }
    if (props.Rating === "Dissatisfied") {
        return (
            <div className="statusvalue e-dissatisfiedcolor">
                <span className="statustxt e-dissatisfiedcolor">Dissatisfied</span>
            </div>
        );
    }
    if (props.Rating === "Very Dissatisfied") {
        return (
            <div className="statusvalue e-verydissatisfiedcolor">
                <span className="statustxt e-verydissatisfiedcolor">Very Dissatisfied</span>
            </div>
        );
    }
    if (props.Rating === "Neutral") {
        return (
            <div className="statusvalue e-neutralcolor">
                <span className="statustxt e-neutralcolor">Neutral</span>
            </div>
        );
    }
};
function priorityDetail(props): any {
    if (props.Priority === "High") {
        return (
            <div className="statusvalue e-highcolor">
                <span className="statustxt e-highcolor">High</span>
            </div>
        );
    }
    if (props.Priority === "Low") {
        return (
            <div className="statusvalue e-lowcolor">
                <span className="statustxt e-lowcolor">Low</span>
            </div>
        );
    }
    if (props.Priority === "Medium") {
        return (
            <div className="statusvalue e-mediumcolor">
                <span className="statustxt e-mediumcolor">Medium</span>
            </div>
        );
    }
    if (props.Priority === "Urgent") {
        return (
            <div className="statusvalue e-urgentcolor">
                <span className="statustxt e-urgentcolor">Urgent</span>
            </div>
        );
    }
};
function statusDetail(props): any {
    if (props.Status === "Open") {
        return (
            <div className="statusvalue e-opencolor">
                <span className="statustxt e-opencolor">Open</span>
            </div>
        );
    }
    if (props.Status === "In Progress") {
        return (
            <div className="statusvalue e-inprogresscolor">
                <span className="statustxt e-inprogresscolor">In Progress</span>
            </div>
        );
    }
    if (props.Status === "Closed") {
        return (
            <div className="statusvalue e-closedcolor">
                <span className="statustxt e-closedcolor">Closed</span>
            </div>
        );
    }
    if (props.Status === "Resolved") {
        return (
            <div className="statusvalue e-resolvedcolor">
                <span className="statustxt e-resolvedcolor">Resolved</span>
            </div>
        );
    }
};
export class PinnedRows extends SampleBase<{}, {}> {
    public filterSettings: FilterSettingsModel = {type: 'Excel'};
    private gridInstance: GridComponent;
    public contextMenuItems: ContextMenuItem[] = ['PinRow', 'UnpinRow'];
    public isRowPinned(data): boolean {
        if (data && (data.Rating === "Very Dissatisfied" || data.Rating === 'Dissatisfied')) {
            return true;
        }
        return false;
    };
    public requestTemplate = (props: any): any => {
        return (
            <div className="e-request-info">
                <img
                    src={`https://ej2.syncfusion.com/react/demos/src/grid/images/supportType/${props.TypeofRequest}.svg`}
                    alt={props.TypeofRequest}
                />
                <span>{props.TypeofRequest}</span>
            </div>
        );
    };
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent id="PinnedRows" dataSource={supportData} ref={grid => this.gridInstance = grid} height={300} enableVirtualization={true} contextMenuItems={this.contextMenuItems} isRowPinned={this.isRowPinned.bind(this)} allowSorting={true} allowKeyboard={false} allowFiltering={true} filterSettings={this.filterSettings} pageSettings={{ pageSize:20 }}>
                        <ColumnsDirective>
                            <ColumnDirective field="TicketID" headerText="Ticket ID" width="140" isPrimaryKey={true}
                                freeze="Left" />
                            <ColumnDirective field="Title" headerText="Title" width="210"/>
                            <ColumnDirective field="Description" headerText="Description" width="250" clipMode="EllipsisWithTooltip" allowFiltering={false}/>
                            <ColumnDirective field="Status" headerText="Status" textAlign="Center" width="140" template={statusDetail.bind(this)} />
                            <ColumnDirective field="Priority" headerText="Priority" textAlign="Center" width="140" template={priorityDetail.bind(this)}/>
                            <ColumnDirective field="Assignee" headerText="Assignee" width="140" />
                            <ColumnDirective field="Category" headerText="Category" width="130" />
                            <ColumnDirective field="TypeofRequest" headerText="Type of Request" width="210" template={this.requestTemplate.bind(this)}/>
                            <ColumnDirective field="CreatedDate" headerText="Created Date" width="160" format="yMd"
                                textAlign="Right" />
                            <ColumnDirective field="Rating" headerText="Rating" textAlign="Center" width="140" freeze="Right" template={ratingDetail.bind(this)}/>
                        </ColumnsDirective>
                        <Inject services={[VirtualScroll, Selection, Filter, Sort, Freeze, ContextMenu]} />
                    </GridComponent>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<PinnedRows />);