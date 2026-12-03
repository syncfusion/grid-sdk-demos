import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject } from '@syncfusion/ej2-react-treegrid';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const SAMPLE_CSS = `
  .fluent2,
  .fluent2-dark,
  .fluent2-highcontrast {
    #selectiondd1 .e-input-group {
      width: 120px !important;
    }
}`;

const Selection = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const [display, setDisplay] = useState<string>("none");
  let typeDropdownObj = useRef<DropDownListComponent>(null);
  let modeDropdownObj = useRef<DropDownListComponent>(null);
  let treegridObj = useRef<TreeGridComponent>(null);

  const types: { [key: string]: Object }[] = [
    { id: "Single", type: "Single" },
    { id: "Multiple", type: "Multiple" },
  ];

  const modes: { [key: string]: Object }[] = [
    { id: "Row", mode: "Row" },
    { id: "Cell", mode: "Cell" },
  ];

  const cellmodes: { [key: string]: Object }[] = [
    { id: "Flow", mode: "Flow" },
    { id: "Box", mode: "Box" },
  ];

  const typeChange = (args: ChangeEventArgs): void => {
    let type: any = args.value as string;
    let mode: any = modeDropdownObj.current.value as string;
    treegridObj.current.selectionSettings.type = type;
    if (type === "Multiple" && mode === "Cell") {
      setDisplay("table-row");
    } else {
      setDisplay("none");
    }
  };

  const modeChange = (args: ChangeEventArgs): void => {
    let mode: any = args.value;
    let type: any = typeDropdownObj.current.value as string;
    treegridObj.current.selectionSettings.mode = mode;
    if (type === "Multiple" && mode === "Cell") {
      setDisplay("table-row");
    } else {
      setDisplay("none");
    }
  };

  const cellmodeChange = (args: ChangeEventArgs): void => {
    let cellmode: any = args.value as string;
    treegridObj.current.selectionSettings.cellSelectionMode = cellmode;
  };
  return (
    <div className="control-pane">
      {/* custom code start */}
      <style>
          {SAMPLE_CSS}
        </style>
        {/* custom code end */}
      <div className="control-section">
        <div className="col-md-9">
          <TreeGridComponent
            dataSource={sampleData}
            treeColumnIndex={1}
            childMapping="subtasks"
            height="350"
            allowPaging={true}
            allowSelection={true}
            selectionSettings={{ type: "Multiple" }}
            pageSettings={{ pageSize: 10 }}
            ref={treegridObj}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="taskID"
                headerText="Task ID"
                width="80"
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
                width="100"
                format="yMd"
                textAlign="Right"
              />
              <ColumnDirective
                field="duration"
                headerText="Duration"
                width="90"
                textAlign="Right"
              />
              <ColumnDirective
                field="progress"
                headerText="Progress"
                width="90"
                textAlign="Right"
              />
            </ColumnsDirective>
            <Inject services={[Page]} />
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
                <tr>
                  <td>
                    <div style={{ paddingTop: "7px", paddingLeft: "10px" }}>
                      {" "}
                      Selection Type{" "}
                    </div>
                  </td>
                  <td style={{ width: "70%", paddingRight: "10px" }}>
                    <div id='selectiondd1'>
                      <DropDownListComponent
                        width="120px"
                        id="type"
                        change={typeChange.bind(this)}
                        dataSource={types}
                        fields={{ text: "type", value: "id" }}
                        value="Multiple"
                        ref={typeDropdownObj}
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div style={{ paddingLeft: "10px" }}> Selection Mode </div>
                  </td>
                  <td style={{ width: "70%" }}>
                    <div style={{ paddingRight: "10px" }}>
                      <DropDownListComponent
                        width="120px"
                        id="mode"
                        change={modeChange.bind(this)}
                        dataSource={modes}
                        fields={{ text: "mode", value: "id" }}
                        value="Row"
                        ref={modeDropdownObj}
                      />
                    </div>
                  </td>
                </tr>
                <tr id="cellselection" style={{ display: display }}>
                  <td>
                    <div style={{ paddingLeft: "10px" }}> Cell Selection Mode </div>
                  </td>
                  <td style={{ width: "70%" }}>
                    <div style={{ paddingRight: "10px", paddingBottom: "10px" }}>
                      <DropDownListComponent
                        width="120px"
                        id="cellmode"
                        change={cellmodeChange.bind(this)}
                        dataSource={cellmodes}
                        fields={{ text: "mode", value: "id" }}
                        value="Flow"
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
export default Selection;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Selection />);