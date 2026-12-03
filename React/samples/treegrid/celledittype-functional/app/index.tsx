import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Edit, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const EditType = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const toolbarOptions: any = ["Add", "Edit", "Delete", "Update", "Cancel"];
  const editSettings: any = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    showDeleteConfirmDialog: true,
    mode: "Row",
    newRowPosition: "Above",
  };
  const editparams: any = { params: { popupHeight: "300px" } };
  const validationRule: Object = { required: true };
  const validationRule1: Object = { date: ['M/d/y hh:mm a', 'Please enter a valid date']};
  const validationRule2: Object = { required: true, number: true };
  const editparams2: any = { params: { format: "n" } };
  const editparams3: any = { params: { format: 'M/d/y hh:mm a' } };
  const pageSettings: Object = { pageCount: 5 };
  const format: any = { type: "dateTime", format: "M/d/y hh:mm a" };
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="400"
          editSettings={editSettings}
          clipMode='EllipsisWithTooltip'
          pageSettings={pageSettings}
          toolbar={toolbarOptions}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="taskID"
              headerText="Task ID"
              width="80"
              textAlign="Right"
              validationRules={validationRule}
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
              width="170"
              textAlign="Right"
              editType="datetimepickeredit"
              edit={editparams3}
              format={format}
              validationRules={validationRule1}
            />
            <ColumnDirective
              field="duration"
              headerText="Duration"
              width="150"
              editType="numericedit"
              textAlign="Right"
              validationRules={validationRule2}
              edit={editparams2}
            />
            <ColumnDirective
              field="progress"
              headerText="Progress"
              width="150"
              textAlign="Right"
              editType="dropdownedit"
              edit={editparams}
            />
            <ColumnDirective
              field="priority"
              headerText="Priority"
              width="150"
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
export default EditType;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<EditType />);