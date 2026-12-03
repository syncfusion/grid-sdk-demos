import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { Internationalization } from '@syncfusion/ej2-base';
import { TreeGridComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-treegrid';
import { textdata } from '../data';
import { SampleBase } from './sample-base';


let instance: Internationalization = new Internationalization();

interface DateFormat extends Window {
    format?: Function;
}

export class RowTemplate extends SampleBase<{}, {}> {
    
    public format = (value: Date) => {
        return instance.formatDate(value, { skeleton: 'yMd', type: 'date' });
    }
    
    public treegridTemplate(props): any {
        var src = 'https://ej2.syncfusion.com/react/demos/src/treegrid/images/' + props.FullName + '.png';
        return (<tr>
            <td className="border"  style={{paddingLeft:'18px'}}>
                <div>{props.EmpID}</div>
            </td>
            <td className="border"  style={{padding: '10px 0px 0px 20px'}}>
                <div style={{fontSize:'14px'}}>
                  {props.Name}
                    <p style={{fontSize:'9px'}}>{props.Designation}</p>
                </div>
            </td>
            <td className="border">
                <div>
                    <div style={{position:'relative' , display:'inline-block'}}>
                        <img className="tempimg" src ={src} alt={props.FullName} />
                    </div>
                    <div style={{display:'inline-block'}}>
                        <div style={{padding:'5px'}}>{props.Address}</div>
                        <div style={{padding:'5px'}}>{props.Country}</div>
                        <div style={{padding:'5px' ,fontSize: '12px'}}>{props.Contact}</div>
                    </div>
                </div>
            </td>
            <td className="border" style={{paddingLeft:'20px'}}>
                <div>{this.format(props.DOB)}</div>
            </td>
    </tr>
        );
    }
    public template: any = this.treegridTemplate;
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                <TreeGridComponent dataSource={textdata} childMapping = 'Children' rowTemplate={this.template.bind(this)} treeColumnIndex={0} rowHeight = {83} height='335' >
                <ColumnsDirective>
                <ColumnDirective headerText = 'Employee ID' width = '180' field = 'EmpID'></ColumnDirective>
                <ColumnDirective headerText = 'Employee Name' width= '140' field = 'Name'></ColumnDirective>
                <ColumnDirective headerText = 'Employee Details' width = '390' field = 'Address'></ColumnDirective>
                <ColumnDirective headerText = 'DOB' editType = 'datepicker' width = '100' field = 'DOB'></ColumnDirective>
                </ColumnsDirective>
                </TreeGridComponent>
                </div>
</div>
        )
    }
}


const root = createRoot(document.getElementById('sample') as Element);
root.render(<RowTemplate />);