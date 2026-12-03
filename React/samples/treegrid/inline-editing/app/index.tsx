import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Edit, Toolbar,RowDD } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

const SAMPLE_CSS = `
.fluent2,
.fluent2-dark,
.fluent2-highcontrast {
    #columnddl .e-input-group {
        width: 140px !important;
    }
}`;

export class Editing extends SampleBase<{}, {}> {

  public treegridObj: TreeGridComponent;

  public toolbarOptions: any = ['Add', 'Delete', 'Update', 'Cancel','Indent', 'Outdent'];
  public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Row', newRowPosition: 'Below' };
  public validationRule: Object = { required: true};
  public validationRule1: Object = { date: ['M/d/yyyy', 'Please enter a valid date']};
  public validationRule2: Object = { required: true, number: true};
  public editparams2: any = { params: { format: 'n' } };
  public editparams3: any = { params: { format: 'M/d/yyyy' } };
  public pageSettings: Object = { pageCount: 5};

  
  render() {
    return (
      <div className='control-pane'>
        {/* custom code start */}
        <style>
          {SAMPLE_CSS}
        </style>
        {/* custom code end */}
        <div className='control-section'>
            <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping= 'subtasks' height='350' allowPaging={true} selectedRowIndex={2}
              editSettings={this.editSettings} pageSettings={this.pageSettings} toolbar={this.toolbarOptions}
              ref={treegrid=> this.treegridObj = treegrid}>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='90' textAlign='Right' validationRules={this.validationRule2}
                isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='220' validationRules={this.validationRule}></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='160' textAlign='Right'
                editType='datepickeredit' format='yMd' edit={this.editparams3} validationRules={this.validationRule1} />
              <ColumnDirective field='endDate' headerText='End Date' width='160' textAlign='Right'
                editType='datepickeredit' format='yMd' edit={this.editparams3} validationRules={this.validationRule1} />
              <ColumnDirective field='duration' headerText='Duration' width='140' editType='numericedit' textAlign='Right'
                validationRules={this.validationRule2} edit={this.editparams2} />
            </ColumnsDirective>
            <Inject services={[Page, Edit, Toolbar, RowDD]}/>
          </TreeGridComponent>
      </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Editing />);