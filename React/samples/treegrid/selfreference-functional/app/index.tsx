import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject } from '@syncfusion/ej2-react-treegrid';
import { projectData } from '../data';
import { updateSampleSection } from './sample-base';

const SelfReference = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={projectData}
          treeColumnIndex={1}
          allowPaging={true}
          height="350"
          idMapping="TaskID"
          parentIdMapping="parentID"
        >
          <ColumnsDirective>
            <ColumnDirective
              field="TaskID"
              headerText="Task ID"
              width="70"
              textAlign="Right"
            ></ColumnDirective>
            <ColumnDirective
              field="TaskName"
              headerText="Task Name"
              width="200"
            ></ColumnDirective>
            <ColumnDirective
              field="StartDate"
              headerText="Start Date"
              width="90"
              format="yMd"
              textAlign="Right"
            />
            <ColumnDirective
              field="EndDate"
              headerText="End Date"
              width="90"
              format="yMd"
              textAlign="Right"
            />
            <ColumnDirective
              field="Duration"
              headerText="Duration"
              width="90"
              textAlign="Right"
            />
            <ColumnDirective
              field="Progress"
              headerText="Progress"
              width="90"
              textAlign="Right"
            />
          </ColumnsDirective>
          <Inject services={[Page]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default SelfReference;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SelfReference />);