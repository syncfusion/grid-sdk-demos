import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Edit,
  Toolbar, ContextMenu, Sort, Resize, ExcelExport, PdfExport, RowDD } from '@syncfusion/ej2-react-treegrid';
import { ContextMenuItem } from '@syncfusion/ej2-react-grids';
import { sampleData } from '../data';
import { SampleBase } from './sample-base';

export class TreeContextMenu extends SampleBase<{}, {}> {
  public editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Row' };
  public contextMenuItems: any= ['AutoFit', 'AutoFitAll',
        'SortAscending', 'SortDescending', 'Edit', 'Delete', 'Save',
        'Cancel', 'PdfExport', 'ExcelExport', 'CsvExport', 'FirstPage', 'PrevPage',
        'LastPage', 'NextPage','Indent', 'Outdent'];
  public validationRule: Object = { required: true};
  public validationRule1: Object = { date: true};
  public validationRule2: Object = { required: true, number: true};
  public editparams2: any = { params: { format: 'n' } };
  public editparams: any = { params: { popupHeight: '300px' } };
  public pageSettings: Object = { pageSize: 11};
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <TreeGridComponent dataSource={sampleData} allowResizing={true} treeColumnIndex={1} childMapping= 'subtasks' height='350' allowPaging={true}
            editSettings={this.editSettings} pageSettings={this.pageSettings} contextMenuItems={this.contextMenuItems} allowSorting={true}
            allowExcelExport={true} allowPdfExport={true}>
            <ColumnsDirective>
              <ColumnDirective field='taskID' headerText='Task ID' width='80' textAlign='Right' validationRules={this.validationRule}
                isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='180' validationRules={this.validationRule}></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' width='130' textAlign='Right'
                editType='datepickeredit' type='date' format='yMd' validationRules={this.validationRule1} />
              <ColumnDirective field='endDate' headerText='End Date' width='130' textAlign='Right'
                editType='datepickeredit' type='date' format='yMd' validationRules={this.validationRule1} />
              <ColumnDirective field='duration' headerText='Duration' width='130' minWidth='120' editType='numericedit' textAlign='Right'
                validationRules={this.validationRule2} edit={this.editparams2} />
              <ColumnDirective field='progress' headerText='Progress' width='120' textAlign='Right' editType='dropdownedit' 
                edit={this.editparams} />
              <ColumnDirective field='priority' headerText='Priority' width='120' />
            </ColumnsDirective>
            <Inject services={[Page, Edit, Toolbar, ContextMenu, Sort, Resize, ExcelExport, PdfExport, RowDD]}/>
          </TreeGridComponent>
        </div>

      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TreeContextMenu />);