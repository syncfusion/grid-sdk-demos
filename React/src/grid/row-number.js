"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.RowNumber = void 0;
var React = require("react");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var RowNumber = /** @class */ (function (_super) {
    __extends(RowNumber, _super);
    function RowNumber() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.filterSettings = { type: 'CheckBox' };
        _this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' };
        _this.toolbarOptions = ['Delete', 'Update', 'Cancel', 'ExcelExport', 'PdfExport'];
        _this.availableStockTemplate = function (props) {
            return React.createElement("span", null,
                props.AvailableStock,
                " ",
                props.Unit);
        };
        _this.soldStockTemplate = function (props) {
            return React.createElement("span", null,
                props.SoldStock,
                " ",
                props.Unit);
        };
        return _this;
    }
    RowNumber.prototype.toolbarClick = function (args) {
        switch (args.item.id) {
            case this.grid.element.id + '_pdfexport':
                this.grid.pdfExport();
                break;
            case this.grid.element.id + '_excelexport':
                this.grid.excelExport();
                break;
        }
    };
    RowNumber.prototype.load = function (args) {
        if (args) {
            args.enableSeamlessScrolling = true;
        }
    };
    RowNumber.prototype.actionBegin = function (args) {
        if (args.requestType === 'save' && args.action === 'add') {
            if (args.data.Category === 'Beverages' || args.data.Category === 'Dairy Products') {
                args.data.Unit = 'Litre';
            }
            else if (args.data.Category === 'Fruits' || args.data.Category === 'Vegetables' ||
                args.data.Category === 'Nuts' || args.data.Category === 'Rices') {
                args.data.Unit = 'Kg';
            }
            else {
                args.data.Unit = 'Pack';
            }
        }
    };
    RowNumber.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section row' },
                React.createElement(ej2_react_grids_1.GridComponent, { dataSource: data_1.groceryProducts, ref: function (grid) { return _this.grid = grid; }, allowSorting: true, allowFiltering: true, allowExcelExport: true, allowPdfExport: true, enableVirtualization: true, filterSettings: this.filterSettings, rowHeight: 45, toolbar: this.toolbarOptions, editSettings: this.editSettings, pageSettings: { pageSize: 50 }, height: 365, actionBegin: this.actionBegin.bind(this), toolbarClick: this.toolbarClick.bind(this), load: this.load.bind(this) },
                    React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                        React.createElement(ej2_react_grids_1.ColumnDirective, { type: 'RowNumber', textAlign: 'Center' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductID', headerText: 'Product ID', width: 120, visible: false, textAlign: 'Right', isPrimaryKey: true, type: 'number' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductName', headerText: 'Products', width: 160, validationRules: { required: true }, allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Category', headerText: 'Category', width: 140, validationRules: { required: true }, allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'SellingPrice', headerText: 'Price', width: 130, format: 'C', textAlign: 'Right', editType: 'numericedit', validationRules: { required: true, min: 0 }, filter: { type: 'Menu' }, edit: { params: { showSpinButton: false } } }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'AvailableStock', headerText: 'In-Stock', width: 120, textAlign: 'Right', template: this.availableStockTemplate.bind(this), editType: 'numericedit', validationRules: { required: true, min: 0 }, filter: { type: 'Menu' }, edit: { params: { showSpinButton: false } } }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'SoldStock', headerText: 'Sold', width: 120, textAlign: 'Right', template: this.soldStockTemplate.bind(this), editType: 'numericedit', validationRules: { required: true, min: 0 }, filter: { type: 'Menu' }, edit: { params: { showSpinButton: false } } })),
                    React.createElement(ej2_react_grids_1.Inject, { services: [ej2_react_grids_1.Sort, ej2_react_grids_1.Filter, ej2_react_grids_1.Edit, ej2_react_grids_1.Toolbar, ej2_react_grids_1.VirtualScroll, ej2_react_grids_1.ExcelExport, ej2_react_grids_1.PdfExport] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the Row Number feature in the Data Grid, which automatically displays sequential row numbers in a dedicated column. It provides a simple way to identify the position of records in the current grid view.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "In this demo, the row number column is enabled by setting the ",
                    React.createElement("code", null, "columns->type"),
                    " property to ",
                    React.createElement("code", null, "RowNumber"),
                    ". The grid automatically generates and maintains row numbers for all displayed records, updating them appropriately during operations such as paging, sorting, filtering and grouping."),
                React.createElement("p", null,
                    "More information on row configuration can be found in the ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/grid/row" }, " documentation section"),
                    "."),
                React.createElement("p", null,
                    "Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-data-grid" }, " React Data Grid component"),
                    " page."))));
    };
    return RowNumber;
}(sample_base_1.SampleBase));
exports.RowNumber = RowNumber;
