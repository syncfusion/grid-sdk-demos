import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Edit, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { sampleData, lockRowDropDownData } from '../data';
import { RowDataBoundEventArgs, BeginEditArgs } from '@syncfusion/ej2-react-grids';
import { MultiSelectComponent, CheckBoxSelection } from '@syncfusion/ej2-react-dropdowns';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import { addClass, removeClass } from '@syncfusion/ej2-base';

const SAMPLE_CSS = `
.disableRow .e-rowcell,
.material .disableRow .e-rowcell{
    color: rgba(0, 0, 0, .38) !important;
  }
.disableRow .e-rowcell,
  body:not([class]) #_gridcontrol .disableRow .e-rowcell,
  .ej2-new #_gridcontrol .disableRow .e-rowcell {
   color: rgba(0, 0, 0, .38) !important;
  }`;
{/* custom code start */ }
const SAMPLE1_CSS = `
.disableRow .e-rowcell,
.material-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.material3 .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .38) !important;
}
.disableRow .e-rowcell,
.material3-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.fabric .disableRow .e-rowcell{
  color: #c8c8c8 !important;
}
.disableRow .e-rowcell,
.fabric-dark .disableRow .e-rowcell{
  color: #757575 !important;
}    
.disableRow .e-rowcell,
.bootstrap .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .35) !important;
}
.disableRow .e-rowcell,
.bootstrap-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.bootstrap4 .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .35) !important;
}
.disableRow .e-rowcell,
.bootstrap5 .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .35) !important;
}
.disableRow .e-rowcell,
.bootstrap5\.3 .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .35) !important;
}
.disableRow .e-rowcell,
.bootstrap5_3 .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .35) !important;
}
.disableRow .e-rowcell,
.fluent .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .35) !important;
}
.disableRow .e-rowcell,
.fluent2 .disableRow .e-rowcell{
  color: rgba(0, 0, 0, .35) !important;
}
.disableRow .e-rowcell,
.bootstrap5-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.bootstrap5\.3-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.bootstrap5_3-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.fluent-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
 .fluent2-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.fluent2-highcontrast .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.highcontrast .disableRow .e-rowcell{
  color: #757575 !important;
}
.disableRow .e-rowcell,
.tailwind .disableRow .e-rowcell,
.tailwind3 .disableRow .e-rowcell {
  color: #757575 !important;
}
.disableRow .e-rowcell,
.tailwind-dark .disableRow .e-rowcell,
.tailwind3-dark .disableRow .e-rowcell{
  color: #757575 !important;
}
.e-multiselect {
  padding-left : 0px !important;
  padding-top: 0px !important;
}
   @media (min-width: 990px) and (max-width: 1300px){
  .lockrow-propertypanel {
  padding-left:5px;
  }
  }
  .Multiselectlockrow .e-delim-view.e-delim-values.e-delim-total {
       width: 100px !important;
}
`;
{/* custom code end */ }
const LockRow = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  let multiselectObj = useRef<MultiSelectComponent>(null);
  const toolbarOptions: any = ["Edit", "Update", "Cancel"];
  const editSettings: any = {
    allowEditing: true,
    mode: "Row",
    newRowPosition: "Child",
  };
  const editparams: any = { params: { popupHeight: "300px" } };
  const validationRule: Object = { required: true, number: true };
  const validationRule1: Object = { required: true };
  const validationRule2: Object = { date: ['M/d/yyyy', 'Please enter a valid date']};
  const validationRule3: Object = { number: true, min: 0 };
  const editparams2: any = { params: { format: "n" } };
  const editparams3: any = { params: { format: 'M/d/yyyy' } };
  const pageSettings: Object = { pageSize: 2, pageSizeMode: "Root" };
  const rowValues: number[] = [2, 6];

  const rowDataBound = (args: RowDataBoundEventArgs): void => {
    let key: string = "taskID";
    if (
      (multiselectObj.current.value as Object[]).indexOf(args.data[key]) !== -1
    ) {
      addClass([args.row], "disableRow");
    } else {
      removeClass([args.row], "disableRow");
    }
  };

  const beginEdit = (args: BeginEditArgs): void => {
    let key: string = "taskID";
    if (
      (multiselectObj.current.value as Object[]).indexOf(args.rowData[key]) !==
      -1
    ) {
      args.cancel = true;
    }
  };

  const select = (): void => {
    treegridObj.current.refresh();
  };

  const removed = (): void => {
    treegridObj.current.refresh();
  };
  return (
    <div className="control-pane" role="control" aria-label="Tree Grid Control">
      <style>{SAMPLE_CSS}</style>
      {/* custom code start */}
      <style>{SAMPLE1_CSS}</style>
      {/* custom code end */}
      <div className="control-section">
        <div className="col-md-9">
          <TreeGridComponent
            dataSource={sampleData}
            treeColumnIndex={1}
            childMapping="subtasks"
            height="350"
            allowPaging={true}
            editSettings={editSettings}
            pageSettings={pageSettings}
            toolbar={toolbarOptions}
            enableHover={false}
            rowDataBound={rowDataBound.bind(this)}
            ref={treegridObj}
            beginEdit={beginEdit.bind(this)}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="taskID"
                headerText="Task ID"
                width="100"
                textAlign="Right"
                validationRules={validationRule}
                isPrimaryKey={true}
              ></ColumnDirective>
              <ColumnDirective
                field="taskName"
                headerText="Task Name"
                width="220"
                validationRules={validationRule1}
              ></ColumnDirective>
              <ColumnDirective
                field="startDate"
                headerText="Start Date"
                width="130"
                textAlign="Right"
                editType="datepickeredit"
                format="yMd"
                edit={editparams3}
                validationRules={validationRule2}
              />
              <ColumnDirective
                field="duration"
                headerText="Duration"
                width="140"
                editType="numericedit"
                textAlign="Right"
                validationRules={validationRule3}
                edit={editparams2}
              />
            </ColumnsDirective>
            <Inject services={[Page, Edit, Toolbar]} />
          </TreeGridComponent>
        </div>
        <div className="col-md-3 property-section lockrow-propertypanel">
          <PropertyPane title="Properties" aria-label="Property Pane">
            <table
              id="property"
              title="Properties"
              className="property-panel-table"
              style={{ width: "100%" }}
            >
              <tbody>
                <tr style={{ height: "50px" }}>
                  <td>
                    <div style={{ paddingLeft: "10px" }}> Disable Rows </div>
                  </td>
                  <td style={{ width: "100%" }}>
                    <div className="Multiselectlockrow" style={{ paddingLeft: "10px" }}>
                      <MultiSelectComponent
                        width="150px"
                        id="lockrows"
                        mode="CheckBox"
                        value={rowValues}
                        dataSource={lockRowDropDownData}
                        showDropDownIcon={true}
                        popupHeight="350px"
                        select={select.bind(this)}
                        removed={removed.bind(this)}
                        ref={multiselectObj}
                        aria-label="Select Rows to Disable"
                      >
                        <Inject services={[CheckBoxSelection]}></Inject>
                      </MultiSelectComponent>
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
export default LockRow;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<LockRow />);