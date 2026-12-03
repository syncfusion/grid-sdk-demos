import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, ColumnChooser, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const TreeGridColumnChooser = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const toolbarOptions: any = ["ColumnChooser"];
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="350"
          allowPaging={true}
          pageSettings={{ pageSize: 10 }}
          showColumnChooser={true}
          toolbar={toolbarOptions}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="taskID"
              headerText="Task ID"
              width="100"
              textAlign="Right"
            ></ColumnDirective>
            <ColumnDirective
              field="taskName"
              headerText="Task Name"
              width="150"
              showInColumnChooser={false}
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
              width="80"
              textAlign="Right"
            />
            <ColumnDirective
              field="progress"
              headerText="Progress"
              width="80"
              textAlign="Right"
            />
            <ColumnDirective
              field="priority"
              headerText="Priority"
              width="80"
            />
          </ColumnsDirective>
          <Inject services={[Page, Toolbar, ColumnChooser]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default TreeGridColumnChooser;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TreeGridColumnChooser />);