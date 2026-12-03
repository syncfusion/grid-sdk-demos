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
exports.AdvancedFiltering = void 0;
var React = require("react");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var AdvancedFiltering = /** @class */ (function (_super) {
    __extends(AdvancedFiltering, _super);
    function AdvancedFiltering() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.gridRef = null;
        _this.toolbarOptions = ['Edit', 'Delete', 'AdvancedFilter'];
        _this.editSettings = { allowEditing: true, allowDeleting: true, mode: 'Dialog' };
        _this.initialAdvancedFilterRule = {
            condition: 'and',
            rules: [{
                    field: 'Status',
                    label: 'Status',
                    type: 'string',
                    operator: 'notequal',
                    value: 'done'
                }]
        };
        _this.advancedFilterSettings = {
            queryBuilderSettings: {
                rule: _this.initialAdvancedFilterRule
            }
        };
        _this.actionBegin = function (args) {
            if (!_this.gridRef) {
                return;
            }
            var hideColumns = function (visible) {
                var fields = ['Title', 'TypeofRequest', 'CreatedDate'];
                fields.forEach(function (field) {
                    var _a;
                    var column = (_a = _this.gridRef) === null || _a === void 0 ? void 0 : _a.getColumnByField(field);
                    if (column) {
                        column.visible = visible;
                    }
                });
            };
            if (args.requestType === 'beginEdit' || args.requestType === 'add') {
                hideColumns(false);
            }
            if (args.requestType === 'save' || args.requestType === 'cancel') {
                hideColumns(true);
            }
        };
        return _this;
    }
    AdvancedFiltering.prototype.load = function (args) {
        if (args) {
            args.enableSeamlessScrolling = true;
        }
    };
    AdvancedFiltering.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section row' },
                React.createElement(ej2_react_grids_1.GridComponent, { dataSource: data_1.ticketdata, enableVirtualization: true, allowSorting: true, allowAdvancedFiltering: true, toolbar: this.toolbarOptions, editSettings: this.editSettings, rowHeight: 45, pageSettings: { pageSize: 50 }, height: 400, advancedFilterSettings: this.advancedFilterSettings, ref: function (grid) { return _this.gridRef = grid; }, actionBegin: this.actionBegin, load: this.load.bind(this) },
                    React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'TicketID', headerText: 'Ticket ID', textAlign: 'Right', width: '120', isPrimaryKey: true }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Title', headerText: 'Title', width: '260', allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'TypeofRequest', headerText: 'Type', width: '150', allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Assignee', headerText: 'Assignee', width: '150', editType: 'dropdownedit' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Priority', headerText: 'Priority', width: '130', editType: 'dropdownedit' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Status', headerText: 'Status', width: '130', editType: 'dropdownedit' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'CreatedDate', headerText: 'Created Date', width: '140', textAlign: 'Right', format: 'yMd', allowEditing: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'DueDate', headerText: 'Due Date', width: '140', textAlign: 'Right', format: 'yMd', editType: 'datepickeredit' })),
                    React.createElement(ej2_react_grids_1.Inject, { services: [ej2_react_grids_1.Sort, ej2_react_grids_1.Edit, ej2_react_grids_1.Toolbar, ej2_react_grids_1.VirtualScroll, ej2_react_grids_1.AdvancedFilter, ej2_react_grids_1.Freeze] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the Advanced Filter feature of the Data Grid, providing a Query Builder-based interface for creating complex filtering criteria. Users can filter records using multiple conditions and combine them with logical operators such as \"AND\" and \"OR\" to achieve precise results.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "In this demo, the Advanced Filter dialog is opened from the toolbar by enabling the ",
                    React.createElement("code", null, "allowAdvancedFiltering"),
                    " property and adding ",
                    React.createElement("code", null, "AdvancedFilter"),
                    " to the toolbar items. The Query Builder interface allows users to filter records by defining conditions and rule groups, which are applied to the grid when the \"Apply\" action is performed."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Injecting Module:")),
                React.createElement("p", null,
                    "Grid component features are segregated into individual feature-wise modules. To use the Advanced Filter feature, inject the ",
                    React.createElement("code", null, "AdvancedFilter"),
                    " module into the ",
                    React.createElement("code", null, "services"),
                    "."),
                React.createElement("p", null,
                    "More information on the filter configuration can be found in this",
                    React.createElement("a", { target: '_blank', href: 'https://ej2.syncfusion.com/react/documentation/grid/filtering.html' }, " documentation section"),
                    "."),
                React.createElement("p", null,
                    "Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-data-grid" }, " React Data Grid component"),
                    " page."))));
    };
    return AdvancedFiltering;
}(sample_base_1.SampleBase));
exports.AdvancedFiltering = AdvancedFiltering;
exports.default = AdvancedFiltering;
