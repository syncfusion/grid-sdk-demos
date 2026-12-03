import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Freeze, Inject, Resize, Sort } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

{/* custom code start */ }
const SAMPLE_CSS = `
    .bootstrap5 tr.e-row, .bootstrap5-dark tr.e-row, .tailwind tr.e-row, .tailwind-dark tr.e-row{
        height:39px;
    }
    `;
{/* custom code end */ }
const FrozenColumn = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    return (
        <div className="control-pane">
            {/* custom code start */}
            <style>{SAMPLE_CSS}</style>
            {/* custom code end */}
            <div className="control-section">
                <TreeGridComponent
                    dataSource={sampleData}
                    frozenColumns={2}
                    allowSelection={false}
                    allowResizing={true}
                    allowSorting={true}
                    childMapping="subtasks"
                    treeColumnIndex={1}
                    height="410"
                >
                    <ColumnsDirective>
                        <ColumnDirective
                            field="taskID"
                            headerText="Task ID"
                            width="100"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="taskName"
                            headerText="Task Name"
                            width="260"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="startDate"
                            headerText="Start Date"
                            width="230"
                            format="yMd"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="endDate"
                            headerText="End Date"
                            width="230"
                            format="yMd"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="duration"
                            headerText="Duration"
                            width="210"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="progress"
                            headerText="Progress"
                            width="210"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="priority"
                            headerText="Priority"
                            width="230"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="approved"
                            headerText="Approved"
                            textAlign="Center"
                            width="230"
                        ></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Freeze, Resize, Sort]} />
                </TreeGridComponent>
            </div>
        </div>
    );
}
export default FrozenColumn;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<FrozenColumn />);