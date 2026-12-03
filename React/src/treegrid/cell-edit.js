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
exports.CellEdit = void 0;
var React = require("react");
var ej2_react_treegrid_1 = require("@syncfusion/ej2-react-treegrid");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var SAMPLE_CSS = "\n  .status-badge {\n  display: inline-block;\n  padding: 4px 10px;\n  border-radius: 12px;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.status-active {\n  background: #dcfce7;\n  color: #166534;\n}\n\n.status-low-stock {\n  background: #fef3c7;\n  color: #92400e;\n}\n\n.status-pending {\n  background: #dbeafe;\n  color: #1d4ed8;\n}\n\n.status-out-stock {\n  background: #fee2e2;\n  color: #991b1b;\n}\n\n.status-discontinued {\n  background: #e5e7eb;\n  color: #374151;\n}";
var CellEdit = /** @class */ (function (_super) {
    __extends(CellEdit, _super);
    function CellEdit() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.toolbarOptions = ['Add', 'Delete', 'Update', 'Cancel'];
        _this.editSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' };
        _this.statusTemplate = function (props) {
            var statusClass = props.status === 'Active'
                ? 'status-active'
                : props.status === 'Low Stock'
                    ? 'status-low-stock'
                    : props.status === 'Pending Restock'
                        ? 'status-pending'
                        : props.status === 'Out of Stock'
                            ? 'status-out-stock'
                            : 'status-discontinued';
            return (React.createElement("span", { className: "status-badge ".concat(statusClass) }, props.status));
        };
        return _this;
    }
    CellEdit.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("style", null, SAMPLE_CSS),
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_treegrid_1.TreeGridComponent, { ref: function (treegrid) { return _this.treegridObj = treegrid; }, dataSource: data_1.retailInventoryData, idMapping: "productId", parentIdMapping: "parentId", treeColumnIndex: 1, allowPaging: true, toolbar: this.toolbarOptions, editSettings: this.editSettings, height: "500" },
                    React.createElement(ej2_react_treegrid_1.ColumnsDirective, null,
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "productId", headerText: "Product ID", isPrimaryKey: true, textAlign: "Right", width: "100", validationRules: { required: true } }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "productName", headerText: "Product Name", width: "150", validationRules: { required: true } }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "supplier", headerText: "Supplier", width: "180", validationRules: { required: true } }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "stockQty", headerText: "Stock Qty", textAlign: "Right", width: "90", editType: "numericedit", validationRules: { required: true, number: true } }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "unitPrice", headerText: "Unit Price (\u20B9)", textAlign: "Right", width: "120", editType: "numericedit", validationRules: { required: true, number: true } }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "status", headerText: "Status", width: "150", template: this.statusTemplate, editType: "dropdownedit", validationRules: { required: true } })),
                    React.createElement(ej2_react_treegrid_1.Inject, { services: [ej2_react_treegrid_1.Edit, ej2_react_treegrid_1.Toolbar, ej2_react_treegrid_1.Page] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates cell editing in the TreeGrid, allowing users to quickly update individual field values directly within the data view.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "Cell editing enables users to modify one cell at a time without opening a separate edit form. This mode is enabled by setting",
                    React.createElement("code", null,
                        React.createElement("a", { target: "_blank", className: "code", href: "https://ej2.syncfusion.com/react/documentation/api/treegrid/editsettings#mode" }, "editSettings.mode")),
                    "double-clicking it, and changes are saved when the user presses the ",
                    React.createElement("strong", null, "Enter"),
                    " key or shifts focus to another cell."),
                React.createElement("p", null, "This mode provides a streamlined way to update data while working within the TreeGrid. It can be used together with features such as validation, custom editors, and formatting to deliver an efficient editing experience."),
                React.createElement("p", null, "Injecting Module:"),
                React.createElement("p", null,
                    "TreeGrid functionality is provided through individual feature modules. To enable editing and toolbar support, we need to inject ",
                    React.createElement("code", null, "Edit"),
                    " module into the ",
                    React.createElement("code", null, "services"),
                    "."),
                React.createElement("p", null,
                    "More information about TreeGrid cell editing can be found in the",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/treegrid/editing/cell-editing" }, "documentation section"),
                    "."))));
    };
    return CellEdit;
}(sample_base_1.SampleBase));
exports.CellEdit = CellEdit;
