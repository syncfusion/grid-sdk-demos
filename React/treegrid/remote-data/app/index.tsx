import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject } from '@syncfusion/ej2-react-treegrid';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';
import { SampleBase } from './sample-base';

export class RemoteData extends SampleBase<{}, {}> {
  public data = new DataManager({ url: 'https://services.syncfusion.com/react/production/api/SelfReferenceData',
    adaptor: new WebApiAdaptor  });
  public treegridInstance: TreeGridComponent;
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <TreeGridComponent dataSource={this.data} ref={treegrid => this.treegridInstance = treegrid} hasChildMapping='isParent' height='350'
              pageSettings={{ pageCount: 3 }} treeColumnIndex={1} allowPaging={true} idMapping= 'TaskID' parentIdMapping='parentItem'>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' headerText='Task ID' width='120' textAlign='Right'></ColumnDirective>
              <ColumnDirective field='TaskName' headerText='Task Name' width='200'></ColumnDirective>
              <ColumnDirective field='StartDate' headerText='Start Date' width='110' format='yMd' textAlign='Right' />
              <ColumnDirective field='EndDate' headerText='End Date' width='110' format='yMd' textAlign='Right' />
              <ColumnDirective field='StartDate' headerText='Start Date' width='90' format='yMd' textAlign='Right' />
              <ColumnDirective field='Progress' headerText='Progress' width='90' />
            </ColumnsDirective>
            <Inject services={[Page]} />
          </TreeGridComponent>
        </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteData />);