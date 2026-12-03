import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Filter, Inject } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const FilterMenu = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridInstance = useRef<TreeGridComponent>(null);
  let filterType: { [key: string]: Object }[] = [
    { text: "Menu", value: "Menu" },
    { text: "Excel", value: "Excel" },
  ];
  const modes: { [key: string]: Object }[] = [
    { text: "Parent", value: "Parent" },
    { text: "Child", value: "Child" },
    { text: "Both", value: "Both" },
    { text: "None", value: "None" },
  ];
  const onChange = (sel: ChangeEventArgs): void => {
    let type: any = sel.value.toString();
    treegridInstance.current.filterSettings.type = type;
    treegridInstance.current.clearFiltering();
  };
  const onChange2 = (sel: ChangeEventArgs): void => {
    let mode: any = sel.value.toString();
    treegridInstance.current.filterSettings.hierarchyMode = mode;
    treegridInstance.current.clearFiltering();
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <div className="col-md-9">
          <TreeGridComponent
            dataSource={sampleData}
            ref={treegridInstance}
            treeColumnIndex={1}
            childMapping="subtasks"
            height="350"
            allowPaging={true}
            allowFiltering={true}
            filterSettings={{ type: "Menu", hierarchyMode: "Parent" }}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="taskID"
                headerText="Task ID"
                width="90"
                textAlign="Right"
              ></ColumnDirective>
              <ColumnDirective
                field="taskName"
                headerText="Task Name"
                width="180"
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
                width="90"
                textAlign="Right"
              />
            </ColumnsDirective>
            <Inject services={[Filter, Page]} />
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
                    <div style={{ paddingTop: "10px" }}> Filter Type </div>
                  </td>
                  <td style={{ width: "70%" }}>
                    <div>
                      <DropDownListComponent
                        width="110px"
                        id="seltype"
                        change={onChange.bind(this)}
                        dataSource={filterType}
                        value="Menu"
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div style={{ paddingTop: "10px" }}> Hierarchy Mode </div>
                  </td>
                  <td style={{ width: "70%" }}>
                    <div>
                      <DropDownListComponent
                        width="110px"
                        id="selmode"
                        change={onChange2.bind(this)}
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
export default FilterMenu;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<FilterMenu />);