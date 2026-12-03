import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Resize, Sort, Toolbar, ToolbarItems, ColumnChooser, FilterSettingsModel, EditSettingsModel, Filter, Edit, ColumnChooserSettingsModel, Column } from '@syncfusion/ej2-react-grids';
import { stackedHeaderData } from '../data';
import { SampleBase } from './sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TreeView, TreeViewComponent } from '@syncfusion/ej2-react-navigations';
import { RatingComponent } from '@syncfusion/ej2-react-inputs';


export class StackedHeader extends SampleBase<{}, {}> {
    public HeaderTemplate(): any {
        return (
            <div>
                <span className="e-icons e-columns" id="column-chooser-icon"></span> 
                <span id="column-chooser-text">Column Options</span>
            </div>
        );
    }
        
    public Template(props: any,): any {
        const parentNodes = [
            { id: 1, name: 'Order Details', hasChild: true, expanded: true },
            { id: 2, name: 'Shipping Details', hasChild: true, expanded: true },
            { id: 3, name: 'Delivery Status', hasChild: true, expanded: true },
        ];
        let treeData: { [key: string]: Object }[]= []; 
        
        if (props.columns && props.columns.length) {
            treeData = props.columns.map((column: Column) => {
                let parentId: any;
                switch (column.field) {
                    case 'OrderID':
                    case 'OrderDate':
                        parentId = 1;
                        break;
                    case 'ShipCountry':
                    case 'Freight':
                        parentId = 2;
                        break;
                    case 'Status':
                    case 'Feedback':
                        parentId = 3;
                        break;
                    default :
                        break;
                }
                return {
                    id: column.uid,
                    name: column.headerText,
                    pid: parentId,
                    isChecked: column.visible
                };
            });
            const uniquePids: string[] = [];
            treeData.forEach((item: any) => {
                if (!uniquePids.includes(item.pid)) {
                    uniquePids.push(item.pid);
                }
            });
            const filteredParents = parentNodes.filter((parent: any) => uniquePids.includes(parent.id));
            treeData.push(...filteredParents);
        } else {
            treeData = [];
        }
    
        const fields = { dataSource: treeData, id: 'id', parentID: 'pid', text: 'name', hasChildren: 'hasChild' };
        const enableRTL = this.gridInstance && this.gridInstance.enableRtl ? true : false;

        React.useEffect (() => {
            if (this.treeObj) {
                this.treeObj.setProperties({fields});
            }
        },[props.columns]);
                
        return (
            <div>
                { props.columns && props.columns.length ? (<TreeViewComponent fields={fields} cssClass="no-border" enableRtl={enableRTL} showCheckBox={true} nodeClicked={this.nodeCheck.bind(this)} keyPress={this.nodeCheck.bind(this)}  ref={(treeview) => { this.treeObj = treeview; }} />) : (<div className="no-record-text">No Matches Found</div>)}
            </div>
        );
    }

    public FooterTemplate(): any {
        return (
            <div id="columnChooserFooter">
                <ButtonComponent onClick={this.columnChooserSubmit.bind(this)}>Apply</ButtonComponent>
                <ButtonComponent onClick={this.columnChooserClose.bind(this)}>Close</ButtonComponent>
            </div>
        );
    }

    public nodeCheck(args: any): void {
        let checkedNode: any = [args.node];
        if (args.event.target.classList.contains('e-fullrow') || args.event.key == "Enter") {
            let getNodeDetails: any = this.treeObj.getNode(args.node);
            if (getNodeDetails.isChecked == 'true') {
                this.treeObj.uncheckAll(checkedNode);
            } else {
                this.treeObj.checkAll(checkedNode);
            }
        }
    }

    public queryCellInfo(args: any) {
        if (args.column.field === 'Status') {
            if (args.data['Status'] === 'Delivered') {
                args.cell.classList.remove('e-inprogress');
                args.cell.classList.add('e-delivered');
            } else {
                args.cell.classList.remove('e-delivered');
                args.cell.classList.add('e-inprogress');
            }
        }
    }

    public feedbackTemplate(props: any) {
        return (
        <div>
            <RatingComponent
            value={props.Feedback}
            cssClass={'custom-rating'}
            readOnly={true}
            />
        </div>
        );
    }
    
    public locationtemplate(props: any) {
        return (
        <div className="Mapimage">
            <img
            src="https://ej2.syncfusion.com/react/demos/src/grid/images/Map.png"
            className="e-image"
            alt=""
            />{' '}
            <span> </span>
            <span id="locationtext">{props.ShipCountry}</span>
        </div>
        );
    }

