import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, Selection, Inject } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { AnimationSettingsModel, DialogComponent } from '@syncfusion/ej2-react-popups';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
const Clipboard = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const toolbarOptions: any = [
        { text: "Copy", tooltipText: "Copy", prefixIcon: "e-copy", id: "copy" },
        {
            text: "Copy With Header",
            tooltipText: "Copy With Header",
            prefixIcon: "e-copy",
            id: "copyHeader",
        },
    ];
    let treegridInstance = useRef<TreeGridComponent>(null);
    let visible = false;
    const modes: { [key: string]: Object }[] = [
        { text: "Parent", value: "Parent" },
        { text: "Child", value: "Child" },
        { text: "Both", value: "Both" },
        { text: "None", value: "None" },
    ];

    const onChange = (sel: ChangeEventArgs): void => {
        let mode: any = sel.value.toString();
        treegridInstance.current.copyHierarchyMode = mode;
    };
    const animationSettings: AnimationSettingsModel = { effect: "None" };
    let alertDialogInstance = useRef<DialogComponent>(null);
    let alertButtons = [
        {
            // Click the footer buttons to hide the Dialog
            click: () => {
                alertDialogInstance.current.hide();
            },
            buttonModel: { content: "OK", isPrimary: true },
        },
    ];

    const toolbarClick = (args: any) => {
        if (treegridInstance.current.getSelectedRecords().length > 0) {
            let withHeader: boolean = false;
            if (args.item.id === "copyHeader") {
                withHeader = true;
            }
            treegridInstance.current.copy(withHeader);
        } else {
            alertDialogInstance.current.show();
        }
    };
    return (
        <div className="control-pane">
            <div className="control-section">
                <div className="col-lg-9">
                    <TreeGridComponent
                        dataSource={sampleData}
                        ref={treegridInstance}
                        height="350"
                        treeColumnIndex={1}
                        childMapping="subtasks"
                        allowPaging={true}
                        allowSelection={true}
                        selectionSettings={{ type: "Multiple" }}
                        pageSettings={{ pageSize: 10 }}
                        toolbar={toolbarOptions}
                        toolbarClick={toolbarClick.bind(this)}
                    >
                        <ColumnsDirective>
                            <ColumnDirective
                                field="taskID"
                                headerText="Task ID"
                                width="70"
                                textAlign="Right"
                            ></ColumnDirective>
                            <ColumnDirective
                                field="taskName"
                                headerText="Task Name"
                                width="200"
                            ></ColumnDirective>
                            <ColumnDirective
                                field="startDate"
                                headerText="Start Date"
                                width="90"
                                format="yMd"
                                textAlign="Right"
                            />
                            <ColumnDirective
                                field="duration"
                                headerText="Duration"
                                width="80"
                                textAlign="Right"
                            />
                            <ColumnDirective
                                field="progress"
                                headerText="Progress"
                                width="80"
                                textAlign="Right"
                            />
                        </ColumnsDirective>
                        <Inject services={[Toolbar, Selection, Page]} />
                    </TreeGridComponent>
                </div>
                <div>
                    <DialogComponent
                        id="alertDialog"
                        header="Copy with Header"
                        visible={visible}
                        animationSettings={animationSettings}
                        width="300px"
                        content="Atleast one row should be selected to copy with header"
                        ref={alertDialogInstance}
                        target=".control-section"
                        buttons={alertButtons}
                    ></DialogComponent>

                    {/* Render confirmation Dialog */}
                </div>
                <div className="col-lg-3 property-section">
                    <PropertyPane title="Properties">
                        <table
                            id="property"
                            title="Properties"
                            className="property-panel-table"
                            style={{ width: "100%" }}
                        >
                            <tbody>
                                <tr>
                                    <td style={{ width: "30%" }}>
                                        <div style={{ paddingTop: "7px" }}> Hierarchy Mode </div>
                                    </td>
                                    <td style={{ width: "70%", paddingTop: "10px" }}>
                                        <div>
                                            <DropDownListComponent
                                                width="99px"
                                                id="selmode"
                                                change={onChange.bind(this)}
                                                dataSource={modes}
                                                value="Parent"
                                            />
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
            </div>
        </div>
    );
}
export default Clipboard;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Clipboard />);