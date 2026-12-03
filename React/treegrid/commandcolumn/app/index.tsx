import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Edit, CommandColumn } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';

export class Command extends SampleBase<{}, {}> {
  public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Row', allowEditOnDblClick: false };
  public taskIDRule: Object = { required: true, number: true};
  public taskNameRule: Object = { required: true};
  public dateRule: Object = { date: ['M/d/yyyy', 'Please enter a valid date']};
  public durationRule: Object = { number: true, min: 0};
  public editparams2: any = { params: { format: 'n' } };
  public editparams3: any = { params: { format: 'M/d/yyyy' } };
  public commands: any = [{ type: 'Edit', buttonOption: { iconCss: ' e-icons e-edit', cssClass: 'e-flat' } },
  { type: 'Delete', buttonOption: { iconCss: 'e-icons e-delete', cssClass: 'e-flat' } },
  { type: 'Save', buttonOption: { iconCss: 'e-icons e-update', cssClass: 'e-flat' } },
  { type: 'Cancel', buttonOption: { iconCss: 'e-icons e-cancel-icon', cssClass: 'e-flat' } }];

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping= 'subtasks' height='400'
            editSettings={this.editSettings}>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='80' textAlign='Right' validationRules={this.taskIDRule}
                isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='200' validationRules={this.taskNameRule}></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='140' textAlign='Right'
                editType='datepickeredit' format='yMd' edit={this.editparams3} validationRules={this.dateRule} type='date' />
              <ColumnDirective field='duration' headerText='Duration' width='130' editType='numericedit' textAlign='Right'
                validationRules={this.durationRule} edit={this.editparams2} />
              <ColumnDirective field='progress' headerText='Progress' width='150' textAlign='Right' editType='numericedit' 
                validationRules={this.durationRule} edit={this.editparams2} />
              <ColumnDirective headerText='Manage Records' width='160' commands={this.commands}></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Edit, CommandColumn]}/>
          </TreeGridComponent>
        </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Command />);