"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_treegrid_1 = require("@syncfusion/ej2-react-treegrid");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var SAMPLE_CSS = "\n.checkboxprop {\npadding-bottom: 8px;\n}\n/* Outer wrapper containing label and dropdown */\n.checkboxprop > .checkboxmode {\ndisplay: flex;\nalign-items: center;\ngap: 12px;\n}\n/* Label */\n.checkboxprop > .checkboxmode > span {\ndisplay: inline-block;\nwhite-space: nowrap;\nfont-size: 14px;\n}\n/* Inner dropdown wrapper */\n.checkboxprop > .checkboxmode > .checkboxmode {\ndisplay: block;\nwidth: 180px;\nflex: 0 0 180px;\n}\n/* Ensure the Syncfusion dropdown uses the wrapper width */\n.checkboxprop .e-dropdownlist {\nwidth: 100% !important;\n}\n.e-bigger.bootstrap5 .e-treegrid .e-hierarchycheckbox .e-frame,\n.e-bigger.bootstrap5-dark .e-treegrid .e-hierarchycheckbox .e-frame,\n.e-bigger.bootstrap4 .e-treegrid .e-hierarchycheckbox .e-frame {\nheight: 17px;\nwidth: 17px;\n}\n.checkboxprop {\npadding-bottom: 5px;\n}\n.checkboxmode {\ndisplay: inline-block;\npadding-right: 5px;\n}\n.status-badge {\npadding: 4px 10px;\nborder-radius: 12px;\nfont-size: 12px;\nfont-weight: 600;\ndisplay: inline-block;\n}\n.completed {\nbackground: #dcfce7;\ncolor: #15803d;\n}\n.in-progress {\nbackground: #dbeafe;\ncolor: #1d4ed8;\n}\n.not-started {\nbackground: #f3f4f6;\ncolor: #4b5563;\n}\n.under-review {\nbackground: #fef3c7;\ncolor: #b45309;\n}\n.blocked {\nbackground: #fee2e2;\ncolor: #dc2626;\n}\n";
var hierarchyModeData = [
    {
        id: 'Self',
        name: 'Self'
    },
    {
        id: 'Hierarchy',
        name: 'Hierarchy'
    },
    {
        id: 'FilteredHierarchy',
        name: 'Filtered Hierarchy'
    }
];
var hierarchyModeFields = {
    text: 'name',
    value: 'id'
};
var editSettings = {
    allowDeleting: true,
};
/**
* Hierarchy Checkbox Mode TreeGrid sample.
*/
var CheckboxSelection = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var _a = (0, react_1.useState)('self'), hierarchyCheckboxMode = _a[0], setHierarchyCheckboxMode = _a[1];
    var hierarchyModeChange = function (args) {
        if (args.value === 'Hierarchy') {
            setHierarchyCheckboxMode('hierarchy');
        }
        else if (args.value === 'FilteredHierarchy') {
            setHierarchyCheckboxMode('filteredHierarchy');
        }
        else {
            setHierarchyCheckboxMode('self');
        }
    };
    var queryCellInfo = function (args) {
        var _a;
        if (((_a = args.column) === null || _a === void 0 ? void 0 : _a.field) !== 'status' ||
            !args.cell) {
            return;
        }
        var taskData = args.data;
        var statusClass = taskData.status
            .toLowerCase()
            .replace(/\s+/g, '-');
        args.cell.innerHTML = "\n<span class=\"status-badge ".concat(statusClass, "\">\n").concat(taskData.status, "\n</span>\n");
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("style", null, SAMPLE_CSS),
        React.createElement("div", { className: "control-section" },
            React.createElement("div", null,
                React.createElement("div", { className: "checkboxprop" },
                    React.createElement("div", { className: "checkboxmode" },
                        React.createElement("span", null, "Hierarchy Checkbox Mode"),
                        React.createElement("div", { className: "checkboxmode" },
                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "hierarchyModes", dataSource: hierarchyModeData, fields: hierarchyModeFields, value: "Self", width: "180px", change: hierarchyModeChange, htmlAttributes: {
                                    tabindex: '1'
                                } })))),
                React.createElement(ej2_react_treegrid_1.TreeGridComponent, { id: "TreeGrid", dataSource: data_1.showCheckBoxData, childMapping: "subTasks", treeColumnIndex: 1, toolbar: ['Search', 'Delete'], allowFiltering: true, height: 380, editSettings: editSettings, hierarchyCheckboxMode: hierarchyCheckboxMode, queryCellInfo: queryCellInfo, "aria-label": "Tree Grid" },
                    React.createElement(ej2_react_treegrid_1.ColumnsDirective, null,
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "taskID", visible: false, isPrimaryKey: true }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "taskName", headerText: "Task Name", width: 270, showCheckbox: true }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "assignee", headerText: "Employee", width: 180 }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "designation", headerText: "Designation", width: 220 }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "priority", headerText: "Priority", width: 140 }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "status", headerText: "Status", width: 120, textAlign: "Center" }),
                        React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "progress", headerText: "Progress", width: 120, textAlign: "Right" })),
                    React.createElement(ej2_react_treegrid_1.Inject, { services: [
                            ej2_react_treegrid_1.Filter,
                            ej2_react_treegrid_1.Toolbar,
                            ej2_react_treegrid_1.Edit
                        ] })))),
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
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/treegrid/columns/columns#checkbox-column" }, "documentation section"),
                "."),
            React.createElement("p", null,
                "Looking for the full React Tree Grid component overview, features, pricing, and documentation? Visit our",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-tree-grid" }, "React Tree Grid component"),
                "page."))));
};
exports.default = CheckboxSelection;
