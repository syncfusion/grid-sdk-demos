import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ToolbarComponent, ItemsDirective, ItemDirective } from '@syncfusion/ej2-react-navigations';
import { GridComponent, ColumnsDirective, ColumnDirective, Sort, Page, Selection, Inject, SelectionSettings, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { data } from '../data';
import { updateSampleSection } from './sample-base';

function SelectionAPI() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const selectionsettings: Object = { type: 'Multiple' };
    const filterSettings: FilterSettingsModel = {type: 'Excel'};
    let ToolbarInstance: ToolbarComponent;
    let checkboxObj: CheckBoxComponent;
    let gridInstance: GridComponent;
    function selectingEvents(e: any): void {
        if ((this as any).selectionSettings.allowColumnSelection) {
            e.cancel = true;
        }
    }
    function click(e: MouseEvent): void {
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
        gridInstance.selectionSettings = isType ? { type: val } as SelectionSettings : { mode: val } as SelectionSettings;
        gridInstance.refresh();
    }
    function setColumnSelection(args: ChangeEventArgs): void {
        gridInstance.clearSelection();
        if (args.checked) {
            ToolbarInstance.enableItems(1, false);
            gridInstance.selectionSettings.allowColumnSelection = true;
        }
        else {
            ToolbarInstance.enableItems(1, true);
            gridInstance.selectionSettings.allowColumnSelection = false;
        }
    }
    function checkboxTemp(): any {
        return (<CheckBoxComponent label='Enable Column Selection' ref={(columnSelection) => { checkboxObj = columnSelection; }}
            change={setColumnSelection.bind(this)} />);
    }
    const template: any = checkboxTemp;

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='e-statustext'>Selection Type / Selection Mode</div>
                <ToolbarComponent className="e-gridlist" ref={toolbar => ToolbarInstance = toolbar} onClick={click.bind(this)} >
                    <ItemsDirective>
                        <ItemDirective text="Multiple" cssClass='e-gtype' />
                        <ItemDirective text="Row" cssClass='e-gmode' />
                        <ItemDirective template={template.bind(this)} />
                    </ItemsDirective>
                </ToolbarComponent>
                <br />
                <GridComponent dataSource={data} ref={grid => gridInstance = grid} enableHover={false} allowSorting={true} allowFiltering={true} filterSettings={filterSettings} allowPaging={true} pageSettings={{ pageCount: 5 }} selectionSettings={selectionsettings}
                    rowSelecting={selectingEvents} cellSelecting={selectingEvents}>
                    <ColumnsDirective>
                        <ColumnDirective field='OrderID' headerText='Order ID' width='120' textAlign="Right" isPrimaryKey={true}></ColumnDirective>
                        <ColumnDirective field='CustomerName' headerText='Customer Name' width='150'></ColumnDirective>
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
export default SelectionAPI;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SelectionAPI />);