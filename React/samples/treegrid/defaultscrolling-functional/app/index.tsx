import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const DefaultScrolling = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    return (
        <div className="control-pane">
            <div className="control-section">
                <TreeGridComponent
                    dataSource={sampleData}
                    childMapping="subtasks"
                    treeColumnIndex={1}
                    height="400"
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
                            width="230"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="startDate"
                            headerText="Start Date"
                            width="200"
                            format="yMd"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="endDate"
                            headerText="End Date"
                            width="200"
                            format="yMd"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="duration"
                            headerText="Duration"
                            width="110"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="progress"
                            headerText="Progress"
                            width="110"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="priority"
                            headerText="Priority"
                            width="110"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="approved"
                            headerText="Approved"
                            textAlign="Center"
                            width="110"
                        ></ColumnDirective>
                    </ColumnsDirective>
                </TreeGridComponent>
            </div>
        </div>
    );
}
export default DefaultScrolling;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DefaultScrolling />);