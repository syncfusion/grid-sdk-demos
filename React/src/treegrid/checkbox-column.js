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
exports.CheckboxSelection = void 0;
var React = require("react");
var ej2_react_treegrid_1 = require("@syncfusion/ej2-react-treegrid");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var SAMPLE_CSS = "\n.e-bigger.bootstrap5 .e-treegrid .e-hierarchycheckbox .e-frame,\n.e-bigger.bootstrap5-dark .e-treegrid .e-hierarchycheckbox .e-frame,\n.e-bigger.bootstrap4 .e-treegrid .e-hierarchycheckbox .e-frame {\nheight: 17px;\nwidth: 17px;\n}\n.checkboxprop {\npadding-bottom: 8px;\n}\n.checkboxprop > .checkboxmode {\ndisplay: flex;\nalign-items: center;\ngap: 12px;\n}\n.checkboxprop > .checkboxmode > span {\ndisplay: inline-block;\nfont-size: 14px;\nwhite-space: nowrap;\n}\n.checkboxprop > .checkboxmode > .checkboxmode {\ndisplay: block;\nflex: 0 0 180px;\nwidth: 180px;\n}\n.checkboxprop .e-dropdownlist {\nwidth: 100% !important;\n}\n.status-badge {\ndisplay: inline-block;\npadding: 4px 10px;\nborder-radius: 12px;\nfont-size: 12px;\nfont-weight: 600;\n}\n.completed {\nbackground: #dcfce7;\ncolor: #15803d;\n}\n.in-progress {\nbackground: #dbeafe;\ncolor: #1d4ed8;\n}\n.not-started {\nbackground: #f3f4f6;\ncolor: #4b5563;\n}\n.under-review {\nbackground: #fef3c7;\ncolor: #b45309;\n}\n.blocked {\nbackground: #fee2e2;\ncolor: #dc2626;\n}\n";
/**
* Hierarchy Checkbox Mode TreeGrid sample.
*/
var CheckboxSelection = /** @class */ (function (_super) {
    __extends(CheckboxSelection, _super);
    function CheckboxSelection() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.treeGridObj = null;
        _this.hierarchyModeData = [
            { id: 'Self', name: 'Self' },
            { id: 'Hierarchy', name: 'Hierarchy' },
            {
                id: 'FilteredHierarchy',
                name: 'Filtered Hierarchy'
            }
        ];
        _this.hierarchyModeFields = {
            text: 'name',
            value: 'id'
        };
        _this.editSettings = {
            allowDeleting: true,
        };
        return _this;
    }
    CheckboxSelection.prototype.hierarchyModeChange = function (args) {
        if (!this.treeGridObj) {
            return;
        }
        if (args.value === 'Hierarchy') {
            this.treeGridObj.hierarchyCheckboxMode = 'hierarchy';
        }
        else if (args.value === 'FilteredHierarchy') {
            this.treeGridObj.hierarchyCheckboxMode =
                'filteredHierarchy';
        }
        else {
            this.treeGridObj.hierarchyCheckboxMode = 'self';
        }
        this.treeGridObj.dataBind();
    };
    CheckboxSelection.prototype.queryCellInfo = function (args) {
        var _a;
        if (((_a = args.column) === null || _a === void 0 ? void 0 : _a.field) !== 'status' ||
            !args.cell ||
            !args.data) {
            return;
        }
        var taskData = args.data;
        var statusClass = taskData.status
            .toLowerCase()
            .replace(/\s+/g, '-');
        args.cell.innerHTML = "\n<span class=\"status-badge ".concat(statusClass, "\">\n").concat(taskData.status, "\n</span>\n");
    };
    CheckboxSelection.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("style", null, SAMPLE_CSS),
            React.createElement("div", { className: "control-section" },
                React.createElement("div", null,
                    React.createElement("div", { className: "checkboxprop" },
                        React.createElement("div", { className: "checkboxmode" },
                            React.createElement("span", null, "Hierarchy Checkbox Mode"),
                            React.createElement("div", { className: "checkboxmode" },
                                React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "hierarchyModes", dataSource: this.hierarchyModeData, fields: this.hierarchyModeFields, value: "Self", width: "180px", change: this
                                        .hierarchyModeChange
                                        .bind(this), htmlAttributes: {
                                        tabindex: '1'
                                    } })))),
                    React.createElement(ej2_react_treegrid_1.TreeGridComponent, { id: "TreeGrid", ref: function (treeGrid) {
                            _this.treeGridObj = treeGrid;
                        }, dataSource: data_1.showCheckBoxData, childMapping: "subTasks", treeColumnIndex: 1, hierarchyCheckboxMode: "self", toolbar: ['Search', 'Delete'], allowFiltering: true, editSettings: this.editSettings, height: 380, queryCellInfo: this.queryCellInfo.bind(this) },
                        React.createElement(ej2_react_treegrid_1.ColumnsDirective, null,
                            React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "taskID", visible: false, isPrimaryKey: true }),
                            React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "taskName", headerText: "Task Name", width: 270, showCheckbox: true }),
                            React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "assignee", headerText: "Employee", width: 180 }),
                            React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "designation", headerText: "Designation", width: 220 }),
                            React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "priority", headerText: "Priority", width: 140 }),
                            React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "status", headerText: "Status", width: 120, textAlign: "Center" }),
                            React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "progress", headerText: "Progress", width: 120, textAlign: "Right" })),
                        React.createElement(ej2_react_treegrid_1.Inject, { services: [ej2_react_treegrid_1.Filter, ej2_react_treegrid_1.Toolbar, ej2_react_treegrid_1.Edit] })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates hierarchical checkbox selection in the TreeGrid using the ",
                    React.createElement("code", null, "hierarchyCheckboxMode"),
                    " property.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "Checkboxes are displayed in the Tree Grid tree column by enabling the",
                    React.createElement("code", null,
                        React.createElement("a", { target: "_blank", className: "code", href: "https://ej2.syncfusion.com/react/documentation/api/treegrid/treegridcolumn#showcheckbox" }, "showCheckbox")),
                    "property. The checkbox selection behavior across hierarchical records is controlled through the",
                    React.createElement("code", null,
                        React.createElement("a", { target: "_blank", className: "code", href: "https://ej2.syncfusion.com/react/documentation/api/treegrid/#hierarchycheckboxmode" }, "hierarchyCheckboxMode")),
                    "property."),
                React.createElement("p", null,
                    "In ",
                    React.createElement("strong", null, "self"),
                    " mode, selecting a checkbox affects only the clicked row. In ",
                    React.createElement("strong", null, "hierarchy"),
                    " mode, selecting a parent row automatically selects all its child rows, and changes made to child rows are reflected in their parent rows. The ",
                    React.createElement("strong", null, "filteredHierarchy"),
                    " mode behaves similarly to hierarchy mode but applies selection only to the rows currently visible after filtering or searching."),
                React.createElement("p", null, "On touch-enabled devices, checkboxes can be selected or cleared by tapping them directly."),
                React.createElement("p", null,
                    "More information on checkbox column can be found in this",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/treegrid/columns/columns#checkbox-column" }, " documentation section"),
                    "."),
                React.createElement("p", null,
                    "Looking for the full React Tree Grid component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-tree-grid" }, " React Tree Grid component "),
                    "page."))));
    };
    return CheckboxSelection;
}(sample_base_1.SampleBase));
exports.CheckboxSelection = CheckboxSelection;
exports.default = CheckboxSelection;
