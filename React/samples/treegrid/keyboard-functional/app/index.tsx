import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Edit, Inject } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const KeyBoard = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const editSettings: any = {
        allowEditing: true,
        allowAdding: true,
        allowDeleting: true,
        mode: "Row",
    };
    const editparams: any = { params: { format: "n" } };
    const validationRule: Object = { required: true };
    const validationRule1: Object = { date: true };
    const validationRule2: Object = { required: true, number: true };
    return (
        <div className="control-pane">
            <div className="control-section">
                <div className="col-md-9">
                    <TreeGridComponent
                        dataSource={sampleData}
                        treeColumnIndex={1}
                        childMapping="subtasks"
                        height="900"
                        allowSelection={true}
                        selectionSettings={{ type: "Multiple" }}
                        editSettings={editSettings}
                    >
                        <ColumnsDirective>
                            <ColumnDirective
                                field="taskID"
                                headerText="Task ID"
                                isPrimaryKey={true}
                                width="90"
                                textAlign="Right"
                            ></ColumnDirective>
                            <ColumnDirective
                                field="taskName"
                                headerText="Task Name"
                                width="240"
                                validationRules={validationRule}
                            ></ColumnDirective>
                            <ColumnDirective
                                field="startDate"
                                headerText="Start Date"
                                format="yMd"
                                textAlign="Right"
                                editType="datepickeredit"
                                validationRules={validationRule1}
                                width="105"
                            />
                            <ColumnDirective
                                field="duration"
                                headerText="Duration"
                                width="120"
                                textAlign="Right"
                                editType="numericedit"
                                edit={editparams}
                                validationRules={validationRule2}
                            />
                            <ColumnDirective
                                field="progress"
                                headerText="Progress"
                                width="130"
                                textAlign="Right"
                                editType="numericedit"
                                edit={editparams}
                            />
                        </ColumnsDirective>
                        <Inject services={[Edit]} />
                    </TreeGridComponent>
                </div>
                <div className="col-md-3 property-section">
                    <PropertyPane title="Properties">
                        <table
                            id="property"
                            title="Properties"
                            className="property-panel-table"
                            style={{ width: "100%" }}
                        >
                            <tbody>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Keys</b>
                                    </td>
                                    <td style={{ width: "70%" }}>
                                        <b>Description</b>
                                    </td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>F2</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Cell edit</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Enter</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Save request</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Delete</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Delete row</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Ctrl + Shift + UpArrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Collapse Child Grid</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Ctrl + Shift + DownArrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Expand Child Grid</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Ctrl + UpArrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Collapse All</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Ctrl + DownArrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Expand All</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Ctrl + Home</b>
                                    </td>
                                    <td style={{ width: "30%" }}>First row selection</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Ctrl + End</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Last row selection</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Home</b>
                                    </td>
                                    <td style={{ width: "30%" }}>First cell selection</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>End</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Last cell selection</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Up Arrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Move row selection up</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Down Arrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Move row selection down</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Right Arrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Move Cell selection right</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Left Arrow</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Move Cell selection left</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Shift + Down/Up</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Multiple row Selection</td>
                                </tr>
                                <tr style={{ height: "50px" }}>
                                    <td style={{ width: "30%" }}>
                                        <b>Alt + j</b>
                                    </td>
                                    <td style={{ width: "30%" }}>Focus Tree Grid element</td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
            </div>
        </div>
    );
}
export default KeyBoard;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<KeyBoard />);