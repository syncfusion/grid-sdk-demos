import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { Internationalization } from '@syncfusion/ej2-base';
import { GridComponent, ColumnsDirective, ColumnDirective, DetailRow, ExportDetailTemplateEventArgs, ExcelExport, Inject, PdfExport, Toolbar, Sort, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { employeeData } from '../data';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';
import { SampleBase } from './sample-base';


let instance: Internationalization = new Internationalization();

interface DateFormat extends Window {
    format?: Function;
}

export class DetailTemplateExport extends SampleBase<{}, {}> {
    public filterSettings: FilterSettingsModel = {type: 'Excel'};
    public toolbarOptions: any = ['ExcelExport', 'PdfExport'];
    private gridInstance: GridComponent;

    public format = (value: Date) => {
        return instance.formatDate(value, { skeleton: 'yMd', type: 'date' });
    }

    public gridTemplate(props): any {
        var src = 'https://ej2.syncfusion.com/react/demos/src/grid/images/' + props.EmployeeID + '.png';
        return (<table className="detailtable" style={{ width: "100%" }} >
            <colgroup>
                <col style={{ width: "35%" }} />
                <col style={{ width: "35%" }} />
                <col style={{ width: "30%" }} />
            </colgroup>
            <tbody>
                <tr>
                    <td rowSpan={4} className='images'>
                        <img className='photo' src={src} alt={props.EmployeeID} />
                    </td>
                    <td>
                        <span style={{ fontWeight: 500 }}>First Name: </span> {props.FirstName}
                    </td>
                    <td>
                        <span style={{ fontWeight: 500 }}>Postal Code: </span> {props.PostalCode}
                    </td>
                </tr>
                <tr>
                    <td>
                        <span style={{ fontWeight: 500 }}>Last Name: </span> {props.LastName}
                    </td>
                    <td>
                        <span style={{ fontWeight: 500 }}>City: </span> {props.City}
                    </td>
                </tr>
                <tr>
                    <td>
                        <span style={{ fontWeight: 500 }}>Title: </span> {props.Title}
                    </td>
                    <td>
                        <span style={{ fontWeight: 500 }}>Phone: </span> {props.HomePhone}
                    </td>
                </tr>
                <tr>
                    <td>
                        <span style={{ fontWeight: 500 }}>Address: </span> {props.Address}
                    </td>
                    <td>
                        <span style={{ fontWeight: 500 }}>HireDate: </span> {this.format(props.HireDate)}
                    </td>
                </tr>
            </tbody>
        </table>
        );
    }

    public template: any = this.gridTemplate;

    public toolbarClick(args: ClickEventArgs): void {
        switch (args.item.id) {
            case 'DetailTemplateExport_pdfexport':
                this.gridInstance.pdfExport({ hierarchyExportMode: 'All' });
                break;
            case 'DetailTemplateExport_excelexport':
                this.gridInstance.excelExport({ hierarchyExportMode: 'All' });
                break;
        }
    }

    public exportDetailTemplate(args: ExportDetailTemplateEventArgs): void {
        args.value = {
            columnCount: 3,
            rows: [
                {
                    cells: [
                        {
                            index: 0, rowSpan: 4, image: args.action === 'excelexport' ? {
                                base64: args.parentRow.data['EmployeeImage'],
                                height: 80, width: 80
                            } : { base64: args.parentRow.data['EmployeeImage'], width: 80 }
                        },
                        { index: 1, value: 'First Name: ' + args.parentRow.data['FirstName'] },
                        { index: 2, value: 'Postal Code: ' + args.parentRow.data['PostalCode'] }
                    ]
                },
                {
                    cells: [
                        { index: 1, value: 'Last Name: ' + args.parentRow.data['LastName'] },
                        { index: 2, value: 'City: ' + args.parentRow.data['City'] }
                    ]
                },
                {
                    cells: [
                        { index: 1, value: 'Title: ' + args.parentRow.data['Title'] },
                        { index: 2, value: 'Phone: ' + args.parentRow.data['HomePhone'] }
                    ]
                },
                {
                    cells: [
                        { index: 1, value: 'Address: ' + args.parentRow.data['Address'] },
                        { index: 2, value: 'HireDate: ' + this.format(args.parentRow.data['HireDate']) }
                    ]
                }
            ]
        };
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent id='DetailTemplateExport' dataSource={employeeData} ref={grid => this.gridInstance = grid} toolbar={this.toolbarOptions}
                        allowExcelExport={true} allowSorting={true} allowFiltering={true} filterSettings={this.filterSettings} allowPdfExport={true} toolbarClick={this.toolbarClick.bind(this)}
                        detailTemplate={this.template.bind(this)} exportDetailTemplate={this.exportDetailTemplate.bind(this)} width='auto'>
                        <ColumnsDirective>
                            <ColumnDirective field='FirstName' headerText='First Name' width='110' />
                            <ColumnDirective field='LastName' headerText='Last Name' width='110' />
                            <ColumnDirective field='Title' headerText='Name' width='240' />
                            <ColumnDirective field='Country' headerText='Country' width='180' />
                        </ColumnsDirective>
                        <Inject services={[DetailRow, ExcelExport, PdfExport, Toolbar, Sort, Filter]} />
                    </GridComponent>
                </div>

            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DetailTemplateExport />);