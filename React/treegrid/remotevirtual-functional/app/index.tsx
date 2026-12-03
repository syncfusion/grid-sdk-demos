import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import {
  TreeGridComponent,
  ColumnsDirective,
  ColumnDirective,
  Page,
  Inject,
  VirtualScroll,
} from '@syncfusion/ej2-react-treegrid';
import { DataManager, UrlAdaptor } from '@syncfusion/ej2-data';
import { updateSampleSection } from './sample-base';

const RemoteVirtual = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const data = new DataManager({
    url: 'https://services.syncfusion.com/react/production/api/TreeUrlDataSource',
    adaptor: new UrlAdaptor(),
    crossDomain: true,
  });
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={data}
          idMapping="TaskID"
          parentIdMapping="ParentValue"
          hasChildMapping="isParent"
          expandStateMapping="IsExpanded"
          height="450"
          enableVirtualization={true}
          loadChildOnDemand={true}
          pageSettings={{ pageSize: 20 }}
          treeColumnIndex={1}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="TaskID"
              headerText="Task ID"
              isPrimaryKey={true}
              width="80"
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
              field="Progress"
              headerText="Progress"
              width="90"
            />
          </ColumnsDirective>
          <Inject services={[Page, VirtualScroll]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default RemoteVirtual;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteVirtual />);