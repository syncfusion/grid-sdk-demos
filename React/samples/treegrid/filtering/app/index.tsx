import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Filter, Inject } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

export class Filtering extends SampleBase<{}, {}> {

  private treegridInstance: TreeGridComponent;
  private modes: { [key: string]: Object }[] = [
    { text: 'Parent', value: 'Parent' },
    { text: 'Child', value: 'Child' },
    { text: 'Both', value: 'Both' },
    { text: 'None', value: 'None' },
  ];

  public onChange(sel: ChangeEventArgs): void {
    let mode:any = sel.value.toString();
    this.treegridInstance.filterSettings.hierarchyMode = mode;
    this.treegridInstance.clearFiltering();
  }

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <div className = 'col-md-9'>
           <TreeGridComponent dataSource={sampleData} ref={treegrid => this.treegridInstance = treegrid} treeColumnIndex={1}
            childMapping= 'subtasks' height='350' allowPaging={true} allowFiltering={true}
            filterSettings={{ mode:'Immediate', type:'FilterBar', hierarchyMode:'Parent'}}>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='90' textAlign='Right'></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='200'></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='110' format='yMd' textAlign='Right' />
              <ColumnDirective field='duration' headerText='Duration' width='110' textAlign='Right' />
              <ColumnDirective field='progress' headerText='Progress' width='110' textAlign='Right' />
            </ColumnsDirective>
            <Inject services={[Filter, Page]} />
          </TreeGridComponent>
        </div>
        <div className='col-md-3 property-section'>
          <PropertyPane title='Properties'>
              <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                <tbody>
                  <tr>
                    <td>
                      <div style={{ paddingTop: '10px' }}> Hierarchy Mode </div>
                    </td>
                    <td style={{ width: '70%' }}>
                      <div>
                        <DropDownListComponent width="110px" id="selmode" change={this.onChange.bind(this)}
                          dataSource={this.modes} value="Parent" />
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
root.render(<Filtering />);