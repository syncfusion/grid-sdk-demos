import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Page } from '@syncfusion/ej2-react-treegrid';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

const SAMPLE_CSS = `
.fluent2,
.fluent2-dark,
.fluent2-highcontrast {
  .property-section #columns {
    width: 95px;
  }
}
@media (min-width: 990px) and (max-width: 1300px){
 .cellalignment {
      padding-left:0px;
    }
}`;

export class CellAlign extends SampleBase<{}, {}> {

  public treegridObj: TreeGridComponent;
  public dropdownObj: DropDownListComponent;
  public dropdownObj2: DropDownListComponent;

  private columnNames: { [key: string]: Object }[] = [
    { id: 'taskID', name: 'Task ID' },
    { id: 'duration', name: 'Duration' },
    { id: 'startDate', name: 'Start Date' },
    { id: 'progress', name: 'Progress' }
  ];

  private alignment: { [key: string]: Object }[] = [
    { id: 'Right', name: 'Right' },
    { id: 'Left', name: 'Left' },
    { id: 'Center', name: 'Center' },
    { id: 'Justify', name: 'Justify' }
  ];

  private change(args: ChangeEventArgs): void {
    let columnName: string = args.value.toString();
    let alignment: any = this.treegridObj.getColumnByField(columnName).textAlign;
    this.dropdownObj2.value = alignment;
  }

  private change2(args: ChangeEventArgs): void {
    let alignment: any = args.value;
    let columnName: string = this.dropdownObj.value.toString();
    this.treegridObj.getColumnByField(columnName).textAlign = alignment;
    this.treegridObj.refreshColumns();
  }

  render() {
    return (
      <div className='control-pane'>
      {/* custom code start */}
      <style>
          {SAMPLE_CSS}
      </style>
      {/* custom code end */}
        <div className='control-section'>
          <div className = 'col-md-9'>
            <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping='subtasks' height='350' allowPaging={true} 
              ref={treegrid=> this.treegridObj = treegrid} pageSettings={{ pageSize: 10 }}>
              <ColumnsDirective>
                <ColumnDirective field='taskID' headerText='Task ID' width='80' textAlign='Right'></ColumnDirective>
                <ColumnDirective field='taskName' headerText='Task Name' width='200'></ColumnDirective>
                <ColumnDirective field='startDate' headerText='Start Date' width='100' type='date' format='yMd' textAlign='Right' />
                <ColumnDirective field='duration' headerText='Duration' width='90' textAlign='Right' />
                <ColumnDirective field='progress' headerText='Progress' width='90' textAlign='Right' />
              </ColumnsDirective>
            <Inject services={[Page]} />
          </TreeGridComponent>
        </div>
        <div className='col-md-3 property-section cellalignment'>
          <PropertyPane title='Properties'>
              <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                <tbody>
                  <tr style={{ height: '50px' }}>
                    <td>
                      <div style={{ paddingTop: '10px' }}> Column </div>
                    </td>
                    <td style={{ width: '70%', paddingRight: '10px' }}>
                      <div>
                        <DropDownListComponent width="133px" id="columns" change={this.change.bind(this)}
                          dataSource={this.columnNames} fields={{ text: 'name', value: 'id' }} value="taskID"
                          ref={dropdown => this.dropdownObj = dropdown} />
                      </div>
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td>
                      <div> Cell Alignment </div>
                    </td>
                    <td style={{ width: '70%', padding: '10px 10px 10px 0px' }}>
                      <div>
                        <DropDownListComponent width="133px" id="alignment" change={this.change2.bind(this)}
                          dataSource={this.alignment} fields={{ text: 'name', value: 'id' }} value="Right"
                          ref={dropdown => this.dropdownObj2 = dropdown} />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
          </PropertyPane>
        </div>
      </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<CellAlign />);