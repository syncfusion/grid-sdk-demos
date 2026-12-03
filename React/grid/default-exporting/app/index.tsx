import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Toolbar, ExcelExport, PdfExport, Group, ExcelQueryCellInfoEventArgs, PdfQueryCellInfoEventArgs, Sort, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { employeeDetails } from '../data';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { SampleBase } from './sample-base';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { PropertyPane } from './property-pane';
export class Exporting extends SampleBase<{}, {}> {
  public filterSettings: FilterSettingsModel = {type: 'Excel'};
  public toolbarOptions: any = ['ExcelExport', 'PdfExport', 'CsvExport'];
  private gridInstance: GridComponent;
  public checkboxObj: CheckBoxComponent;
  public flag: boolean = true;

  public dataBound() {
    if (this.flag) {
      this.gridInstance.toolbarModule.toolbar.hideItem(2, true);
      this.flag = false;
    }
   }

  public exportQueryCellInfo(args: ExcelQueryCellInfoEventArgs | PdfQueryCellInfoEventArgs): void {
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

  public onChanged(args: ChangeEventArgs): void {
    let fields: string[] = ["Employee Image", "Email ID"];
    if (args.checked) {
      this.gridInstance.showColumns(fields, "headerText");
      this.gridInstance.toolbarModule.toolbar.hideItem(2, true);
    }
    else {
      this.gridInstance.hideColumns(fields, "headerText");
      this.gridInstance.toolbarModule.toolbar.hideItem(2, false);
    }
  }

   public gridImageTemplate(props): any {
    var src = 'https://ej2.syncfusion.com/react/demos/src/grid/images/' + props.EmployeeID + '.png';
    return (<div className='image'>
        <img src={src} alt={props.EmployeeID} />
    </div>);
}
  public gridUrlTemplate(props): any {
    var src = 'mailto:${EmailID}' + props.EmailID;
    return (<div className='url'>
      <a href={src}>{props.EmailID}</a>
    </div>);
  }

public template1: any = this.gridImageTemplate;
public template2: any = this.gridUrlTemplate;

  public toolbarClick(args: ClickEventArgs): void {
    switch (args.item.id) {
      case 'DefaultExport_pdfexport':
        this.gridInstance.pdfExport();
        break;
      case 'DefaultExport_excelexport':
        this.gridInstance.excelExport();
        break;
      case 'DefaultExport_csvexport':
        this.gridInstance.csvExport();
        break;
    }
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='col-lg-9 control-section'>
          <GridComponent id='DefaultExport' dataSource={employeeDetails} ref={ grid => this.gridInstance = grid} toolbar={this.toolbarOptions}
          allowExcelExport={true} allowSorting={true} allowFiltering={true} filterSettings={this.filterSettings} allowPdfExport={true} allowGrouping={true} toolbarClick={this.toolbarClick.bind(this)}
           dataBound={this.dataBound.bind(this)} excelQueryCellInfo={this.exportQueryCellInfo.bind(this)} pdfQueryCellInfo={this.exportQueryCellInfo.bind(this)} height='350'>
            <ColumnsDirective>
              <ColumnDirective headerText='Employee Image' width='150' template={this.template1} textAlign='Center'></ColumnDirective>
              <ColumnDirective field='FirstName' headerText='Name' width='130' ></ColumnDirective>
              <ColumnDirective field='Title' headerText='Designation' width='180' ></ColumnDirective>
              <ColumnDirective headerText='Email ID' width='180' template={this.template2}></ColumnDirective>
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
                                    <CheckBoxComponent ref={(scope) => { this.checkboxObj = scope; }} checked={true} change={this.onChanged.bind(this)} aria-label="Export template column"></CheckBoxComponent>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
        </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Exporting />);