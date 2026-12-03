import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Inject, Page } from '@syncfusion/ej2-react-treegrid';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { getObject } from '@syncfusion/ej2-react-grids';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { sampleData } from '../data';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const PagingAPI = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  let sizemodeObj = useRef<DropDownListComponent>(null);
  let pageSizeObj = useRef<NumericTextBoxComponent>(null);
  let pageCountObj = useRef<NumericTextBoxComponent>(null);
  let currentPageObj = useRef<NumericTextBoxComponent>(null);

  const onChange = (args: ChangeEventArgs): void => {
    treegridObj.current.allowPaging = args.checked;
    toggleInputs(treegridObj.current.allowPaging, true);
  };

  const changeNum = () => {
    pageSizeObj.current.value =
      pageSizeObj.current.value >
        treegridObj.current.pageSettings.totalRecordsCount
        ? treegridObj.current.pageSettings.totalRecordsCount
        : pageSizeObj.current.value;
    treegridObj.current.pageSettings.pageSize = pageSizeObj.current.value;
    currentPageObj.current.max = Math.ceil(
      treegridObj.current.pageSettings.totalRecordsCount /
      treegridObj.current.pageSettings.pageSize
    );
  };

  const countChange = () => {
    pageCountObj.current.value =
      pageCountObj.current.value > 8 ? 8 : pageCountObj.current.value;
    treegridObj.current.pageSettings.pageCount = pageCountObj.current.value;
  };

  const currentPageChange = () => {
    currentPageObj.current.value =
      currentPageObj.current.value > currentPageObj.current.max
        ? currentPageObj.current.max
        : currentPageObj.current.value;
    let pageNumber: number = currentPageObj.current.value;
    treegridObj.current.goToPage(pageNumber);
  };

  const change = (args: Object): void => {
    let type: string = getObject("value", args);
    if (type === "Root") {
      treegridObj.current.pageSettings = { pageSizeMode: "Root", pageSize: 2 };
    } else {
      treegridObj.current.pageSettings = {
        pageSizeMode: "All",
        pageSize: pageSizeObj.current.value,
      };
    }
    toggleInputs(type === "All");
  };

  const toggleInputs = (state: boolean, isPager?: boolean) => {
    if (!isNullOrUndefined(isPager)) {
      let element: HTMLElement = document.getElementsByClassName(
        "con-prop1"
      )[0] as HTMLElement;
      element.style.display = state ? "table-row" : "none";
    }
    let flag: Boolean = sizemodeObj.current.value === "All";
    let elem: HTMLCollectionOf<Element> =
      document.getElementsByClassName("con-prop2");
    for (let i: number = 0; i < elem.length; i++) {
      let element: HTMLElement = elem[i] as HTMLElement;
      element.style.display = state && flag ? "table-row" : "none";
    }
  };

  const type: { [key: string]: Object }[] = [
    { id: "All", type: "All" },
    { id: "Root", type: "Root" },
  ];
  return (
    <div className="control-pane">
      <div className="control-section">
        <div className="col-md-9">
          <TreeGridComponent
            dataSource={sampleData}
            treeColumnIndex={1}
            childMapping="subtasks"
            height="350"
            allowPaging={true}
            ref={treegridObj}
            pageSettings={{ pageCount: 2 }}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="taskID"
                headerText="Task ID"
                width="80"
                textAlign="Right"
              ></ColumnDirective>
              <ColumnDirective
                field="taskName"
                headerText="Task Name"
                width="200"
              ></ColumnDirective>
              <ColumnDirective
                field="startDate"
                headerText="Start Date"
                width="100"
                type="date"
                format="yMd"
                textAlign="Right"
              />
              <ColumnDirective
                field="duration"
                headerText="Duration"
                width="90"
                textAlign="Right"
              />
              <ColumnDirective
                field="progress"
                headerText="progress"
                width="90"
                textAlign="Right"
              />
            </ColumnsDirective>
            <Inject services={[Page]} />
          </TreeGridComponent>
        </div>
        <div className="col-md-3 property-section">
          <PropertyPane title="Properties">
            <table
              id="property"
              title="Properties"
              className="property-panel-table"
              style={{ width: "100%" }}
            >
              <tbody>
                <tr>
                  <td style={{ width: "60%" }}>
                    <div> Allow Paging </div>
                  </td>
                  <td style={{ width: "60%" }}>
                    <div>
                      <CheckBoxComponent
                        checked={true}
                        change={onChange.bind(this)}
                      ></CheckBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr className="con-prop1">
                  <td style={{ width: "50%" }}>
                    <div style={{ paddingTop: "7px" }}> Page Size Mode </div>
                  </td>
                  <td style={{ width: "50%", paddingTop: "10px 10px 10px 0px" }}>
                    <div id="dropdown">
                      <DropDownListComponent
                        width="115px"
                        id="sizemode"
                        change={change.bind(this)}
                        dataSource={type}
                        fields={{ text: "type", value: "id" }}
                        value="All"
                        ref={sizemodeObj}
                      />
                    </div>
                  </td>
                </tr>
                <tr className="con-prop2">
                  <td style={{ width: "50%" }}>
                    <div style={{ paddingTop: "7px" }}> Page Size </div>
                  </td>
                  <td style={{ width: "50%", paddingTop: "10px 10px 10px 0px" }}>
                    <div id="numericbox">
                      <NumericTextBoxComponent
                        id="pagesize"
                        format="##"
                        min={1}
                        max={200}
                        value={12}
                        width="115px"
                        ref={pageSizeObj}
                        change={changeNum.bind(this)}
                      ></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr className="con-prop2">
                  <td style={{ width: "50%" }}>
                    <div style={{ paddingTop: "7px" }}> Page Count </div>
                  </td>
                  <td style={{ width: "50%", paddingTop: "10px 10px 10px 0px" }}>
                    <div id="numericbox">
                      <NumericTextBoxComponent
                        id="pagecount"
                        format="##"
                        min={1}
                        max={4}
                        value={2}
                        width="115px"
                        ref={pageCountObj}
                        change={countChange.bind(this)}
                      ></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr className="con-prop2">
                  <td style={{ width: "50%" }}>
                    <div style={{ paddingTop: "7px" }}> Current Page </div>
                  </td>
                  <td style={{ width: "50%", paddingTop: "10px 10px 10px 0px" }}>
                    <div id="numericbox">
                      <NumericTextBoxComponent
                        id="currentpage"
                        format="##"
                        min={1}
                        max={17}
                        value={1}
                        width="115px"
                        ref={currentPageObj}
                        change={currentPageChange.bind(this)}
                      ></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </PropertyPane>
        </div>
      </div>

    </div>
  );
}
export default PagingAPI;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<PagingAPI />);