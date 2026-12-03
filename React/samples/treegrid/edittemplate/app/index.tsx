import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Edit, Toolbar,
Column } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { IEditCell } from '@syncfusion/ej2-react-grids';
import { AutoComplete } from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from './sample-base';

export class EditTemplate extends SampleBase<{}, {}> {
  public toolbarOptions: any = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
  public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Row',
  newRowPosition: 'Below' };
  public taskIDRule: Object = { required: true, number: true};
  public priorityRule: Object = { required: true};
  public dateRule: Object = { date: ['M/d/yyyy', 'Please enter a valid date']};
  public editparams3: any = { params: { format:'M/d/yyyy'} };
  public durationRule: Object = { number: true, min: 0};
  public editparams2: any = { params: { format: 'n' } };
  public elem: HTMLElement;
  public autoCompleteobj: AutoComplete;
  public treegridObj: TreeGridComponent;
  public editTemplate : IEditCell = {
    create:()=>{
        this.elem = document.createElement('input');
        return this.elem;
    },
    read:()=>{
        return this.autoCompleteobj.value;
    },
    destroy:()=>{
        this.autoCompleteobj.destroy();
    },
    write:(args:{rowData: Object, column: Column})=>{
        this.autoCompleteobj = new AutoComplete({
          dataSource: this.treegridObj.grid.dataSource as {key: string, value: any}[],
          fields: { value: 'taskName' },
          value: args.rowData[args.column.field]
    });
    this.autoCompleteobj.appendTo(this.elem);
  }};


  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping= 'subtasks' height='400'
            editSettings={this.editSettings} toolbar={this.toolbarOptions} ref={treegrid=> this.treegridObj = treegrid}>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='80' textAlign='Right' validationRules={this.taskIDRule}
                isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='200' edit={this.editTemplate}></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='140' textAlign='Right'
                editType='datepickeredit' format='yMd' edit={this.editparams3} validationRules={this.dateRule} type='date' />
              <ColumnDirective field='duration' headerText='Duration' width='140' editType='numericedit' textAlign='Right'
                validationRules={this.durationRule} edit={this.editparams2} />
              <ColumnDirective field='progress' headerText='Progress' width='150' textAlign='Right' editType='numericedit' 
                validationRules={this.durationRule} edit={this.editparams2} />
              <ColumnDirective field='priority' headerText='Priority' width='130' textAlign='Right' editType='stringedit' 
                validationRules={this.priorityRule} />
            </ColumnsDirective>
            <Inject services={[Edit, Toolbar]}/>
          </TreeGridComponent>
        </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<EditTemplate />);