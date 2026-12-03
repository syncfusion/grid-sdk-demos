import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject } from '@syncfusion/ej2-react-treegrid';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

const SAMPLE_CSS = `
  .fluent2,
  .fluent2-dark,
  .fluent2-highcontrast {
    #selectiondd1 .e-input-group {
      width: 120px !important;
    }
}`;
export class Selection extends SampleBase<{}, {}> {

  private typeDropdownObj: DropDownListComponent;
  private modeDropdownObj: DropDownListComponent;
  public treegridObj: TreeGridComponent;

  private types: { [key: string]: Object }[] = [
    { id: 'Single', type: 'Single' },
    { id: 'Multiple', type: 'Multiple' }
  ];

  private modes: { [key: string]: Object }[] = [
    { id: 'Row', mode: 'Row' },
    { id: 'Cell', mode: 'Cell' },
  ];

  private cellmodes: { [key: string]: Object }[] = [
    { id: 'Flow', mode: 'Flow' },
    { id: 'Box', mode: 'Box' }
  ];

  private typeChange(args: ChangeEventArgs): void {
    let type: any = args.value as string;
    let mode: any = this.modeDropdownObj.value as string;
    this.treegridObj.selectionSettings.type = type;
    if ( type === 'Multiple' && mode === 'Cell' ) {
        document.getElementById('cellselection').style.display = 'table-row';
    } else {
        document.getElementById('cellselection').style.display = 'none';
    }
  }

  private modeChange(args: ChangeEventArgs): void {
    let mode: any = args.value;
    let type: any = this.typeDropdownObj.value as string;
    this.treegridObj.selectionSettings.mode = mode;
    if ( type === 'Multiple' && mode === 'Cell' ) {
        document.getElementById('cellselection').style.display = 'table-row';
    } else {
        document.getElementById('cellselection').style.display = 'none';
    }
  }

  private cellmodeChange(args: ChangeEventArgs): void {
    let cellmode: any = args.value as string;
    this.treegridObj.selectionSettings.cellSelectionMode = cellmode;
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
            <TreeGridComponent dataSource={sampleData} treeColumnIndex={1} childMapping= 'subtasks' height='350' allowPaging={true}
              allowSelection={true} selectionSettings={{ type: 'Multiple' }} pageSettings={{ pageSize: 10 }}
              ref={treegrid=> this.treegridObj = treegrid}>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='80' textAlign='Right'></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='200'></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='100' format='yMd' textAlign='Right' />
              <ColumnDirective field='duration' headerText='Duration' width='90' textAlign='Right' />
              <ColumnDirective field='progress' headerText='Progress' width='90' textAlign='Right' />
            </ColumnsDirective>
              <Inject services={[Page]}/>
            </TreeGridComponent>
        </div>
        <div className='col-md-3 property-section'>
          <PropertyPane title='Properties'>
              <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                <tbody>
                  <tr>
                    <td>
                      <div style={{ paddingTop: '7px', paddingLeft: '10px' }}> Selection Type </div>
                    </td>
                    <td style={{ width: '70%', paddingRight: '10px' }}>
                      <div id='selectiondd1'>
                        <DropDownListComponent width="120px" id="type" change={this.typeChange.bind(this)}
                          dataSource={this.types} fields={{ text: 'type', value: 'id' }} value="Multiple"
                          ref={dropdown => this.typeDropdownObj = dropdown} />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div style={{paddingLeft:'10px'}}> Selection Mode </div>
                    </td>
                    <td style={{ width: '70%' }}>
                      <div style={{ paddingRight: '10px' }}>
                        <DropDownListComponent width="120px" id="mode" change={this.modeChange.bind(this)}
                          dataSource={this.modes} fields={{ text: 'mode', value: 'id' }} value="Row"
                          ref={dropdown => this.modeDropdownObj = dropdown} />
                      </div>
                    </td>
                  </tr>
                  <tr id='cellselection' style={{ display: 'none' }}>
                    <td>
                      <div style={{ paddingLeft: "10px" }}> Cell Selection Mode </div>
                    </td>
                    <td style={{ width: '70%' }}>
                      <div style={{ paddingRight: '10px', paddingBottom: '10px' }}>
                        <DropDownListComponent width="120px" id="cellmode" change={this.cellmodeChange.bind(this)}
                          dataSource={this.cellmodes} fields={{ text: 'mode', value: 'id' }} value="Flow"
                        />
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
root.render(<Selection />);