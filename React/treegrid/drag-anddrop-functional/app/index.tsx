import { createRoot } from 'react-dom/client';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { useEffect } from 'react';
import { TreeGridComponent, RowDD, Page, ColumnsDirective, ColumnDirective, Inject } from '@syncfusion/ej2-react-treegrid';
import { updateSampleSection } from './sample-base';
import { dragData } from '../data';
const DragAndDropBetween = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);
    
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <p>Drag and Drop Rows between two TreeGrids</p>
                <div style={{ display: 'inline-block' }}>
                    <div style={{ float: 'left', width: '49%' }}>
                        <TreeGridComponent
                            id="TreeGrid"
                            dataSource={dragData}
                            treeColumnIndex={1}
                            childMapping='subtasks'
                            allowPaging={true}
                            pageSettings={{ pageCount: 2 }}
                            allowRowDragAndDrop={true}
                            rowDropSettings={{ targetID: 'DestGrid' }}
                            selectionSettings={{ type: 'Multiple' }}>
                            <ColumnsDirective>
                                <ColumnDirective field='taskID'  isPrimaryKey={true} headerText='Task ID' width='100' textAlign='Right'></ColumnDirective>
                                <ColumnDirective field='taskName' headerText='Task Name' width='180'></ColumnDirective>
                                <ColumnDirective field='startDate' headerText='Start Date' width='110' format='yMd' textAlign='Right' type='date' />
                                <ColumnDirective field='duration' headerText='Duration' width='100' textAlign='Right' />
                            </ColumnsDirective>
                            <Inject services={[Page, RowDD]} />
                        </TreeGridComponent>
                    </div>
                    <div style={{ float: 'right', width: '49%' }}>
                        <TreeGridComponent
                            id="DestGrid"
                            childMapping='subtasks'
                            treeColumnIndex={1}
                            allowPaging={true}
                            pageSettings={{ pageCount: 2 }}
                            allowRowDragAndDrop={true}
                            rowDropSettings={{ targetID: 'TreeGrid' }}
                            selectionSettings={{ type: 'Multiple' }}>
                            <ColumnsDirective>
                                <ColumnDirective field='taskID' isPrimaryKey={true} headerText='Task ID' width='100' textAlign='Right'></ColumnDirective>
                                <ColumnDirective field='taskName' headerText='Task Name' width='180'></ColumnDirective>
                                <ColumnDirective field='startDate' headerText='Start Date' width='110' format='yMd' textAlign='Right' type='date' />
                                <ColumnDirective field='duration' headerText='Duration' width='100' textAlign='Right' />
                            </ColumnsDirective>
                            <Inject services={[Page, RowDD]} />
                        </TreeGridComponent>
                    </div>
                </div>
            </div>

        </div>
    );
}
export default DragAndDropBetween;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<DragAndDropBetween />);