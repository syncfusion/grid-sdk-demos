import { createRoot } from 'react-dom/client';
import * as React from 'react';
import {
  ColumnDirective,
  ColumnsDirective,
  Filter,
  Inject,
  Toolbar,
  Edit,
  TreeGridComponent
} from '@syncfusion/ej2-react-treegrid';
import {
  DropDownListComponent
} from '@syncfusion/ej2-react-dropdowns';
import type { ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import type { QueryCellInfoEventArgs } from '@syncfusion/ej2-grids';
import { showCheckBoxData } from '../data';
import { SampleBase } from './sample-base';

const SAMPLE_CSS: string = `
.e-bigger.bootstrap5 .e-treegrid .e-hierarchycheckbox .e-frame,
.e-bigger.bootstrap5-dark .e-treegrid .e-hierarchycheckbox .e-frame,
.e-bigger.bootstrap4 .e-treegrid .e-hierarchycheckbox .e-frame {
height: 17px;
width: 17px;
}
.checkboxprop {
padding-bottom: 8px;
}
.checkboxprop > .checkboxmode {
display: flex;
align-items: center;
gap: 12px;
}
.checkboxprop > .checkboxmode > span {
display: inline-block;
font-size: 14px;
white-space: nowrap;
}
.checkboxprop > .checkboxmode > .checkboxmode {
display: block;
flex: 0 0 180px;
width: 180px;
}
.checkboxprop .e-dropdownlist {
width: 100% !important;
}
.status-badge {
display: inline-block;
padding: 4px 10px;
border-radius: 12px;
font-size: 12px;
font-weight: 600;
}
.completed {
background: #dcfce7;
color: #15803d;
}
.in-progress {
background: #dbeafe;
color: #1d4ed8;
}
.not-started {
background: #f3f4f6;
color: #4b5563;
}
.under-review {
background: #fef3c7;
color: #b45309;
}
.blocked {
background: #fee2e2;
color: #dc2626;
}
`;
interface HierarchyModeData {
  [key: string]: string;
  id: string;
  name: string;
}
interface TaskData {
  taskID: number;
  taskName: string;
  assignee: string;
  designation: string;
  priority: string;
  status: string;
  progress: string;
  expanded?: boolean;
  subTasks?: TaskData[];
}
/**
* Hierarchy Checkbox Mode TreeGrid sample.
*/
export class CheckboxSelection extends SampleBase<{}, {}> {
  private treeGridObj: TreeGridComponent | null = null;
  private hierarchyModeData: HierarchyModeData[] = [
    { id: 'Self', name: 'Self' },
    { id: 'Hierarchy', name: 'Hierarchy' },
    {
      id: 'FilteredHierarchy',
      name: 'Filtered Hierarchy'
    }
  ];
  private hierarchyModeFields: Object = {
    text: 'name',
    value: 'id'
  };
  private hierarchyModeChange(args: ChangeEventArgs): void {
    if (!this.treeGridObj) {
      return;
    }
    if (args.value === 'Hierarchy') {
      this.treeGridObj.hierarchyCheckboxMode = 'hierarchy';
    } else if (args.value === 'FilteredHierarchy') {
      this.treeGridObj.hierarchyCheckboxMode =
        'filteredHierarchy';
    } else {
      this.treeGridObj.hierarchyCheckboxMode = 'self';
    }
    this.treeGridObj.dataBind();
  }
  private editSettings: any = {
    allowDeleting: true,
  };
  private queryCellInfo(args: QueryCellInfoEventArgs): void {
    if (
      args.column?.field !== 'status' ||
      !args.cell ||
      !args.data
    ) {
      return;
    }
    const taskData: TaskData = args.data as TaskData;
    const statusClass: string = taskData.status
      .toLowerCase()
      .replace(/\s+/g, '-');
    args.cell.innerHTML = `
<span class="status-badge ${statusClass}">
${taskData.status}
</span>
`;
  }
  render() {
    return (
      <div className="control-pane">
        <style>{SAMPLE_CSS}</style>
        <div className="control-section">
          <div>
            <div className="checkboxprop">
              <div className="checkboxmode">
                <span>
                  Hierarchy Checkbox Mode
                </span>
                <div className="checkboxmode">
                  <DropDownListComponent
                    id="hierarchyModes"
                    dataSource={
                      this.hierarchyModeData
                    }
                    fields={
                      this.hierarchyModeFields
                    }
                    value="Self"
                    width="180px"
                    change={this
                      .hierarchyModeChange
                      .bind(this)}
                    htmlAttributes={{
                      tabindex: '1'
                    }}
                  />
                </div>
              </div>
            </div>
            <TreeGridComponent
              id="TreeGrid"
              ref={(
                treeGrid: TreeGridComponent
              ): void => {
                this.treeGridObj = treeGrid;
              }}
              dataSource={showCheckBoxData}
              childMapping="subTasks"
              treeColumnIndex={1}
              hierarchyCheckboxMode="self"
              toolbar={['Search', 'Delete']}
              allowFiltering={true}
              editSettings={this.editSettings}
              height={380}
              queryCellInfo={
                this.queryCellInfo.bind(this)
              }
            >
              <ColumnsDirective>
                <ColumnDirective
                  field="taskID"
                  visible={false}
                  isPrimaryKey={true}
                />
                <ColumnDirective
                  field="taskName"
                  headerText="Task Name"
                  width={270}
                  showCheckbox={true}
                />
                <ColumnDirective
                  field="assignee"
                  headerText="Employee"
                  width={180}
                />
                <ColumnDirective
                  field="designation"
                  headerText="Designation"
                  width={220}
                />
                <ColumnDirective
                  field="priority"
                  headerText="Priority"
                  width={140}
                />
                <ColumnDirective
                  field="status"
                  headerText="Status"
                  width={120}
                  textAlign="Center"
                />
                <ColumnDirective
                  field="progress"
                  headerText="Progress"
                  width={120}
                  textAlign="Right"
                />
              </ColumnsDirective>
              <Inject
                services={[Filter, Toolbar, Edit]}
              />
            </TreeGridComponent>
          </div>
        </div>
      </div>
    );
  }
}
export default CheckboxSelection;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CheckboxSelection />);