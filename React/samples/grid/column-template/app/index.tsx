import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Sort, Inject, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { employeeDetail } from '../data';
import { SampleBase } from './sample-base';

import { ChipListComponent } from '@syncfusion/ej2-react-buttons';
import { createElement } from '@syncfusion/ej2-base';
import { MultiSelect } from '@syncfusion/ej2-dropdowns';

export class ColumnTemplate extends SampleBase<{}, {}> {

    public gridTemplate(props): any {
        var src = 'https://ej2.syncfusion.com/react/demos/src/grid/images/' + props.EmployeeID.replace('Emp100', '') + '.png';
        return (<div className='image'>
            <img src={src} alt={props.EmployeeID} />
        </div>);
    }

    public locationTemplate(props): any {
        return (<div >
            <span className="e-location e-icons"></span>{props.Location}
          </div>)
    }

    public statusTemplate(props): any {
        return(<div>{props.EmployeeAvailability === "Available" ? 
            <div id="status" className="statuscolor e-availablecolor">
              <span className="statustxt e-availablecolor">{props.EmployeeAvailability}</span>
            </div> : 
            <div id="status" className="statuscolor e-nonavailablecolor">
              <span className="statustxt e-nonavailablecolor">{props.EmployeeAvailability}</span>
            </div>}</div>);
    }

    public assetTemplate(props):any {
        return (
            <div>
                <ChipListComponent id='chip' className={"grid-asset-kit"} chips={props.AssetKit.split(',')}></ChipListComponent>
            </div>
          )
    }

    public mailIDTemplate(props):any {
        var src = 'mailto:${MailID}' + props.MailID;
        return (
            <div>
                <a href={src}>{props.MailID}</a>
            </div>
          )
    }

    public template: any = this.gridTemplate;

    public filterSettings: FilterSettingsModel = {
        type: 'CheckBox',
        operators: {
            stringOperator: [
                { value: 'contains', text: 'Contains' },
                { value: 'doesnotcontain', text: 'Does Not Contains' },
            ],
        },
    };

    public gridInstance;
    public dropInstance;
    public filter = {
        type: 'Menu',
        ui: {
            create: (args) => {
                const flValInput = createElement('input', {
                    className: 'flm-input',
                });
                args.target.appendChild(flValInput);
                let dropdownData = [
                    'Phone',
                    'Mouse',
                    'Laptop',
                    'Keyboard',
                    'Headset',
                    'Tablet',
                    'Projector',
                    'Printer',
                    'Calculator',
                ];
                this.dropInstance = new MultiSelect({
                    dataSource: dropdownData,
                    placeholder: 'Select a value',
                    popupHeight: '200px',
                    allowFiltering: true,
                    mode: 'Box',
                });
                this.dropInstance.appendTo(flValInput);
            },
            write: (args) => {
                if (args.filteredValue && args.filteredValue.length > 0) {
                    this.dropInstance.value = args.filteredValue.split(', ');
                }
            },
            read: (args) => {
                this.gridInstance.removeFilteredColsByField(args.column.field);
                if (this.dropInstance?.value.length) {
                    args.fltrObj.filterByColumn(
                        args.column.field,
                        args.operator,
                        this.dropInstance?.value.sort().join(', ')
                    );
                }
            },
        },
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent ref={(grid) => (this.gridInstance = grid)} dataSource={employeeDetail} width='auto' height='359' allowSorting={true} allowFiltering={true} filterSettings={this.filterSettings}>
                        <ColumnsDirective>
                            <ColumnDirective headerText='Image' width='180' template={this.template} textAlign='Center' />
                            <ColumnDirective field='EmployeeID' headerText='ID' width='160'/>
                            <ColumnDirective field='Name' headerText='Name' width='120' />
                            <ColumnDirective field='MailID' headerText='Email ID' width='150' template={this.mailIDTemplate}/>
                            <ColumnDirective field='DateOfJoining' headerText='Date Joined' width='170' textAlign='Right' format='yMd' type='date'/>
                            <ColumnDirective field='Designation' headerText='Designation' width='160'/>
                            <ColumnDirective field='Team' headerText='Team(s)' width='160'/>
                            <ColumnDirective field='ReportTo' headerText='Reporter' width='120'/>
                            <ColumnDirective field='EmployeeAvailability' headerText='Availability' width='200' template={this.statusTemplate}/>
                            <ColumnDirective field='YearOfExperience' headerText='Experience' width='180'/>
                            <ColumnDirective field='AssetKit' headerText='Asset Kit' width='180' template={this.assetTemplate} filter={this.filter}/>
                            <ColumnDirective field='AssetKitDistribution' headerText='Assigned Date' width='170' format='yMd' textAlign='Right' type='date'/>
                            <ColumnDirective field='Location' headerText='Location' width='150'template={this.locationTemplate}/>
                            <ColumnDirective field='PhoneNumber' headerText='Contact No' width='150' textAlign='Right'/>
                        </ColumnsDirective>
                        <Inject services={[Sort, Filter]} />
                    </GridComponent>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ColumnTemplate />);