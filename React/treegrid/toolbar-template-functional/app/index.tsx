import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Filter, Toolbar, Page } from '@syncfusion/ej2-react-treegrid';
import { treesampleData } from '../data';
import { updateSampleSection } from './sample-base';

const ToolbarTemplate = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  const toolbarOptions: any = [
    "ExpandAll",
    "CollapseAll",
    { text: "Quick Filter", tooltipText: "Quick Filter", id: "filter" },
  ];

  const toolbarClick = (args: ClickEventArgs): void => {
    if (args.item.id === "filter") {
      treegridObj.current.filterByColumn("taskName", "startswith", "Testing");
    }
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <div>
          <TreeGridComponent
            dataSource={treesampleData}
            treeColumnIndex={1}
            childMapping="subtasks"
            height="350"
            allowPaging={true}
            allowFiltering={true}
            toolbar={toolbarOptions}
            ref={treegridObj}
            toolbarClick={toolbarClick.bind(this)}
            filterSettings={{ type: "Menu" }}
            pageSettings={{ pageSize: 11 }}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="taskID"
                headerText="Task ID"
                width="90"
                textAlign="Right"
              ></ColumnDirective>
              <ColumnDirective
                field="taskName"
                headerText="Task Name"
                width="130"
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
            <Inject services={[Filter, Toolbar, Page]} />
          </TreeGridComponent>
        </div>
      </div>
    </div>
  );
}
export default ToolbarTemplate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ToolbarTemplate />);