    public columnChooserClose() {
        (this.gridInstance.columnChooserModule as any).hideDialog();
    }

    public columnChooserSubmit() {
        const checkedElements: any = [];
        const uncheckedElements: any = [];
        var showColumns: any = this.gridInstance.getVisibleColumns().filter(function (column) { return (column.showInColumnChooser === true); });
        showColumns = showColumns.map(function (col: any) { return col.headerText; });
        const treeItems = document.querySelectorAll('.e-list-item');
    
        treeItems.forEach(item => {
            const itemDetails = this.treeObj.getNode(item);
            if (!itemDetails.hasChildren) {
            if (item.getAttribute('aria-checked') === 'true') {
                checkedElements.push(itemDetails.text);
            } else {
                uncheckedElements.push(itemDetails.text);
            }
            }
        });
        showColumns = showColumns.filter((col: any) => !uncheckedElements.includes(col));
        checkedElements.forEach(item => {
        if (!showColumns.includes(item)) {
            showColumns.push(item);
        }
        });
        var columnsToUpdate: any = { visibleColumns: showColumns, hiddenColumns: uncheckedElements };
        this.gridInstance.columnChooserModule.changeColumnVisibility(columnsToUpdate);
    }

    public treeObj: TreeView;
    public treeData: { [key: string]: Object }[]= []; 
    public gridInstance: GridComponent;
    public filterSettings: FilterSettingsModel = {type: 'Excel'};
    public toolbar: ToolbarItems[] = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'];
    public editSettings: EditSettingsModel = { allowEditing: true, allowAdding: true, allowDeleting: true };
    public customeridRule: Object = { required: true, minLength: 5};
    public orderidRules: Object = { required: true, number: true };
    public freightRules: Object = { required: true, min: 0 };
    public columnChooserSettings: ColumnChooserSettingsModel = { template: this.Template.bind(this), headerTemplate: this.HeaderTemplate.bind(this), footerTemplate: this.FooterTemplate.bind(this) }
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent dataSource={stackedHeaderData} ref={(grid) => { this.gridInstance = grid }} allowPaging={true} allowResizing={true} enableHover={false} clipMode="EllipsisWithTooltip" allowSorting={true} allowMultiSorting={true} editSettings={this.editSettings} allowFiltering={true} filterSettings={this.filterSettings} toolbar={this.toolbar} showColumnChooser={true} queryCellInfo={this.queryCellInfo.bind(this)} columnChooserSettings={this.columnChooserSettings}>
                    <ColumnsDirective>
                        <ColumnDirective field='CustomerID' headerText='Customer ID' width='160' minWidth='115' textAlign='Right' validationRules={this.orderidRules} isPrimaryKey={true} showInColumnChooser={false}></ColumnDirective>
                        <ColumnDirective field='CustomerName' headerText='Name' width='150' minWidth='120'></ColumnDirective>
                        <ColumnDirective columns={
                            [
                                { field: 'OrderID', headerText: 'ID', textAlign: 'Right', width: 90, minWidth: 90 },
                                { field: 'OrderDate', headerText: 'Date', textAlign: 'Right', width: 110, minWidth: 105, format: 'yMd', editType: 'datepickeredit' }
                            ]}
                            headerText='Order Details'
                            textAlign='Center'/>
                        <ColumnDirective columns={
                            [
                                { field: 'ShipCountry', headerText: 'Country', textAlign: 'Left', width: 150, minWidth: 120, editType: 'dropdownedit', template: this.locationtemplate.bind(this), validationRules: { required: true } },
                                { field: 'Freight', headerText: 'Charges', textAlign: 'Right', width: 130, minWidth: 115, format: 'C2', editType: 'numericedit', validationRules: { required: true, number: true } },
                            ]}
                            headerText='Shipping Details'
                            textAlign='Center'/>
                        <ColumnDirective columns={
                            [
                                { field: 'Status', headerText: 'Status', textAlign: 'Center', width: 150, minWidth: 120, editType: 'dropdownedit', validationRules: { required: true, } },
                                { field: 'Feedback', headerText: 'Feedback', allowResizing: false, textAlign: 'Center', width: 130, minWidth: 115, template: this.feedbackTemplate.bind(this), editType: 'numericedit', validationRules: { required: true, min: 0, max: 5 },}
                            ]}
                            headerText='Delivery Status'
                            textAlign='Center'/>
                    </ColumnsDirective>
                    <Inject services={[Page, Resize, Sort, Toolbar, Filter, Edit, ColumnChooser]} />
                    </GridComponent>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<StackedHeader />);