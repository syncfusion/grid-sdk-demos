import { createRoot } from 'react-dom/client';
import * as React from 'react';
import {
    GridComponent, ColumnsDirective, ColumnDirective, Inject, Selection, Edit, Toolbar, Page,
    Formula, EditSettingsModel, SelectionSettingsModel, Sort, PageSettingsModel
} from '@syncfusion/ej2-react-grids';
import { formulaData } from '../data';
import { SampleBase } from './sample-base';

export class FormulaCell extends SampleBase<{}, {}> {

    public editSettings: EditSettingsModel = { allowEditing: true, mode: 'Cell' };
    public selectionSettings: SelectionSettingsModel = { mode: 'Cell', cellSelectionMode: 'Box', type: 'Multiple' };

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section row'>
                    <GridComponent dataSource={formulaData} editSettings={this.editSettings}  enableAutoFill={true}
                         selectionSettings={this.selectionSettings} height={400} clipMode="EllipsisWithTooltip">
                        <ColumnsDirective>
                            <ColumnDirective field='OrderID' headerText='Order ID' width='100' isPrimaryKey={true} textAlign='Right' validationRules={{ required: true }} ></ColumnDirective>
                            <ColumnDirective field='ProductName' headerText='Product Name' width='200' validationRules={{ required: true }} allowEditing={false}></ColumnDirective>
                            <ColumnDirective field='Category' headerText='Category' width='130' allowEditing={false}></ColumnDirective>
                            <ColumnDirective field='Quantity' headerText='Quantity' width='120' textAlign='Right' editType='numericedit' edit={{ params: { showSpinButton: false } }}></ColumnDirective>
                            <ColumnDirective field='PricePerUnit' headerText='Price Per Unit' width='140' textAlign='Right' editType='numericedit' format='C2' edit={{ params: { showSpinButton: false } }}></ColumnDirective>
                            <ColumnDirective field='GrossAmount' headerText='Gross Amount' width='150' textAlign='Right' allowFormula={true} format='C2' ></ColumnDirective>
                            <ColumnDirective field='TaxAmount' headerText='Tax Amount' width='130' textAlign='Right' allowFormula={true} format='C2' allowEditing={false} ></ColumnDirective>
                            <ColumnDirective field='TotalAmount' headerText='Total Amount' width='150' textAlign='Right' allowFormula={true} format='C2' ></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Selection, Edit, Sort, Toolbar, Page, Formula]} />
                    </GridComponent>
                </div>
            </div>
        );
    }
}

export default FormulaCell;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<FormulaCell />);