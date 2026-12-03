import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  TreeGridComponent,
  ColumnsDirective,
  ColumnDirective,
  Inject,
  Page,
  Sort,
  Filter
} from '@syncfusion/ej2-react-treegrid';
import { wrapData } from '../data';
import { SampleBase } from './sample-base';

const SAMPLE_CSS = `
    .e-bigger .e-treegrid .e-treegridexpand,
    .e-bigger .e-treegrid .e-treegridcollapse {
        width: 18px;
    }`;

export class AutoWrap extends SampleBase<{}, {}> {
  render() {
    return (
      <div className="control-pane">
        <style>{SAMPLE_CSS}</style>
        <div className="control-section">
          <TreeGridComponent
            dataSource={wrapData}
            treeColumnIndex={1}
            allowPaging={true}
            allowSorting={true}
            childMapping="subtasks"
            allowTextWrap={true}
            height='400'
            pageSettings={{ pageSize: 11 }}
            allowFiltering={true}
            filterSettings= {{type:'Excel', hierarchyMode:'Parent'}}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="taskID"
                headerText="Task ID"
                width="140"
                textAlign="Right"
              ></ColumnDirective>
              <ColumnDirective
                field="taskName"
                headerText="Title"
                width="240"
              ></ColumnDirective>
              <ColumnDirective
                field="description"
                headerText="Description (Comprehensive Objectives for Deliverables)"
                width="370"
              />
              <ColumnDirective
                field="employeeName"
                headerText="Assigned To"
                width="180"
              />
              <ColumnDirective
                field="priority"
                headerText="Priority"
                width="150"
                textAlign="Center"
              />
              <ColumnDirective
                field="status"
                headerText="Status"
                width="130"
                textAlign="Center"
              />
              <ColumnDirective
                field="startDate"
                headerText="Start Date"
                width="160"
                type="date"
                format="yMd"
                textAlign="Right"
              />
              <ColumnDirective
                field="endDate"
                headerText="End Date"
                width="160"
                type="date"
                format="yMd"
                textAlign="Right"
              />
            </ColumnsDirective>
            <Inject services={[Page, Filter, Sort]} />
          </TreeGridComponent>
        </div>

      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AutoWrap />);