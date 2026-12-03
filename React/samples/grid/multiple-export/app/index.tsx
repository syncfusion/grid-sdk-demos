import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, RowSelectEventArgs, Selection, Inject, PdfExport, ExcelExport, Toolbar, ExcelExportProperties, PdfExportProperties } from '@syncfusion/ej2-react-grids';
import { customerData, data } from '../data';
import { SampleBase } from './sample-base';

import { PropertyPane } from './property-pane';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';

type carType = { CustomerID: string, CustomerName: string, ContactName: string };

export class MultipleExport extends SampleBase<{}, {}> {

    public key: any = null;
    public detail: Object = [];
    public detailGrid: GridComponent;
    public masterGrid: GridComponent;
    public checkboxObj: CheckBoxComponent;
    public toolbarOptions: any = ['ExcelExport', 'PdfExport'];
    public exportGrids: any = ['MasterGrid', 'DetailGrid'];
    public newSheetExcelProperties: ExcelExportProperties = {
        multipleExport: { type: 'NewSheet' }
    };
    public sameSheetPdfProperties: PdfExportProperties = {
        multipleExport: { type: "AppendToPage", blankSpace: 10 }
    };
    public names: string[] = ['AROUT', 'BERGS', 'BLONP', 'CHOPS', 'ERNSH'];
    public master: Object = customerData.filter((e: carType) => this.names.indexOf(e.CustomerID) !== -1);;
    public rowselect(args: RowSelectEventArgs): void {
        let selRecord: carType = args.data as carType;
        let selecteMessage: any = document.getElementsByClassName('e-statustext')[0];
        let message: HTMLElement = selecteMessage.querySelector('b')
        message.textContent = selRecord.ContactName;
        this.detailGrid.dataSource = data.filter((record: carType) => record.CustomerName === selRecord.ContactName).slice(0, 5);
    }
    public toolbarClick(args: ClickEventArgs): void {
        if (this.checkboxObj.checked) {
            switch (args.item.id) {
                case 'MasterGrid_excelexport':
                    this.masterGrid.excelExport({}, true);
                    break;
                case 'MasterGrid_pdfexport':
                    this.masterGrid.pdfExport(this.sameSheetPdfProperties, true);
                    break;
            }
        }
        else {
            switch (args.item.id) {
                case 'MasterGrid_excelexport':
                    this.masterGrid.excelExport(this.newSheetExcelProperties, true);
                    break;
                case 'MasterGrid_pdfexport':
                    this.masterGrid.pdfExport({}, true);
                    break;
            }
        }
    }
    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-9 control-section'>
                <p className="e-mastertext">Master Grid</p>
                    <GridComponent id='MasterGrid' ref={grid => this.masterGrid = grid} dataSource={this.master} selectedRowIndex={2} allowExcelExport={true} allowPdfExport={true} toolbar={this.toolbarOptions}
                        exportGrids={this.exportGrids} rowSelected={this.rowselect.bind(this)} toolbarClick={this.toolbarClick.bind(this)}>
                        <ColumnsDirective>
                            <ColumnDirective field='ContactName' headerText='Customer Name' width='150'></ColumnDirective>
                            <ColumnDirective field='CompanyName' headerText='Company Name' width='150'></ColumnDirective>
                            <ColumnDirective field='Address' headerText='Address' width='150' />
                            <ColumnDirective field='Country' headerText='Country' width='150' />
                        </ColumnsDirective>
                        <Inject services={[Selection, PdfExport, ExcelExport, Toolbar]} />
                    </GridComponent>

                    <div className='e-statustext'> Showing orders of Customer:  <b></b></div>

                    <GridComponent id='DetailGrid' dataSource={this.detail} allowSelection={false} allowExcelExport={true} allowPdfExport={true} ref={grid => this.detailGrid = grid}>
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='150' textAlign='Right' ></ColumnDirective>
                            <ColumnDirective field='Freight' headerText='Freight' width='150' format='C2' textAlign='Right' />
                            <ColumnDirective field='ShipName' headerText='Ship Name' width='150'></ColumnDirective>
                            <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[PdfExport, ExcelExport, Toolbar]} />
                    </GridComponent>
                </div>
                <div className='col-lg-3 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                            <tr>
                                <td style={{ width: '70%' }}>
                                    <div>Export Grids in same sheet</div>
                                </td>
                                <td style={{ width: '30%', padding: '10px 10px 10px 0px' }}>
                                    <CheckBoxComponent ref={(scope) => { this.checkboxObj = scope; }} checked={true} aria-label="Export Grids in same sheet"></CheckBoxComponent>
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
root.render(<MultipleExport />);