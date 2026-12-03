import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const SAMPLE_CSS = `
.e-print-fluent2-highcontrast.e-treegrid.e-print-grid-layout,
    .e-print-fluent2-highcontrast.e-treegrid.e-print-grid-layout .e-gridheader,
    .e-print-fluent2-highcontrast.e-treegrid.e-print-grid-layout .e-rowcell {
        border-color: gray !important;
    }`;

const Print = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let toolbarOptions: any = ["Print"];
  const load = function (): void {
    (this as any).grid.cssClass = document.querySelector('.fluent2-highcontrast') ? 'e-print-fluent2-highcontrast' : '';
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <style>{SAMPLE_CSS}</style>
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          toolbar={toolbarOptions}
          height="410"
          load={load}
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
              width="250"
            ></ColumnDirective>
            <ColumnDirective
              field="startDate"
              headerText="Start Date"
              width="90"
              format="yMd"
              textAlign="Right"
            />
            <ColumnDirective
              field="endDate"
              headerText="End Date"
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
          <Inject services={[Toolbar]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default Print;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Print />);