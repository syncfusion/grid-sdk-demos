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
exports.FormulaCell = void 0;
var React = require("react");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var FormulaCell = /** @class */ (function (_super) {
    __extends(FormulaCell, _super);
    function FormulaCell() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.editSettings = { allowEditing: true, mode: 'Cell' };
        _this.selectionSettings = { mode: 'Cell', cellSelectionMode: 'Box', type: 'Multiple' };
        return _this;
    }
    FormulaCell.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section row' },
                React.createElement(ej2_react_grids_1.GridComponent, { dataSource: data_1.formulaData, editSettings: this.editSettings, enableAutoFill: true, selectionSettings: this.selectionSettings, height: 400, clipMode: "EllipsisWithTooltip" },
                    React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'OrderID', headerText: 'Order ID', width: '100', isPrimaryKey: true, textAlign: 'Right', validationRules: { required: true } }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductName', headerText: 'Product Name', width: '200', validationRules: { required: true }, allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Category', headerText: 'Category', width: '130', allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Quantity', headerText: 'Quantity', width: '120', textAlign: 'Right', editType: 'numericedit', edit: { params: { showSpinButton: false } } }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'PricePerUnit', headerText: 'Price Per Unit', width: '140', textAlign: 'Right', editType: 'numericedit', format: 'C2', edit: { params: { showSpinButton: false } } }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'GrossAmount', headerText: 'Gross Amount', width: '150', textAlign: 'Right', allowFormula: true, format: 'C2' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'TaxAmount', headerText: 'Tax Amount', width: '130', textAlign: 'Right', allowFormula: true, format: 'C2', allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'TotalAmount', headerText: 'Total Amount', width: '150', textAlign: 'Right', allowFormula: true, format: 'C2' })),
                    React.createElement(ej2_react_grids_1.Inject, { services: [ej2_react_grids_1.Selection, ej2_react_grids_1.Edit, ej2_react_grids_1.Sort, ej2_react_grids_1.Toolbar, ej2_react_grids_1.Page, ej2_react_grids_1.Formula] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the Formula Cell feature in the Data Grid, which brings spreadsheet-like calculations directly into grid cells. It enables formulas to be dynamically defined and evaluated based on the values of other cells within the same row.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "In this demo, formulas are configured directly in the data source and are automatically evaluated during the initial rendering of the grid. Whenever the values of dependent cells change, the calculated fields are instantly recalculated and updated. Formula calculations are enabled for the Gross Amount, Tax Amount, and Total Amount columns by setting the ",
                    React.createElement("code", null, "allowFormula"),
                    " property to ",
                    React.createElement("code", null, "true"),
                    ". Double-click a cell to edit its value and recalculate formulas automatically."),
                React.createElement("p", null, "The formulas used are:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("b", null, "Gross Amount"),
                        " = Quantity \u00D7 Price Per Unit"),
                    React.createElement("li", null,
                        React.createElement("b", null, "Tax Amount"),
                        " = Gross Amount \u00D7 0.07"),
                    React.createElement("li", null,
                        React.createElement("b", null, "Total Amount"),
                        " = Gross Amount + Tax Amount")),
                React.createElement("p", null, "When the \"Quantity\" or \"Price Per Unit\" values are modified, the Data Grid automatically recalculates the related formula-driven columns, ensuring that all computed values remain accurate and synchronized in real time."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Injecting Module:")),
                React.createElement("p", null,
                    "The Grid component organizes its features into separate, feature-specific modules. To enable the Formula Cell feature, inject the ",
                    React.createElement("code", null, "Formula"),
                    " and ",
                    React.createElement("code", null, "Edit"),
                    " module into the services collection."),
                React.createElement("p", null,
                    "More information on editing configuration can be found in the ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/grid/editing/" }, " documentation section"),
                    "."),
                React.createElement("p", null,
                    "Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-data-grid" }, " React Data Grid component"),
                    " page."))));
    };
    return FormulaCell;
}(sample_base_1.SampleBase));
exports.FormulaCell = FormulaCell;
exports.default = FormulaCell;
