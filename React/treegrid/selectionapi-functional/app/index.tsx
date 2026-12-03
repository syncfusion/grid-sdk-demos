import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Page } from '@syncfusion/ej2-react-treegrid';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
{/* custom code start */ }
const SAMPLE_CSS = `
    .datalink {
      text-align: right;
      padding: 10px 0;
    }
    @media screen and (max-width: 480px) {
      .datalink {
        padding-bottom: 0;
        padding-top: 15px;
    }`;
{/* custom code end */ }
const SelectionAPI = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  let numericObj = useRef<NumericTextBoxComponent>(null);
  let numericObj2 = useRef<NumericTextBoxComponent>(null);

  const btnClick = (): void => {
    let startRow: number = numericObj.current.value;
    let toRow: number = numericObj2.current.value;
    let rows: number[] = [];
    for (
      let i: number = startRow > toRow ? toRow : startRow;
      i <= (startRow > toRow ? startRow : toRow);
      i++
    ) {
      rows.push(i);
    }
    treegridObj.current.selectRows(rows);
  };

  const btnClick2 = (): void => {
    treegridObj.current.clearSelection();
  };
  return (
    <div className="control-pane">
      {/* custom code start */}
      <style>{SAMPLE_CSS}</style>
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
            ref={treegridObj}
            pageSettings={{ pageSize: 10 }}
            selectionSettings={{ type: "Multiple" }}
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
                type="date"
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
                    <div>
                      <b>Select Rows</b>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div style={{ paddingTop: "8px" }}>Start</div>
                  </td>
                  <td style={{ width: "80%", paddingRight: "10px" }}>
                    <div id="numericbox" style={{ minWidth: "110%", paddingLeft:'5px' }}>
                      <NumericTextBoxComponent
                        id="start"
                        format="##"
                        min={0}
                        max={11}
                        ref={numericObj}
                        width="109%"
                      ></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div style={{ paddingTop: "8px" }}> To </div>
                  </td>
                  <td style={{ width: "80%", paddingRight: "10px" }}>
                    <div id="numericbox" style={{ minWidth: "110%", paddingLeft:'5px' }}>
                      <NumericTextBoxComponent
                        id="to"
                        format="##"
                        min={0}
                        max={11}
                        ref={numericObj2}
                        width="109%"
                      ></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2}>
                    <div className="col-md-6">
                      <ButtonComponent onClick={btnClick.bind(this)}>
                        Select Row
                      </ButtonComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="col-md-12">
                      <b>Clear Selection</b>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2}>
                    <div className="col-md-6" style={{ paddingBottom: "10px" }}>
                      <ButtonComponent onClick={btnClick2.bind(this)}>
                        Clear Selection
                      </ButtonComponent>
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
export default SelectionAPI;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SelectionAPI />);