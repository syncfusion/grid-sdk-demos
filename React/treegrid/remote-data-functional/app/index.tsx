import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject } from '@syncfusion/ej2-react-treegrid';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';
import { updateSampleSection } from './sample-base';

const RemoteData = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const data = new DataManager({
    url: "https://services.syncfusion.com/react/production/api/SelfReferenceData",
    adaptor: new WebApiAdaptor(),
  });
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={data}
          hasChildMapping="isParent"
          height="350"
          pageSettings={{ pageCount: 3 }}
          treeColumnIndex={1}
          allowPaging={true}
          idMapping="TaskID"
          parentIdMapping="parentItem"
        >
          <ColumnsDirective>
            <ColumnDirective
              field="TaskID"
              headerText="Task ID"
              width="120"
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
              width="110"
              format="yMd"
              textAlign="Right"
            />
            <ColumnDirective
              field="EndDate"
              headerText="End Date"
              width="110"
              format="yMd"
              textAlign="Right"
            />
            <ColumnDirective
              field="StartDate"
              headerText="Start Date"
              width="90"
              format="yMd"
              textAlign="Right"
            />
            <ColumnDirective
              field="Progress"
              headerText="Progress"
              width="90"
            />
          </ColumnsDirective>
          <Inject services={[Page]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default RemoteData;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteData />);