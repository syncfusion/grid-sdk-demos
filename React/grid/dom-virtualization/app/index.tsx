import { createRoot } from 'react-dom/client';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
    GridComponent, ColumnsDirective, ColumnDirective,
    Filter, Inject,
    VirtualScroll, DomVirtualization, Sort,
} from '@syncfusion/ej2-react-grids';

import { SampleBase } from './sample-base';
import { Query, DataManager, UrlAdaptor } from '@syncfusion/ej2-data';


function statusTemplate(props: any): any {
    return (
        <div>
            {props.Status === "Active" ?
                <div className="statustemp e-activecolor">
                    <span className="statustxt e-activecolor">{props.Status}</span>
                </div>
                :
                <div className="statustemp e-inactivecolor">
                    <span className="statustxt e-inactivecolor">{props.Status}</span>
                </div>}
        </div>
    );
}

function empTemplate(props: any): any {
    return (
        <div>
            <div className="empimg">
                <span className={`e-userimg ${props.EmployeeImg === 'usermale' ? 'sf-icon-Male' : 'sf-icon-FeMale'}`} />
            </div>
            <span id="Emptext">{props.Employees}</span>
        </div>
    );
}


export class DOMVirtualGrid extends SampleBase<{}, {}> {

    public gridInstance: GridComponent;
    public isDataChanged = true;
    public stTime: any;
    public hostUrl: string = 'https://services.syncfusion.com/react/production/';
    public data: DataManager = new DataManager({
        url: this.hostUrl + 'api/UrlDataSource',
        adaptor: new UrlAdaptor()
    });

    public query: Query = new Query().addParams('dataCount', '100000');

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <GridComponent
                        id="DOMVirtualGrid"
                        dataSource={this.data}
                        query={this.query}
                        height="400"
                        rowHeight={40}
                        enableVirtualization={true}
                        enableDomVirtualization={true}
                        domVirtualizationSettings={{ rowBuffer: 10 }}
                        allowFiltering={true}
                        allowSorting={true}
                        allowSelection={true}
                        clipMode='EllipsisWithTooltip'
                        filterSettings={{ type: 'CheckBox' }}
                        ref={(g) => this.gridInstance = g}
                    >
                        <ColumnsDirective>
                            <ColumnDirective field='EmployeeID' headerText='Employee ID' width='150' isPrimaryKey={true} textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Employees' headerText='Employee Name' width='260' template={empTemplate}></ColumnDirective>
                            <ColumnDirective field='Designation' headerText='Designation' width='170'></ColumnDirective>
                            <ColumnDirective field='Status' headerText='Status' width='150' template={statusTemplate}></ColumnDirective>
                            <ColumnDirective field='CurrentSalary' headerText='Current Salary' width='160' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Location' headerText='Location' width='160'></ColumnDirective>
                            <ColumnDirective field='Address' headerText='Address' width='240'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Filter, VirtualScroll, DomVirtualization, Sort]} />

                    </GridComponent>
                </div>
            </div>

        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<DOMVirtualGrid />);