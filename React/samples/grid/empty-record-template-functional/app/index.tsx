import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Edit, Toolbar, Page, Inject } from '@syncfusion/ej2-react-grids';
import { updateSampleSection } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
import { orderDataSource } from '../data';


function EmptyRecordTemplate() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    
    function emptyMessageTemplate(): any {
        let src: string = '';
        if (document.body.classList.value.indexOf('dark') > -1 || document.body.classList.value.indexOf('highcontrast') > -1) {
            src = "https://ej2.syncfusion.com/react/demos/src/grid/images/emptyRecordTemplate_dark.svg";
        } else {
            src = "https://ej2.syncfusion.com/react/demos/src/grid/images/emptyRecordTemplate_light.svg";
        }
        return (
            <div className='emptyRecordTemplate'>
                <img src={src} className="e-emptyRecord" alt="No record"/>
                <span>There is no data available to display at the moment.</span>
            </div>
        );
    }
    
    const data: any = [];    
    const template: any = emptyMessageTemplate;
    const toolbarOptions: any = ['Add', 'Edit', 'Delete', 'Update', 'Cancel'];
    const editSettings: any = { allowEditing: true, allowAdding: true, allowDeleting: true };
    const orderidRules: Object = { required: true, number: true };
    const editparams: any = { params: { dataSource: new DataManager(orderDataSource), fields: { text: "ShipCountry", value: "ShipCountry"},} };
    const validationRule: Object = { required: true };
    const pageSettings: Object = { pageCount: 5 };
    const format: any = { type: 'dateTime', format: 'M/d/y hh:mm a' };

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent dataSource={data} emptyRecordTemplate={template.bind(this)} toolbar={toolbarOptions} allowPaging={true} emptyRecordMode='Sticky' height='300' editSettings={editSettings}  pageSettings={pageSettings}>
                <ColumnsDirective>
                    <ColumnDirective field='OrderID' headerText='Order ID' width='140' textAlign='Right' validationRules={orderidRules} isPrimaryKey={true}></ColumnDirective>
                    <ColumnDirective field='CustomerName' headerText='Customer Name' width='150' validationRules={validationRule}></ColumnDirective>
                    <ColumnDirective field='Freight' headerText='Freight' width='140' format='C2' textAlign='Right' editType='numericedit' ></ColumnDirective>
                    <ColumnDirective field='OrderDate' headerText='Order Date' editType='datetimepickeredit' format={format} width='160' ></ColumnDirective>
                    <ColumnDirective field='ShipCountry' headerText='Ship Country' width='150' editType='dropdownedit' edit={editparams} ></ColumnDirective>
                    <ColumnDirective field='ShipCity' headerText='Ship City' width='150' ></ColumnDirective>
                    <ColumnDirective field='ShipAddress' headerText='Ship Address' width='200' ></ColumnDirective>
                </ColumnsDirective>
                    <Inject services={[Page, Edit, Toolbar]} />
                </GridComponent>
            </div>
        </div>
    )
}
export default EmptyRecordTemplate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<EmptyRecordTemplate />);