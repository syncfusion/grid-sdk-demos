import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Edit, Toolbar } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

export class Batch extends SampleBase<{}, {}> {

  public treegridObj: TreeGridComponent;

  public toolbarOptions: any = ['Add', 'Delete', 'Update', 'Cancel'];
  public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Batch', newRowPosition: 'Below' };
  public validationRule: Object = { required: true};
  public validationRule1: Object = { date: ['M/d/yyyy', 'Please enter a valid date'] };
  public validationRule2: Object = { required: true, number: true};
  public editparams2: any = { params: { format: 'n' } };
  public editparams3: any = { params: {format:'M/d/yyyy'}};
  render() {
    return (
        <div className='control-pane'>
        <div className='control-section'>
            <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping= 'subtasks' height='350'
              editSettings={this.editSettings} toolbar={this.toolbarOptions}
              ref={treegrid=> this.treegridObj = treegrid} >
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='90' textAlign='Right' validationRules={this.validationRule}
                isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='220' validationRules={this.validationRule}></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='160' textAlign='Right'
                editType='datepickeredit' format='yMd' edit={this.editparams3} validationRules={this.validationRule1} />
              <ColumnDirective field='duration' headerText='Duration' width='140' editType='numericedit' textAlign='Right'
                validationRules={this.validationRule2} edit={this.editparams2} />
            </ColumnsDirective>
            <Inject services={[Edit, Toolbar]}/>
          </TreeGridComponent>
          </div>
        </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Batch />);