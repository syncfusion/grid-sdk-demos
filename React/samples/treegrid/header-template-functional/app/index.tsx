import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Page } from '@syncfusion/ej2-react-treegrid';
import { headerData } from '../data';
import { updateSampleSection } from './sample-base';


const HeaderTemplate = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  return (
    <div className="control-pane">
      <div className="control-section">
        <div>
          <TreeGridComponent
            dataSource={headerData}
            treeColumnIndex={0}
            childMapping="subtasks"
            height="350"
            allowPaging={true}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="taskName"
                width="220"
                headerTemplate={() => {
                  return (
                    <div>
                      <img
                        src="https://ej2.syncfusion.com/react/demos/src/treegrid/images/__Task name.png"
                        width="20"
                        height="20"
                        className="taskName"
                        alt="taskName"
                      />
                      <b className="e-header">Task Name</b>
                    </div>
                  );
                }}
              ></ColumnDirective>
              <ColumnDirective
                field="startDate"
                headerText="Start Date"
                format="yMd"
                type="date"
                textAlign="Right"
                width="120"
                headerTemplate={() => {
                  return (
                    <div>
                      <img
                        src="https://ej2.syncfusion.com/react/demos/src/treegrid/images/__Start name.png"
                        width="20"
                        height="20"
                        className="startDate"
                        alt="startDate"
                      />
                      <b className="e-header">Start Date</b>
                    </div>
                  );
                }}
              />
              <ColumnDirective
                field="resourceId"
                textAlign="Right"
                width="120"
                headerTemplate={() => {
                  return (
                    <div>
                      <img
                        src="https://ej2.syncfusion.com/react/demos/src/treegrid/images/__Resources.png"
                        width="20"
                        height="20"
                        className="resources"
                        alt="resources"
                      />
                      <b className="e-header">Resources</b>
                    </div>
                  );
                }}
              />
              <ColumnDirective
                field="duration"
                textAlign="Right"
                width="110"
                headerTemplate={() => {
                  return (
                    <div>
                      <img
                        src="https://ej2.syncfusion.com/react/demos/src/treegrid/images/__Duration.png"
                        width="20"
                        height="20"
                        className="duration"
                        alt="duration"
                      />
                      <b className="e-header">Duration</b>
                    </div>
                  );
                }}
              />
              <ColumnDirective
                field="progress"
                headerText="progress"
                textAlign="Right"
                width="150"
                headerTemplate={() => {
                  return (
                    <div>
                      <img
                        src="https://ej2.syncfusion.com/react/demos/src/treegrid/images/__progress.png"
                        width="20"
                        height="20"
                        className="progress-column"
                        alt="progress-column"
                      />
                      <b className="e-header">Progress</b>
                    </div>
                  );
                }}
              />
            </ColumnsDirective>
            <Inject services={[Page]} />
          </TreeGridComponent>
        </div>
      </div>
    </div>
  );
}
export default HeaderTemplate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<HeaderTemplate />);