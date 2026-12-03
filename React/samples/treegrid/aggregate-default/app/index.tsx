import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Aggregate,
AggregatesDirective, AggregateDirective, AggregateColumnDirective, AggregateColumnsDirective, Toolbar,
PdfExport, ExcelExport } from '@syncfusion/ej2-react-treegrid';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { summaryRowData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { DialogUtility } from '@syncfusion/ej2-popups';

export class AggregateRow extends SampleBase<{}, {}> {

  public treegridObj: TreeGridComponent;
  public toolbarOptions = ['ExcelExport', 'PdfExport', 'CsvExport'];
  public QueryCellInfo = (args: any) => {
    if (args.column && args.column.footerTemplate) {
      if (args.cell.value !== null && args.cell.value !== undefined) {
        const aggregateType = args.column.footerTemplate.match(/Minimum|Maximum/);
        if (aggregateType) {
          args.value = `${aggregateType[0]}: ${args.value}`;
        }
      }
    }
  };
  public toolbarClick(args: ClickEventArgs): void {
    switch (args.item.id) {
      case this.treegridObj.grid.element.id + '_pdfexport':
        if ( this.treegridObj.enableRtl === true && this.treegridObj.locale === "ar" ) {
          let innercontent: any =
            "You need custom fonts to export Arabic characters, refer this" +
            '<a target="_blank" href="https://ej2.syncfusion.com/react/documentation/treegrid/pdf-export/#add-custom-font-for-pdf-exporting">' +
            "documentation section</a>";
          DialogUtility.alert({ content: innercontent });
        }
        else {
          this.treegridObj.pdfExport();
        }
        break;
      case this.treegridObj.grid.element.id + '_excelexport':
        this.treegridObj.excelExport();
        break;
      case this.treegridObj.grid.element.id + '_csvexport':
        this.treegridObj.csvExport();
        break;
    }
  }

  public onChange(args: ChangeEventArgs): void {
    if (args.checked) {
      this.treegridObj.aggregates[0].showChildSummary = true;
      this.treegridObj.refresh();
   } else {
      this.treegridObj.aggregates[0].showChildSummary = false;
      this.treegridObj.refresh();
  }
  }

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <div className = 'col-md-9'>
            <TreeGridComponent dataSource={summaryRowData} treeColumnIndex={0} childMapping='children' height='410' toolbar={this.toolbarOptions} toolbarClick={this.toolbarClick.bind(this)}
            allowExcelExport={true} allowPdfExport={true}
                ref={treegrid=> this.treegridObj = treegrid} excelQueryCellInfo={this.QueryCellInfo}
                pdfQueryCellInfo={this.QueryCellInfo}>
              <ColumnsDirective>
                <ColumnDirective field='FreightID' headerText='Freight ID' width='150'></ColumnDirective>
                <ColumnDirective field='FreightName' headerText='Freight Name' width='190'></ColumnDirective>
                <ColumnDirective field='TotalUnits' headerText='Total Units' width='160' textAlign='Right' />
                <ColumnDirective field='UnitWeight' headerText='Weight Per Unit' width='130' textAlign='Right' />
              </ColumnsDirective>
              <AggregatesDirective>
                <AggregateDirective>
                  <AggregateColumnsDirective>
                  <AggregateColumnDirective field='TotalUnits' columnName='TotalUnits' type='Min'
                        footerTemplate="Minimum: ${Min}"> </AggregateColumnDirective>
                  <AggregateColumnDirective field='UnitWeight' columnName='UnitWeight' type='Max'
                        footerTemplate="Maximum: ${Max}"> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                  </AggregateDirective>
            </AggregatesDirective>
            <Inject services={[Aggregate, Toolbar, ExcelExport, PdfExport]} />
          </TreeGridComponent>
        </div>
        <div className='col-md-3 property-section'>
          <PropertyPane title='Properties'>
              <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                <tbody>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '60%' }}>
                      <div>
                        Show Child Summary
                      </div>
                    </td>
                    <td style={{ width: '60%' }}>
                      <div>
                        <CheckBoxComponent checked={true} change={this.onChange.bind(this)} ></CheckBoxComponent>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
          </PropertyPane>
        </div>
      </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AggregateRow />);