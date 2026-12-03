import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Edit, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';

export class EditType extends SampleBase<{}, {}> {
  public toolbarOptions: any = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
  public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, showDeleteConfirmDialog: true, mode: 'Row',
  newRowPosition: 'Above' };
  public editparams: any = { params: { popupHeight: '300px' } };
  public validationRule: Object = { required: true};
  public validationRule1: Object = { date: ['M/d/y hh:mm a', 'Please enter a valid date']};
  public validationRule2: Object = { required: true, number: true};
  public editparams2: any = { params: { format: 'n' } };
  public editparams3: any = { params: { format: 'M/d/y hh:mm a' } };
  public pageSettings: Object = { pageCount: 5};
  public format: any = {type:'dateTime',format:'M/d/y hh:mm a'};
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping= 'subtasks' height='400'
            editSettings={this.editSettings} pageSettings={this.pageSettings} toolbar={this.toolbarOptions} clipMode='EllipsisWithTooltip'>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='80' textAlign='Right' validationRules={this.validationRule}
                isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='150' validationRules={this.validationRule}></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='170' textAlign='Right'
                editType='datetimepickeredit' format={this.format} edit={this.editparams3} validationRules={this.validationRule1} />
              <ColumnDirective field='duration' headerText='Duration' width='150' editType='numericedit' textAlign='Right'
                validationRules={this.validationRule2} edit={this.editparams2} />
              <ColumnDirective field='progress' headerText='Progress' width='150' textAlign='Right' editType='dropdownedit' 
                edit={this.editparams} />
              <ColumnDirective field='priority' headerText='Priority' width='150' textAlign='Right' editType='dropdownedit' 
                edit={this.editparams} />
            </ColumnsDirective>
            <Inject services={[Page, Edit, Toolbar]}/>
          </TreeGridComponent>
        </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<EditType />);