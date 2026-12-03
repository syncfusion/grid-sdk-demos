import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const CheckboxSelection = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const selectionsettings: Object = { persistSelection: true };
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={2}
          childMapping="subtasks"
          height="350"
          allowPaging={true}
          selectionSettings={selectionsettings}
        >
          <ColumnsDirective>
            <ColumnDirective type="checkbox" width="50"></ColumnDirective>
            <ColumnDirective
              field="taskID"
              isPrimaryKey={true}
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
              width="90"
              textAlign="Right"
            />
            <ColumnDirective
              field="progress"
              headerText="Progress"
              width="90"
              textAlign="Right"
            />
            <ColumnDirective
              field="priority"
              headerText="Priority"
              width="90"
            />
          </ColumnsDirective>
          <Inject services={[Page]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default CheckboxSelection;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CheckboxSelection />);