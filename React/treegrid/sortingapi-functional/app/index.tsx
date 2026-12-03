import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Sort } from '@syncfusion/ej2-react-treegrid';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import { SortDirection } from '@syncfusion/ej2-grids';

const SAMPLE_CSS = `
@media (min-width: 990px) and (max-width: 1300px) {
  .property-panel-section{
    padding-left:0px;
  }
}`;

const SortingAPI = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  let columnName = useRef<DropDownListComponent>(null);
  let sortDirection = useRef<DropDownListComponent>(null);

  const columnsName: { [key: string]: Object }[] = [
    { id: "taskID", name: "Task ID" },
    { id: "taskName", name: "Task Name" },
    { id: "duration", name: "Duration" },
    { id: "progress", name: "Progress" },
  ];

  const direction: { [key: string]: Object }[] = [
    { id: "Ascending", name: "Ascending" },
    { id: "Descending", name: "Descending" },
  ];

  const btnClick = (): void => {
    let columnNam: string = columnName.current.value as string;
    let sortType: string = sortDirection.current.value as string;
    treegridObj.current.sortByColumn(
      columnNam,
      sortType as SortDirection,
      false
    );
  };

  const btnClick2 = (): void => {
    treegridObj.current.clearSorting();
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <div className="col-md-9">
          <TreeGridComponent
            dataSource={sampleData}
            treeColumnIndex={1}
            childMapping="subtasks"
            height="410"
            ref={treegridObj}
            allowSorting={true}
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
                width="160"
              ></ColumnDirective>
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
            <Inject services={[Sort]} />
          </TreeGridComponent>
        </div>
        <style>
          {SAMPLE_CSS}
        </style>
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
                    <div> Column </div>
                  </td>
                  <td style={{ width: "80%", paddingRight: "10px" }}>
                    <div style={{ paddingLeft: '8px' }}>
                      <DropDownListComponent
                        width="146px"
                        id="columns"
                        ref={columnName}
                        dataSource={columnsName}
                        fields={{ text: "name", value: "id" }}
                        value="taskID"
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div> Direction </div>
                  </td>
                  <td style={{ width: "80%", paddingRight: "10px" }}>
                    <div style={{ paddingLeft: '8px' }}>
                      <DropDownListComponent
                        width="146px"
                        id="direction"
                        ref={sortDirection}
                        dataSource={direction}
                        fields={{ text: "name", value: "id" }}
                        value="Ascending"
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2} style={{  paddingTop: '10%', paddingLeft:'10px' }}>
                    <ButtonComponent
                      style={{ marginRight: '10px' }}
                      onClick={btnClick.bind(this)}
                    >
                      Sort
                    </ButtonComponent>
                    <ButtonComponent onClick={btnClick2.bind(this)}>Clear</ButtonComponent>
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
export default SortingAPI;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SortingAPI />);