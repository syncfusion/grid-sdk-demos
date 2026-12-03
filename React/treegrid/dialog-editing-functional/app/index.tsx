import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Edit, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

  {/* custom code start */}
  const editDialog_height = `
  #_gridcontrol_dialogEdit_wrapper.e-dialog.e-edit-dialog {
    max-height: 589px !important;
  } `;
  {/* custom code end */}

const Dialog = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const toolbarOptions: any = ["Add", "Edit", "Delete", "Update", "Cancel"];
  const editSettings: any = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    mode: "Dialog",
  };
  const editparams: any = { params: { popupHeight: "300px" } };
  const validationRule: Object = { required: true };
  const validationRule1: Object = { date: ['M/d/yyyy', 'Please enter a valid date'] };
  const editparams3: any = { params: { format:'M/d/yyyy',}};
  const validationRule2: Object = { required: true, number: true };
  const editparams2: any = { params: { format: "n" } };
  const pageSettings: Object = { pageCount: 8 };
  return (
    <div className="control-pane">
      <div className="control-section">
         {/* custom code start */}
         <style>
            {editDialog_height}
          </style>
         {/* custom code end */}
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="350"
          allowPaging={true}
          editSettings={editSettings}
          pageSettings={pageSettings}
          toolbar={toolbarOptions}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="taskID"
              headerText="Task ID"
              width="80"
              textAlign="Right"
              validationRules={validationRule2}
              isPrimaryKey={true}
            ></ColumnDirective>
            <ColumnDirective
              field="taskName"
              headerText="Task Name"
              width="150"
              validationRules={validationRule}
            ></ColumnDirective>
            <ColumnDirective
              field="startDate"
              headerText="Start Date"
              width="110"
              textAlign="Right"
              editType="datepickeredit"
              format="yMd"
              edit={editparams3}
              validationRules={validationRule1}
            />
            <ColumnDirective
              field="endDate"
              headerText="End Date"
              width="130"
              textAlign="Right"
              editType="datepickeredit"
              format="yMd"
            />
            <ColumnDirective
              field="duration"
              headerText="Duration"
              width="90"
              editType="numericedit"
              textAlign="Right"
              validationRules={validationRule2}
              edit={editparams2}
            />
            <ColumnDirective
              field="progress"
              headerText="Progress"
              width="90"
              textAlign="Right"
              editType="dropdownedit"
              edit={editparams}
            />
          </ColumnsDirective>
          <Inject services={[Page, Edit, Toolbar]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default Dialog;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Dialog />);