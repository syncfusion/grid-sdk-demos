import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Reorder, Page, Inject, Column } from '@syncfusion/ej2-react-treegrid';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { ActionEventArgs } from '@syncfusion/ej2-react-grids';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const Reorders = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  let dropdownObj = useRef<DropDownListComponent>(null);
  let dropdownObj2 = useRef<DropDownListComponent>(null);

  const columnNames: { [key: string]: Object }[] = [
    { id: "taskID", name: "Task ID" },
    { id: "taskName", name: "Task Name" },
    { id: "startDate", name: "Start Date" },
    { id: "duration", name: "Duration" },
    { id: "progress", name: "Progress" },
  ];

  const columnsIndex: { [key: string]: Object }[] = [
    { id: "0", name: "1" },
    { id: "1", name: "2" },
    { id: "2", name: "3" },
    { id: "3", name: "4" },
    { id: "4", name: "5" },
  ];

  const change = (args: ChangeEventArgs): void => {
    let columnName: string = args.value.toString();
    let index: number = treegridObj.current.getColumnIndexByField(columnName);
    dropdownObj2.current.value = index.toString();
  };

  const change2 = (args: ChangeEventArgs): void => {
    let columnName: string = dropdownObj.current.value.toString();
    let toColumnIndex: number = args.value as number;
    let column: Column = treegridObj.current.columns[toColumnIndex] as Column;
    treegridObj.current.reorderColumns(columnName, column.field);
  };

  const actionComplete = (args: ActionEventArgs): void => {
    if (args.requestType === "reorder") {
      let columnName: string = dropdownObj.current.value as string;
      let index: number = treegridObj.current.getColumnIndexByField(columnName);
      dropdownObj2.current.value = index.toString();
    }
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <div className="col-md-9">
          <TreeGridComponent
            dataSource={sampleData}
            treeColumnIndex={1}
            allowPaging={true}
            childMapping="subtasks"
            height="350"
            allowReordering={true}
            pageSettings={{ pageCount: 4, pageSize: 11 }}
            ref={treegridObj}
            actionComplete={actionComplete.bind(this)}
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
                width="105"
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
            <Inject services={[Page, Reorder]} />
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
                  <td>
                    <div style={{ paddingTop: "10px" }}> Column </div>
                  </td>
                  <td style={{ width: "70%", paddingRight: "10px" }}>
                    <div>
                      <DropDownListComponent
                        width="140px"
                        id="columns"
                        change={change.bind(this)}
                        dataSource={columnNames}
                        fields={{ text: "name", value: "id" }}
                        value="taskID"
                        ref={dropdownObj}
                      />
                    </div>
                  </td>
                </tr>
                <tr style={{ height: "50px" }}>
                  <td>
                    <div> Column Index </div>
                  </td>
                  <td style={{ width: "70%", paddingRight: "10px" }}>
                    <div>
                      <DropDownListComponent
                        width="140px"
                        id="columnindex"
                        change={change2.bind(this)}
                        dataSource={columnsIndex}
                        fields={{ text: "name", value: "id" }}
                        value="0"
                        ref={dropdownObj2}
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
export default Reorders;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Reorders />);