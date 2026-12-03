import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const rowhover_css = `
   .material3 #TreeGrid .e-gridcontent tr.e-row:hover .e-rowcell:not(.e-selectionbackground):not(.e-active) {
       background-color: rgba(28, 27, 31, 0.05) !important;
    }
    .material3-dark #TreeGrid .e-gridcontent tr.e-row:hover .e-rowcell:not(.e-selectionbackground):not(.e-active) {
       background-color: rgba(230, 225, 229, 0.05) !important;
    }`;

const RowHover = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  return (
    <div className="control-pane">
      <style>{rowhover_css }</style>
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="350"
          enableHover={true}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="taskID"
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
              type="date"
              textAlign="Right"
            />
            <ColumnDirective
              field="endDate"
              headerText="End Date"
              width="90"
              format="yMd"
              type="date"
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
              width="90"
            />
          </ColumnsDirective>
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default RowHover;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RowHover />);