import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, InfiniteScroll, VirtualScroll, AggregatesDirective,
  AggregateDirective, AggregateColumnsDirective, AggregateColumnDirective, Sort, Filter, Aggregate, 
  LoadEventArgs} from '@syncfusion/ej2-react-grids';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from './sample-base';
import { createSalesDataSource, salesDataSource } from '../data';

// custom code end
export class InfiniteScrolling extends SampleBase<{}, { isLoaded: boolean }> {
    constructor(props: any) {
        super(props);
        this.state = { isLoaded: false };
    }
    public grid: GridComponent;
    public data: Object[] =[];
    public onclick() {
        if (!this.data.length) {
            createSalesDataSource();
            this.grid.dataSource = this.data = salesDataSource;
            this.setState({ isLoaded: true });
        }
    }

    public load(args: LoadEventArgs) {
        if (args) {
            args.enableSeamlessScrolling = true;
        }
    }

    render() {
        const SAMPLE_CSS = `
        .image {
            position: absolute;
            background-repeat: no-repeat;
            background-image: url('https://ej2.syncfusion.com/react/demos/src/grid/images/spinner.gif');
            background-position: center;
            width: 16px;
            height: 28px;
        }

        .e-bigger .image {
            height: 36px;
        }
        
        #popup {
            position: absolute;
            background-color: transparent;
            display: none;
            z-index: 100;
        }
        .div-button{
            margin: 5px 5px 5px 0;
        }`;
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <style>
                        {SAMPLE_CSS}
                    </style>
                    <div className='div-button'>
                        <ButtonComponent cssClass={'e-info'} onClick={this.onclick.bind(this)} disabled={this.state.isLoaded}>Load 100K Data</ButtonComponent>
                        <span id="popup">
                            <span id="gif" className="image"></span>
                        </span>
                    </div>
                    <GridComponent id="InfiniteScroll" dataSource={[]} enableInfiniteScrolling={true} enableColumnVirtualization={true} height={400} pageSettings={{ pageSize: 50 }} infiniteScrollSettings={{initialBlocks: 1, enableCache: true}}
                        ref={g => this.grid = g} allowSorting={true} allowFiltering={true} filterSettings={{ type: 'CheckBox', enableInfiniteScrolling: true}} load={this.load.bind(this)} clipMode='EllipsisWithTooltip' rowHeight={40} footerRowHeight={40}>
                        <ColumnsDirective>
                            <ColumnDirective field='ProductId' headerText='Product ID' isPrimaryKey={true} width='130' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='ProductName' headerText='Product Name' width='200'></ColumnDirective>
                            <ColumnDirective field='GrossAmount' headerText='Gross Amount' width='180' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='NetAmount' headerText='Net Amount' width='180' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='ProfitMargin' headerText='Profit (%)' width='180'></ColumnDirective>
                            <ColumnDirective field='AchievementPercent' headerText='Achievement (%)' width='190'></ColumnDirective>
                            <ColumnDirective field='SalesQty' headerText='Sales Quantity' width='150' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='UnitPrice' headerText='Price' width='120' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Month' headerText='Month' width='120'></ColumnDirective>
                            <ColumnDirective field='Category' headerText='Category' width='130'></ColumnDirective>
                            <ColumnDirective field='SubCategory' headerText='Sub Category' width='150' visible={false}></ColumnDirective>
                            <ColumnDirective field='Brand' headerText='Brand' width='120'></ColumnDirective>
                            <ColumnDirective field='City' headerText='City' width='130'></ColumnDirective>
                            <ColumnDirective field='State' headerText='State' width='120'></ColumnDirective>
                            <ColumnDirective field='Country' headerText='Country' width='160'></ColumnDirective>
                            <ColumnDirective field='Region' headerText='Region' width='120'></ColumnDirective>
                            <ColumnDirective field='Discount' headerText='Discount (%)' width='140' textAlign='Right' format='N0'></ColumnDirective>
                            <ColumnDirective field='Tax' headerText='Tax (%)' width='120' textAlign='Right' format='N2'></ColumnDirective>
                            <ColumnDirective field='ShippingCost' headerText='Shipping Cost' width='150' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Profit' headerText='Profit' width='160' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Target' headerText='Target' width='120' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Forecast' headerText='Forecast' width='150' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='SalesRep' headerText='Sales Reporter' width='150'></ColumnDirective>
                            <ColumnDirective field='Manager' headerText='Manager' width='150'></ColumnDirective>
                            <ColumnDirective field='Channel' headerText='Channel' width='130'></ColumnDirective>
                            <ColumnDirective field='Quarter' headerText='Quarter' width='120' textAlign='Center'></ColumnDirective>
                            <ColumnDirective field='Year' headerText='Year' width='150' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='ReturnQty' headerText='Return Quantity' width='160' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='ReturnAmount' headerText='Return Amount' width='160' format='C2' textAlign='Right'></ColumnDirective>
                            <ColumnDirective field='Remarks' headerText='Remarks' width='200'></ColumnDirective>
                        </ColumnsDirective>
                        <AggregatesDirective>
                            <AggregateDirective>
                                <AggregateColumnsDirective>
                                    <AggregateColumnDirective field='SalesQty' type='Sum' format='N0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                    <AggregateColumnDirective field='GrossAmount' type='Sum' format='C0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                    <AggregateColumnDirective field='NetAmount' type='Sum' format='C0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                    <AggregateColumnDirective field='ShippingCost' type='Sum' format='C0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                    <AggregateColumnDirective field='Profit' type='Sum' format='C0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                    <AggregateColumnDirective field='Forecast' type='Sum' format='C0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                    <AggregateColumnDirective field='ReturnQty' type='Sum' format='N0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                    <AggregateColumnDirective field='ReturnAmount' type='Sum' format='C0' footerTemplate='${Sum}'></AggregateColumnDirective>
                                </AggregateColumnsDirective>
                            </AggregateDirective>
                        </AggregatesDirective>
                        <Inject services={[InfiniteScroll, VirtualScroll, Sort, Filter, Aggregate]} />
                    </GridComponent>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<InfiniteScrolling />);