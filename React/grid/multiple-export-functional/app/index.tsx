import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, RowSelectEventArgs, Selection, Inject, PdfExport, ExcelExport, Toolbar, ExcelExportProperties, PdfExportProperties } from '@syncfusion/ej2-react-grids';
import { customerData, data } from '../data';
import { updateSampleSection } from './sample-base';

import { PropertyPane } from './property-pane';
import { CheckBoxComponent, ClickEventArgs } from '@syncfusion/ej2-react-buttons';

type carType = { CustomerID: string, CustomerName: string, ContactName: string };

function MultipleExport() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const key: any = null;
    const detail: Object = [];
    let detailGrid: GridComponent;
    let masterGrid: GridComponent;
    const toolbarOptions: any = ['ExcelExport', 'PdfExport'];
    const gridsToexport: any = ['MasterGrid', 'DetailGrid'];
    let newSheetExcelProperties: ExcelExportProperties = {
        multipleExport: { type: 'NewSheet' }
    };
    let sameSheetPdfProperties: PdfExportProperties = {
        multipleExport: { type: "AppendToPage", blankSpace: 10 }
    };
    let checkboxObj: CheckBoxComponent;
    const names: string[] = ['AROUT', 'BERGS', 'BLONP', 'CHOPS', 'ERNSH'];
    const master: Object = customerData.filter((e: carType) => names.indexOf(e.CustomerID) !== -1);;
    function rowselect(args: RowSelectEventArgs): void {
        let selRecord: carType = args.data as carType;
        let selecteMessage: any = document.getElementsByClassName('e-statustext')[0];
        let message: HTMLElement = selecteMessage.querySelector('b')
        message.textContent = selRecord.ContactName;
        detailGrid.dataSource = data.filter((record: carType) => record.CustomerName === selRecord.ContactName).slice(0, 5);
    }
    function toolbarClick(args: ClickEventArgs): void {
        if (checkboxObj.checked) {
            switch (args['item'].id) {
                case 'MasterGrid_excelexport':
                    masterGrid.excelExport({}, true);
                  break;
                case 'MasterGrid_pdfexport':
                    masterGrid.pdfExport(sameSheetPdfProperties, true);
                  break;
              }
        }
        else {
            switch (args['item'].id) {
                case 'MasterGrid_excelexport':
                    masterGrid.excelExport(newSheetExcelProperties, true);
                  break;
                case 'MasterGrid_pdfexport':
                    masterGrid.pdfExport({}, true);
                  break;
              }
        }

      }

    return (
        <div className='control-pane'>
        <div className='col-lg-9 control-section'>
        <p className="e-mastertext">Master Grid</p>
                <GridComponent id='MasterGrid' dataSource={master} selectedRowIndex={2} ref={grid => masterGrid = grid} allowExcelExport={true} allowPdfExport={true} 
                toolbar={toolbarOptions} exportGrids={gridsToexport} rowSelected={rowselect.bind(this)} toolbarClick={toolbarClick.bind(this)}>
                    <ColumnsDirective>
                        <ColumnDirective field='ContactName' headerText='Customer Name' width='150'></ColumnDirective>
                        <ColumnDirective field='CompanyName' headerText='Company Name' width='150'></ColumnDirective>
                        <ColumnDirective field='Address' headerText='Address' width='150' />
                        <ColumnDirective field='Country' headerText='Country' width='150' />
                    </ColumnsDirective>
                    <Inject services={[Selection, PdfExport, ExcelExport, Toolbar]} />
                </GridComponent>

                <div className='e-statustext'> Showing orders of Customer:  <b></b></div>

                <GridComponent id='DetailGrid' dataSource={detail} allowExcelExport={true} allowPdfExport={true} allowSelection={false} ref={grid => detailGrid = grid}>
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
                <div>Export grids in same sheet</div>
              </td>
              <td style={{ width: '30%', padding: '10px 10px 10px 0px' }}>
                <CheckBoxComponent ref={(scope) => { checkboxObj = scope; }} checked={true} aria-label="Export Grids in same sheet"></CheckBoxComponent>
              </td>
            </tr>
            </tbody>
          </table>
        </PropertyPane>
      </div>


        </div>
    )
}
export default MultipleExport;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MultipleExport />);