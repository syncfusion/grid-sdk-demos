import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { TreeGridComponent, ColumnsDirective, ColumnDirective, Page, Inject, Sort } from '@syncfusion/ej2-react-treegrid';
import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { SortEventArgs } from '@syncfusion/ej2-react-grids';
import { sortData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const Sorting = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let treegridObj = useRef<TreeGridComponent>(null);
  let orderNameObj = useRef<CheckBoxComponent>(null);
  let categoryObj = useRef<CheckBoxComponent>(null);
  let orderDateObj = useRef<CheckBoxComponent>(null);
  let unitsObj = useRef<CheckBoxComponent>(null);

  const sortingOptions: Object = {
    columns: [
      { field: "Category", direction: "Ascending" },
      { field: "orderName", direction: "Ascending" },
    ],
  };

  const orderNameChange = (args: ChangeEventArgs): void => {
    if (args.checked) {
      treegridObj.current.sortByColumn("orderName", "Ascending", true);
    } else {
      treegridObj.current.grid.removeSortColumn("orderName");
    }
  };

  const categoryChange = (args: ChangeEventArgs): void => {
    if (args.checked) {
      treegridObj.current.sortByColumn("Category", "Ascending", true);
    } else {
      treegridObj.current.grid.removeSortColumn("Category");
    }
  };

  const orderDateChange = (args: ChangeEventArgs): void => {
    if (args.checked) {
      treegridObj.current.sortByColumn("orderDate", "Ascending", true);
    } else {
      treegridObj.current.grid.removeSortColumn("orderDate");
    }
  };

  const unitsChange = (args: ChangeEventArgs): void => {
    if (args.checked) {
      treegridObj.current.sortByColumn("units", "Ascending", true);
    } else {
      treegridObj.current.grid.removeSortColumn("units");
    }
  };

  const sort = (args: SortEventArgs): void => {
    if (args.requestType === "sorting") {
      for (let columns of treegridObj.current.getColumns()) {
        for (let sortcolumns of treegridObj.current.sortSettings.columns) {
          if (sortcolumns.field === columns.field) {
            check(sortcolumns.field, true);
            break;
          } else {
            check(columns.field, false);
          }
        }
      }
    }
  };

  const check = (field: string, state: boolean): void => {
    switch (field) {
      case "orderName":
        orderNameObj.current.checked = state;
        break;
      case "Category":
        categoryObj.current.checked = state;
        break;
      case "orderDate":
        orderDateObj.current.checked = state;
        break;
      case "units":
        unitsObj.current.checked = state;
        break;
    }
  };
  return (
    <div className="control-pane">
      <div className="control-section">
        <div className="col-md-9">
          <TreeGridComponent
            dataSource={sortData}
            treeColumnIndex={0}
            childMapping="subtasks"
            height="350"
            allowPaging={true}
            allowSorting={true}
            sortSettings={sortingOptions}
            ref={treegridObj}
            actionComplete={sort.bind(this)}
          >
            <ColumnsDirective>
              <ColumnDirective
                field="orderName"
                headerText="Order Name"
                width="220"
              ></ColumnDirective>
              <ColumnDirective
                field="Category"
                headerText="Category"
                width="150"
              ></ColumnDirective>
              <ColumnDirective
                field="orderDate"
                headerText="Order Date"
                width="130"
                format="yMd"
                textAlign="Right"
              />
              <ColumnDirective
                field="units"
                headerText="Units"
                width="130"
                textAlign="Right"
              />
            </ColumnsDirective>
            <Inject services={[Page, Sort]} />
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
                <td style={{ width: "70%" }}>
                  <div> Order Name</div>
                </td>
                <td style={{ width: "30%", padding: "10px 10px 10px 0px" }}>
                  <div className="col-md-6">
                    <CheckBoxComponent
                      checked={true}
                      change={orderNameChange.bind(this)}
                      ref={orderNameObj}
                    ></CheckBoxComponent>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ width: "70%" }}>
                  <div> Category </div>
                </td>
                <td style={{ width: "30%", padding: "10px 10px 10px 0px" }}>
                  <div className="col-md-6">
                    <CheckBoxComponent
                      checked={true}
                      change={categoryChange.bind(this)}
                      ref={categoryObj}
                    ></CheckBoxComponent>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ width: "70%" }}>
                  <div> Order Date </div>
                </td>
                <td style={{ width: "30%", padding: "10px 10px 10px 0px" }}>
                  <div className="col-md-6">
                    <CheckBoxComponent
                      change={orderDateChange.bind(this)}
                      ref={orderDateObj}
                    ></CheckBoxComponent>
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ width: "70%" }}>
                  <div> Units </div>
                </td>
                <td style={{ width: "30%", padding: "10px 10px 10px 0px" }}>
                  <div className="col-md-6">
                    <CheckBoxComponent
                      change={unitsChange.bind(this)}
                      ref={unitsObj}
                    ></CheckBoxComponent>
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
export default Sorting;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Sorting />);