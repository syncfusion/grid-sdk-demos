import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet } from '@syncfusion/ej2-react-pivotview';
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';
import { updateSampleSection } from './sample-base';
import * as rData from './pivot-data/pivotData.json';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { DataManager, Query, JsonAdaptor } from '@syncfusion/ej2-data';


/**
 * PivotView ExternalDataBasedFiltering Sample.
 */
let Pivot_Data: IDataSet[] = (rData as any).data;

function ExternalDataBasedFiltering () {
    let startDate: Date = new Date('2024-01-01');
    let endDate: Date = new Date('2024-12-01');
    const [dataSourceSettings, setDataSourceSettings]: any = React.useState({
        enableSorting: true,
        expandAll: true,
        columns: [
            { name: 'Country' },
            { name: 'Product' }
        ],
        rows: [
            { name: 'OrderDate' }
        ],
        values: [
            { name: 'Amount', caption: 'Total Sales' }
        ],
        drilledMembers: [{ name: 'Country', items: ['Canada'] }],
        formatSettings: [{ name: 'Amount', format: 'C0' }, { name: 'OrderDate', format: 'dd/MM/yyyy', type: 'date' }],
        filters: [],
        groupSettings: [{ name: 'OrderDate', groupInterval: ['Years', 'Months'] }]
    });

    React.useEffect(() => {
        updateSampleSection();
        applyDateFilter();
    }, []);

    let pivotObj: PivotViewComponent;

    function setStartDate(args): void {
        startDate = args.value;
    }

    function setEndDate(args): void {
        endDate = args.value;
    }

    function applyDateFilter(): void {
        if (startDate && endDate) {
            const filterStartDate = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
            const filterEndDate = new Date(endDate.getFullYear(), endDate.getMonth() + 1, 0, 23, 59, 59, 999);
            let pivotData = (Pivot_Data as any).map((item: any) => ({
                ...item,
                OrderDate: new Date(item.OrderDate),
            }));
            new DataManager({ json: pivotData, adaptor: new JsonAdaptor() }).executeQuery(
                new Query()
                    .where('OrderDate', 'greaterthanorequal', filterStartDate)
                    .where('OrderDate', 'lessthanorequal', filterEndDate)
            )
            .then((e: any) => {
                setDataSourceSettings(prevSettings => ({
                        ...prevSettings,
                        dataSource: e.result,
                    }));
            });
        }
    }

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div style={{ padding: '0px 10px' }}>
                    <strong style={{ display: 'inline-block', fontSize: '14px', marginRight: '5px' }}>Start Date:</strong>
                    <DatePickerComponent
                        id='start-datepicker'
                        placeholder='Choose a start date'
                        min={new Date(2019, 0, 1)}
                        max={new Date(2024, 10, 31)}
                        value={startDate}
                        width={200}
                        format='MMM yyyy'
                        start='Year'
                        depth='Year'
                        change={(args) => setStartDate(args)}
                        cssClass='pivot-datepicker'
                    />
                    <strong style={{ display: 'inline-block', fontSize: '14px', marginRight: '5px' }}>End Date:</strong>
                    <DatePickerComponent
                        id='end-datepicker'
                        placeholder='Choose an end date'
                        min={new Date(2019, 1, 1)}
                        max={new Date(2024, 11, 31)}
                        value={endDate}
                        width={200}
                        format='MMM yyyy'
                        start='Year'
                        depth='Year'
                        change={(args) => setEndDate(args)}
                        cssClass='pivot-datepicker'
                    />
                    <ButtonComponent
                        id='apply'
                        cssClass='e-primary'
                        style={{ width: '80px' }}
                        onClick={applyDateFilter.bind(this)}
                    >
                        Apply
                    </ButtonComponent>
                </div>
                <PivotViewComponent id='PivotView' ref={(pivotview) => { pivotObj = pivotview }} dataSourceSettings={dataSourceSettings}
                    width={'100%'} height={'500'} gridSettings={{ columnWidth: 140 }}>
                </PivotViewComponent>
            </div>
        </div>
    )
}

export default ExternalDataBasedFiltering;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ExternalDataBasedFiltering />);