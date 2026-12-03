import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Toolbar, Inject } from '@syncfusion/ej2-react-treegrid';
import { ClickEventArgs } from '@syncfusion/ej2-react-navigations';
import { sampleData } from '../data';

import { updateSampleSection } from './sample-base';

const RowHeight = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  const toolbarOptions: any = [
    {
      prefixIcon: "e-big-icon",
      id: "small",
      align: "Left",
      tooltipText: "Small",
    },
    {
      prefixIcon: "e-medium-icon",
      id: "medium",
      align: "Left",
      tooltipText: "Medium",
    },
    {
      prefixIcon: "e-small-icon",
      id: "big",
      align: "Left",
      tooltipText: "Large",
    },
  ];
  const toolbarClick = (args: ClickEventArgs): void => {
    if (args.item.id === "small") {
      treegridObj.current.rowHeight = 20;
    }
    if (args.item.id === "medium") {
      treegridObj.current.rowHeight = 40;
    }
    if (args.item.id === "big") {
      treegridObj.current.rowHeight = 60;
    }
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="350"
          rowHeight={20}
          toolbar={toolbarOptions}
          ref={treegridObj}
          toolbarClick={toolbarClick.bind(this)}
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
              headerText="progress"
              width="80"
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
export default RowHeight;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RowHeight />);