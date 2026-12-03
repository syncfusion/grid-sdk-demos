import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, ExcelExport, PdfExport, Group, ExcelQueryCellInfoEventArgs, PdfQueryCellInfoEventArgs, Sort, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { employeeDetails } from '../data';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { updateSampleSection } from './sample-base';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { PropertyPane } from './property-pane';
function Exporting() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  const filterSettings: FilterSettingsModel = {type: 'Excel'};
  const toolbarOptions: any = ['ExcelExport', 'PdfExport', 'CsvExport'];
  let gridInstance: GridComponent;
  let checkboxObj: CheckBoxComponent;
  let flag: boolean = true;

  function dataBound() {
    if (flag) {
      gridInstance.toolbarModule.toolbar.hideItem(2, true);
      flag = false;
    }
  }

  function exportQueryCellInfo(args: ExcelQueryCellInfoEventArgs | PdfQueryCellInfoEventArgs): void {
    if (args.column.headerText === 'Employee Image') {
      if ((args as any).name === "excelQueryCellInfo") {
        args.image = { height: 75, base64: args.data["EmployeeImage"], width: 75 };
      } else {
        args.image = { base64: args.data["EmployeeImage"] };
      }
    }
    if (args.column.headerText === 'Email ID') {
      args.hyperLink = {
        target: 'mailto:' + args.data["EmailID"],
        displayText: args.data["EmailID"]
      };
    }
  }

  function onChanged(args: ChangeEventArgs): void {
    let fields: string[] = ["Employee Image", "Email ID"];
    if (args.checked) {
      gridInstance.showColumns(fields, "headerText");
      gridInstance.toolbarModule.toolbar.hideItem(2, true);
    }
    else {
      gridInstance.hideColumns(fields, "headerText");
      gridInstance.toolbarModule.toolbar.hideItem(2, false);
    }
  }

  function gridImageTemplate(props): any {
    var src = 'https://ej2.syncfusion.com/react/demos/src/grid/images/' + props.EmployeeID + '.png';
    return (<div className='image'>
      <img src={src} alt={props.EmployeeID} />
    </div>);
  }
  function gridUrlTemplate(props): any {
    var src = 'mailto:${EmailID}' + props.EmailID;
    return (<div className='url'>
      <a href={src}>{props.EmailID}</a>
    </div>);
  }

  const template1: any = gridImageTemplate;
  const template2: any = gridUrlTemplate;

  function toolbarClick(args: ClickEventArgs): void {
    switch (args.item.id) {
      case 'DefaultExport_pdfexport':
        gridInstance.pdfExport();
        break;
      case 'DefaultExport_excelexport':
        gridInstance.excelExport();
        break;
      case 'DefaultExport_csvexport':
        gridInstance.csvExport();
        break;
    }
  }
  return (
    <div className='control-pane'>
      <div className='col-lg-9 control-section'>
        <GridComponent id='DefaultExport' dataSource={employeeDetails} ref={grid => gridInstance = grid} toolbar={toolbarOptions}
          allowExcelExport={true} allowPdfExport={true} allowSorting={true} allowFiltering={true} filterSettings={filterSettings} allowGrouping={true} toolbarClick={toolbarClick.bind(this)}
          dataBound={dataBound.bind(this)} excelQueryCellInfo={exportQueryCellInfo.bind(this)} pdfQueryCellInfo={exportQueryCellInfo.bind(this)} height='350'>
          <ColumnsDirective>
            <ColumnDirective headerText='Employee Image' width='150' template={template1} textAlign='Center'></ColumnDirective>
            <ColumnDirective field='FirstName' headerText='Name' width='130' ></ColumnDirective>
            <ColumnDirective field='Title' headerText='Designation' width='180' ></ColumnDirective>
            <ColumnDirective headerText='Email ID' width='180' template={template2}></ColumnDirective>
            <ColumnDirective field='HireDate' headerText='Hire Date' width='120' format='yMd' textAlign='Right'></ColumnDirective>
            <ColumnDirective field='Address' width='180' allowGrouping={false}></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Toolbar, ExcelExport, PdfExport, Group, Sort, Filter]} />
        </GridComponent>
      </div>
      <div className='col-lg-3 property-section'>
        <PropertyPane title='Properties'>
          <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
            <tbody>
            <tr>
              <td style={{ width: '70%' }}>
                <div>Export template column </div>
              </td>
              <td style={{ width: '30%', padding: '10px 10px 10px 0px' }}>
                <CheckBoxComponent ref={(scope) => { checkboxObj = scope; }} checked={true} change={onChanged.bind(this)} aria-label="Export template column"></CheckBoxComponent>
              </td>
            </tr>
            </tbody>
          </table>
        </PropertyPane>
      </div>
    </div>
  )
}
export default Exporting;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Exporting />);