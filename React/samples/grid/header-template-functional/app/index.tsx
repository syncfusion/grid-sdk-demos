import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-grids';
import { employeeDetail } from '../data';
import { updateSampleSection } from './sample-base';

import { ChipListComponent } from '@syncfusion/ej2-react-buttons';

function HeaderTemplate() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    function gridTemplate(props): any {
        var src = 'https://ej2.syncfusion.com/react/demos/src/grid/images/' + props.EmployeeID.replace('Emp100', '') + '.png';
        return (<div className='image'>
            <img src={src} alt={props.EmployeeID} />
        </div>);
    }
    function locationTemplate(props): any {
        return (<div>
            <span className="e-location e-icons"></span>{props.Location}
          </div>)
    }

    function assetTemplate(props):any {
        return (
            <div>
              <ChipListComponent id='chip' className={"grid-asset-kit"} chips={props.AssetKit.split(',')}></ChipListComponent>
            </div>
        )
    }

    function employeeImageHeaderTemplate():any {
        return (<div>
            <span className="e-icon-userlogin e-icons"></span>Image
        </div>);
    }

    function locationHeaderTemplate():any {
        return (<div>
            <span className="e-location e-icons"></span>Location
        </div>);
    }

    function assetKitHeaderTemplate():any {
        return (<div>
            <span className="e-description e-icons"></span>Asset Kit
        </div>);
    }

    function mailIDHeaderTemplate():any {
        return (<div>
            <span className="e-mail e-icons"></span>Email ID
        </div>);
    }

    function phoneHeaderTemplate():any {
        return (<div>
            <span className="e-phone e-icons"></span>Contact No
        </div>);
    }

    function dateTemplate():any {
        return (<div>
            <span className="e-icon-calender e-icons"></span>Assigned Date
        </div>);
    }

    function mailIDTemplate(props):any {
        var src = 'mailto:${MailID}' + props.MailID;
        return (
            <div>
                <a href={src}>{props.MailID}</a>
            </div>
          )
    }

    const template: any = gridTemplate;
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent id="gridheadersample" dataSource={employeeDetail} width='auto' height='359'>
                        <ColumnsDirective>
                            <ColumnDirective headerText='Image' width='180' template={template} textAlign='Center' headerTemplate={employeeImageHeaderTemplate}/>
                            <ColumnDirective field='EmployeeID' headerText='ID' width='160'/>
                            <ColumnDirective field='Name' headerText='Name' width='120' />
                            <ColumnDirective field='MailID' headerText='Email ID' width='150' template={mailIDTemplate} headerTemplate={mailIDHeaderTemplate}/>
                            <ColumnDirective field='AssetKit' headerText='Asset Kit' width='180' template={assetTemplate} headerTemplate={assetKitHeaderTemplate}/>
                            <ColumnDirective field='AssetKitDistribution' headerText='Assigned Date' width='170' format='yMd' headerTemplate={dateTemplate} textAlign='Right'/>
                            <ColumnDirective field='Location' headerText='Location' width='150' template={locationTemplate} headerTemplate={locationHeaderTemplate}/>
                            <ColumnDirective field='PhoneNumber' headerText='Contact No' width='150' textAlign='Right' headerTemplate={phoneHeaderTemplate}/>
                        </ColumnsDirective>
                    </GridComponent>
            </div>

        </div>
    )
}
export default HeaderTemplate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<HeaderTemplate />);