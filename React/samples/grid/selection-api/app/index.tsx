import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ToolbarComponent, ItemsDirective, ItemDirective } from '@syncfusion/ej2-react-navigations';
import { GridComponent, ColumnsDirective, ColumnDirective, Sort, Page, Selection, Inject, SelectionSettings, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { data } from '../data';
import { SampleBase } from './sample-base';

export class SelectionAPI extends SampleBase<{}, {}> {

    public selectionsettings: Object = { type: 'Multiple' };
    public filterSettings: FilterSettingsModel = {type: 'Excel'};
    private ToolbarInstance: ToolbarComponent;
    public checkboxObj: CheckBoxComponent;
    private gridInstance: GridComponent;
    public selectingEvents(e: any): void{
        if((this as any).selectionSettings.allowColumnSelection){
            e.cancel = true;
        }
    }
    public click(e: MouseEvent): void {
        let element: HTMLElement = e.target as HTMLElement;
        let options: {
            type?: { class: string, val: (mode: string) => string },
            mode?: { class: string, val: (mode: string) => string }
        } = {
                type: { class: '.e-gtype', val: (mode: string) => mode === 'Single' ? 'Multiple' : 'Single' },
                mode: { class: '.e-gmode', val: (mode: string) => mode === 'Row' ? 'Cell' : 'Row' },
            };

        if (!element.classList.contains('e-tbar-btn-text') && !element.classList.contains('e-tbar-btn')) {
            return;
        }

        element = (element.tagName === 'BUTTON' ? element.firstElementChild : element) as HTMLElement;
        let isType: boolean = element.parentElement.parentElement.classList.contains('e-gtype');
        let opt: { class: string, val: (mode: string) => string } = options[isType ? 'type' : 'mode'];
        let parent: Element = document.querySelector('.e-gridlist');
        let typeEle: Element = parent.querySelector(opt.class + ' .e-tbar-btn-text');
        let type: string = typeEle.innerHTML;
        let val: string = opt.val(type);
        typeEle.innerHTML = val;
        this.gridInstance.selectionSettings = isType ? { type: val } as SelectionSettings : { mode: val } as SelectionSettings;
        this.gridInstance.refresh();
    }
    public setColumnSelection(args: ChangeEventArgs): void {
        this.gridInstance.clearSelection();
        if (args.checked) {
            this.ToolbarInstance.enableItems(1, false);
            this.gridInstance.selectionSettings.allowColumnSelection = true;
        }
        else {
            this.ToolbarInstance.enableItems(1, true);
            this.gridInstance.selectionSettings.allowColumnSelection = false;
        }
    }
    public checkboxTemp(): any {
        return (<CheckBoxComponent label='Enable Column Selection' ref={(columnSelection) => { this.checkboxObj = columnSelection; }}
         change={this.setColumnSelection.bind(this)} />);
    }
    public template: any = this.checkboxTemp;

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='e-statustext'>Selection Type / Selection Mode</div>
                    <ToolbarComponent className="e-gridlist" ref={toolbar => this.ToolbarInstance = toolbar} onClick={this.click.bind(this)} >
                        <ItemsDirective>
                            <ItemDirective text="Multiple" cssClass='e-gtype' />
                            <ItemDirective text="Row" cssClass='e-gmode' />
                            <ItemDirective template={this.template.bind(this)} />
                        </ItemsDirective>
                    </ToolbarComponent>
                    <br />
                    <GridComponent dataSource={data} ref={grid => this.gridInstance = grid} allowSorting={true} allowFiltering={true} filterSettings={this.filterSettings} enableHover={false} allowPaging={true} pageSettings={{ pageCount: 5 }} selectionSettings={this.selectionsettings}
                    rowSelecting={this.selectingEvents} cellSelecting={this.selectingEvents}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign="Right" isPrimaryKey={true}></ColumnDirective>
                            <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' ></ColumnDirective>
                            <ColumnDirective field='OrderDate' headerText='Order Date' width='130' format='yMd' textAlign='Right'/>
                            <ColumnDirective field='Freight' headerText='Freight' width='120' format='C2' textAlign='Right'/>
                            <ColumnDirective field='ShippedDate' headerText='Shipped Date' width='130' format="yMd" textAlign="Right"></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Page, Selection, Sort, Filter]} />
                    </GridComponent>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SelectionAPI />);