import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Edit, CommandColumn } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const Command = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const editSettings: any = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    mode: "Row",
    allowEditOnDblClick: false
  };
  const taskIDRule: Object = { required: true, number: true };
  const taskNameRule: Object = { required: true };
  const dateRule: Object = { date: ['M/d/yyyy', 'Please enter a valid date']};
  const durationRule: Object = { number: true, min: 0 };
  const editparams2: any = { params: { format: "n" } };
  const editparams3: any = { params: { format: 'M/d/yyyy' } };
  const commands: any = [
    {
      type: "Edit",
      buttonOption: { iconCss: " e-icons e-edit", cssClass: "e-flat" },
    },
    {
      type: "Delete",
      buttonOption: { iconCss: "e-icons e-delete", cssClass: "e-flat" },
    },
    {
      type: "Save",
      buttonOption: { iconCss: "e-icons e-update", cssClass: "e-flat" },
    },
    {
      type: "Cancel",
      buttonOption: { iconCss: "e-icons e-cancel-icon", cssClass: "e-flat" },
    },
  ];
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="400"
          editSettings={editSettings}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="taskID"
              headerText="Task ID"
              width="80"
              textAlign="Right"
              validationRules={taskIDRule}
              isPrimaryKey={true}
            ></ColumnDirective>
            <ColumnDirective
              field="taskName"
              headerText="Task Name"
              width="200"
              validationRules={taskNameRule}
            ></ColumnDirective>
            <ColumnDirective
              field="startDate"
              headerText="Start Date"
              width="140"
              textAlign="Right"
              editType="datepickeredit"
              format="yMd"
              edit={editparams3}
              validationRules={dateRule}
              type="date"
            />
            <ColumnDirective
              field="duration"
              headerText="Duration"
              width="130"
              editType="numericedit"
              textAlign="Right"
              validationRules={durationRule}
              edit={editparams2}
            />
            <ColumnDirective
              field="progress"
              headerText="Progress"
              width="150"
              textAlign="Right"
              editType="numericedit"
              validationRules={durationRule}
              edit={editparams2}
            />
            <ColumnDirective
              headerText="Manage Records"
              width="160"
              commands={commands}
            ></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Edit, CommandColumn]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default Command;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Command />);