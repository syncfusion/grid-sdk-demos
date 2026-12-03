import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, Selection, Inject } from '@syncfusion/ej2-react-treegrid';
import { sampleData } from '../data';
import { AnimationSettingsModel, DialogComponent } from '@syncfusion/ej2-react-popups';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
export class Clipboard extends SampleBase<{}, {}> {
    public toolbarOptions: any = [{ text: 'Copy', tooltipText: 'Copy', prefixIcon: 'e-copy', id: 'copy' }, { text: 'Copy With Header', tooltipText: 'Copy With Header', prefixIcon: 'e-copy', id: 'copyHeader' }];
    private treegridInstance: TreeGridComponent;
    private visible = false;
    private modes: { [key: string]: Object }[] = [
        { text: 'Parent', value: 'Parent' },
        { text: 'Child', value: 'Child' },
        { text: 'Both', value: 'Both' },
        { text: 'None', value: 'None' },
      ];
    
    public onChange(sel: ChangeEventArgs): void {
        let mode:any = sel.value.toString();
        this.treegridInstance.copyHierarchyMode  = mode;
    }
    private animationSettings: AnimationSettingsModel = { effect: 'None' };
    private alertDialogInstance: DialogComponent;
    private alertButtons = [{
        // Click the footer buttons to hide the Dialog
        click: () => {
            this.alertDialogInstance.hide();
        },
        buttonModel: { content: 'OK', isPrimary: true }
    }];

    toolbarClick(args: any) {
        if(this.treegridInstance.getSelectedRecords().length>0) {
            let withHeader: boolean = false;
            if (args.item.id === 'copyHeader') {
                withHeader = true;
            }
            this.treegridInstance.copy(withHeader);
        } else {
            this.alertDialogInstance.show();
        }
    }
    render() {
        return (<div className='control-pane'>
        <div className='control-section'>
          <div className='col-lg-9'>
           <TreeGridComponent dataSource={sampleData} ref={treegrid => this.treegridInstance = treegrid} height='350' treeColumnIndex={1} childMapping='subtasks' allowPaging={true} allowSelection={true}
           selectionSettings={{ type: 'Multiple' }} pageSettings={{ pageSize: 10 }} toolbar={this.toolbarOptions}  toolbarClick={this.toolbarClick.bind(this)}>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='70' textAlign='Right'></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='200'></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='90' format='yMd' textAlign='Right'/>
              <ColumnDirective field='duration' headerText='Duration' width='80' textAlign='Right'/>
              <ColumnDirective field='progress' headerText='Progress' width='80' textAlign='Right'/>
            </ColumnsDirective>
            <Inject services={[Toolbar, Selection, Page]}/>
          </TreeGridComponent>
        </div>
        <div> 
        <DialogComponent id="alertDialog" header='Copy with Header' visible={this.visible} animationSettings={this.animationSettings} width='300px' content='Atleast one row should be selected to copy with header' ref={alertdialog => this.alertDialogInstance = alertdialog}
            target='.control-section' buttons={this.alertButtons} ></DialogComponent>

                    {/* Render confirmation Dialog */}
        </div>
        <div className='col-lg-3 property-section'>
            <PropertyPane title='Properties'>
                <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                    <tbody>
                        <tr>
                            <td style={{ width: '30%' }}>
                                <div style={{ paddingTop: '7px' }}> Hierarchy Mode </div>
                            </td>
                            <td style={{ width: '70%', paddingTop: '10px' }}>
                                <div>
                                    <DropDownListComponent width="99px" id="selmode" change={this.onChange.bind(this)} dataSource={this.modes} value="Parent" />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </PropertyPane>
         </div>
        </div>
    </div>);
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Clipboard />);