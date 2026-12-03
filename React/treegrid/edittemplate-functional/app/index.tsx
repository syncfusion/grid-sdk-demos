import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import {
  TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Edit, Toolbar,
  Column
} from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { IEditCell } from '@syncfusion/ej2-react-grids';
import { AutoComplete } from '@syncfusion/ej2-react-dropdowns';
import { updateSampleSection } from './sample-base';

const EditTemplate = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const toolbarOptions: any = ["Add", "Edit", "Delete", "Update", "Cancel"];
  const editSettings: any = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    mode: "Row",
    newRowPosition: "Below",
  };
  const taskIDRule: Object = { required: true, number: true };
  const priorityRule: Object = { required: true };
  const dateRule: Object = { date: ['M/d/yyyy', 'Please enter a valid date']};
  const editparams3: any = { params: { format:'M/d/yyyy'} };
  const durationRule: Object = { number: true, min: 0 };
  const editparams2: any = { params: { format: "n" } };
  let elem: HTMLElement;
  let autoCompleteobj: AutoComplete;
  let treegridObj = useRef<TreeGridComponent>(null);
  const editTemplate: IEditCell = {
    create: () => {
      elem = document.createElement("input");
      return elem;
    },
    read: () => {
      return autoCompleteobj.value;
    },
    destroy: () => {
      autoCompleteobj.destroy();
    },
    write: (args: { rowData: Object; column: Column }) => {
      autoCompleteobj = new AutoComplete({
        dataSource: treegridObj.current.grid.dataSource as {
          key: string;
          value: any;
        }[],
        fields: { value: "taskName" },
        value: args.rowData[args.column.field],
      });
      autoCompleteobj.appendTo(elem);
    },
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="400"
          editSettings={editSettings}
          toolbar={toolbarOptions}
          ref={treegridObj}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="taskID"
              headerText="Task ID"
              width="80"
              textAlign="Right"
              validationRules={taskIDRule}
              isPrimaryKey={true}
            ></ColumnDirective>
            <ColumnDirective
              field="taskName"
              headerText="Task Name"
              width="200"
              edit={editTemplate}
            ></ColumnDirective>
            <ColumnDirective
              field="startDate"
              headerText="Start Date"
              width="140"
              textAlign="Right"
              editType="datepickeredit"
              format="yMd"
              edit={editparams3}
              validationRules={dateRule}
              type="date"
            />
            <ColumnDirective
              field="duration"
              headerText="Duration"
              width="140"
              editType="numericedit"
              textAlign="Right"
              validationRules={durationRule}
              edit={editparams2}
            />
            <ColumnDirective
              field="progress"
              headerText="Progress"
              width="150"
              textAlign="Right"
              editType="numericedit"
              validationRules={durationRule}
              edit={editparams2}
            />
            <ColumnDirective
              field="priority"
              headerText="Priority"
              width="130"
              textAlign="Right"
              editType="stringedit"
              validationRules={priorityRule}
            />
          </ColumnsDirective>
          <Inject services={[Edit, Toolbar]} />
        </TreeGridComponent>
      </div>
    </div>
  );
}
export default EditTemplate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<EditTemplate />);