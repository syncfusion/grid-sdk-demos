import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-grids';
import { ChipListComponent } from '@syncfusion/ej2-react-buttons';
import { pizzaData } from '../data';
import { updateSampleSection } from './sample-base';


function RowTemplate() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])

    const chipTags = (tags: string[]) => {
        return (<ChipListComponent chips={tags} cssClass={'e-outline'} />);
    }

    function gridTemplate(props: any): any {
        var src = 'https://ej2.syncfusion.com/react/demos/src/grid/images/pizza/' + props.ImageURL;
        return (
            <tr>
                <td className="details">
                    <div className="e-pizza-info-container">
                        <div className="e-pizza-image-layout">
                            <img className="e-pizza-image" src={src} alt={props.Title} />
                        </div>
                        <div className="e-pizza-info-layout">
                            <div className="e-info-text-separator"><span className="e-pizza-title">{props.Title}</span><span className="e-pizza-size">({props.Size} size)</span></div>
                            <div className="e-info-text-separator"><span>{props.Description}</span></div>
                            <div className="e-info-text-separator">{chipTags(props.Tags)}</div>
                            <div className="e-pizza-price-min-layout e-info-text-separator">
                                <span className="e-pizza-price-text">Buy at&nbsp;</span>
                                <span className="e-pizza-price">{props.Price}</span>
                                {props.OriginalPrice ?
                                    (<span className="e-pizza-original-price">{props.OriginalPrice}</span>)
                                    : ''}
                            </div>
                        </div>
                        <div className="e-flex-grow"></div>
                        <div className="e-pizza-price-layout">
                            <div className="e-info-text-separator"><span className="e-pizza-price-text">Buy at</span></div>
                            <div className="e-info-text-separator"><span className="e-pizza-price">{props.Price}</span></div>
                            {props.OriginalPrice ?
                                <div className="e-info-text-separator"><span className="e-pizza-original-price">{props.OriginalPrice}</span></div>
                                : ''}
                        </div>
                    </div>
                </td>
            </tr>
        );
    }

    const template: any = gridTemplate;

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <GridComponent dataSource={pizzaData} rowTemplate={template.bind(this)} width='auto' height='335'>
                    <ColumnsDirective>
                        <ColumnDirective headerText='PIZZA MENU' textAlign='Center' field='Title' customAttributes={{ class: 'e-pizza-cell' }}/>
                    </ColumnsDirective>
                </GridComponent>
            </div>
        </div>
    )
}
export default RowTemplate;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RowTemplate />);