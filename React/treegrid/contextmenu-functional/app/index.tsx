import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import {
  TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Edit,
  Toolbar, ContextMenu, Sort, Resize, ExcelExport, PdfExport, RowDD
} from '@syncfusion/ej2-react-treegrid';
import { ContextMenuItem } from '@syncfusion/ej2-react-grids';
import { sampleData } from '../data';
import { updateSampleSection } from './sample-base';

const TreeContextMenu = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const editSettings: any = {
    allowEditing: true,
    allowAdding: true,
    allowDeleting: true,
    mode: "Row",
  };
  const contextMenuItems: any = [
    "AutoFit",
    "AutoFitAll",
    "SortAscending",
    "SortDescending",
    "Edit",
    "Delete",
    "Save",
    "Cancel",
    "PdfExport",
    "ExcelExport",
    "CsvExport",
    "FirstPage",
    "PrevPage",
    "LastPage",
    "NextPage",
    "Indent",
    "Outdent",
  ];
  const validationRule: Object = { required: true };
  const validationRule1: Object = { date: true };
  const validationRule2: Object = { required: true, number: true };
  const editparams2: any = { params: { format: "n" } };
  const editparams: any = { params: { popupHeight: "300px" } };
  const pageSettings: Object = { pageSize: 11 };
  return (
    <div className="control-pane">
      <div className="control-section">
        <TreeGridComponent
          dataSource={sampleData}
          treeColumnIndex={1}
          childMapping="subtasks"
          height="350"
          allowPaging={true}
          editSettings={editSettings}
          pageSettings={pageSettings}
          contextMenuItems={contextMenuItems}
          allowSorting={true}
          allowExcelExport={true}
          allowPdfExport={true}
        allowResizing={true}
        >
          <ColumnsDirective>
            <ColumnDirective
              field="taskID"
              headerText="Task ID"
              width="80"
              textAlign="Right"
              validationRules={validationRule}
              isPrimaryKey={true}
            ></ColumnDirective>
            <ColumnDirective
              field="taskName"
              headerText="Task Name"
              width="180"
              validationRules={validationRule}
            ></ColumnDirective>
            <ColumnDirective
              field="startDate"
              headerText="Start Date"
              width="130"
              textAlign="Right"
              editType="datepickeredit"
              type="date"
              format="yMd"
              validationRules={validationRule1}
            />
            <ColumnDirective
              field="endDate"
              headerText="End Date"
              width="130"
              textAlign="Right"
              editType="datepickeredit"
              type="date"
              format="yMd"
              validationRules={validationRule1}
            />
            <ColumnDirective
              field="duration"
              headerText="Duration"
              width="130"
              minWidth="120"
              editType="numericedit"
              textAlign="Right"
              validationRules={validationRule2}
              edit={editparams2}
            />
            <ColumnDirective
              field="progress"
              headerText="Progress"
              width="120"
              textAlign="Right"
              editType="dropdownedit"
              edit={editparams}
            />
            <ColumnDirective
              field="priority"
              headerText="Priority"
              width="120"
            />
          </ColumnsDirective>
          <Inject
            services={[
              Page,
              Edit,
              Toolbar,
              ContextMenu,
              Sort,
              Resize,
              ExcelExport,
              PdfExport,
              RowDD,
            ]}
          />
        </TreeGridComponent>
      </div>

    </div>
  );
}
export default TreeContextMenu;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TreeContextMenu />);