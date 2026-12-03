import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, InfiniteScroll } from '@syncfusion/ej2-react-treegrid';
import { virtualData, dataSource } from '../data';
import { updateSampleSection } from './sample-base';

const InfiniteScrolling = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    if (virtualData.length === 0) {
        dataSource();
    }
    return (
        <div className="control-pane">
            <div className="control-section">
                <TreeGridComponent
                    dataSource={virtualData}
                    childMapping="Crew"
                    pageSettings={{ pageSize: 50 }}
                    enableInfiniteScrolling={true}
                    treeColumnIndex={1}
                    height="400"
                >
                    <ColumnsDirective>
                        <ColumnDirective
                            field="TaskID"
                            headerText="Player Jersey"
                            width="140"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="FIELD1"
                            headerText="Player Name"
                            width="120"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="FIELD2"
                            headerText="Year"
                            width="120"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="FIELD3"
                            headerText="Stint"
                            width="90"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="FIELD4"
                            headerText="TMID"
                            width="90"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="FIELD5"
                            headerText="LGID"
                            width="90"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="FIELD6"
                            headerText="GP"
                            width="90"
                            textAlign="Right"
                        ></ColumnDirective>
                        <ColumnDirective
                            field="FIELD7"
                            headerText="GS"
                            width="90"
                            textAlign="Right"
                        ></ColumnDirective>
                    </ColumnsDirective>
                    <Inject services={[InfiniteScroll]} />
                </TreeGridComponent>
            </div>
        </div>
    );
}
export default InfiniteScrolling;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<InfiniteScrolling />);