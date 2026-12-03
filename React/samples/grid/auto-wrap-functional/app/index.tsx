import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Inject, FilterSettingsModel, Filter, Sort } from '@syncfusion/ej2-react-grids';
import { inventoryData } from '../data';
import { updateSampleSection } from './sample-base';


function AutoWrap() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const filterSettings: FilterSettingsModel = {type: 'Menu'};
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent dataSource={inventoryData} allowPaging={true} allowSorting={true} allowFiltering={true} filterSettings={filterSettings} pageSettings={{ pageCount: 5 }} allowTextWrap={true} height='400'>
                    <ColumnsDirective>
                        <ColumnDirective field='Inventor' headerText='Inventor' width='155'></ColumnDirective>
                        <ColumnDirective field='NumberofPatentFamilies' headerText='No of Patent Families' width='200' textAlign='Right'></ColumnDirective>
                        <ColumnDirective field='Country' headerText='Country' width='120' />
                        <ColumnDirective field='Active' headerText='Active' width='130' />
                        <ColumnDirective field='Mainfieldsofinvention' headerText='Main Fields of Invention (Primary patent technology areas)' width='180'></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[Page, Filter, Sort]} />
                </GridComponent>
                <div className="e-dsalign">Source:
                    <a href="https://en.wikipedia.org/wiki/List_of_prolific_inventors" target='_blank'>Wikipedia: List of Prolific inventors</a>
                </div>
            </div>
        </div>
    )
}
export default AutoWrap;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AutoWrap />);