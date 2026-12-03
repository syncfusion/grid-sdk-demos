"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_treegrid_1 = require("@syncfusion/ej2-react-treegrid");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var SAMPLE_CSS = "\n.fluent2,\n.fluent2-dark,\n.fluent2-highcontrast {\n    #columnddl .e-input-group {\n        width: 140px !important;\n    }\n}";
var Editing = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var treegridObj = (0, react_1.useRef)(null);
    var toolbarOptions = [
        "Add",
        "Delete",
        "Update",
        "Cancel",
        "Indent",
        "Outdent",
    ];
    var editSettings = {
        allowEditing: true,
        allowAdding: true,
        allowDeleting: true,
        mode: "Row",
        newRowPosition: "Below",
    };
    var validationRule = { required: true };
    var validationRule1 = { date: ['M/d/yyyy', 'Please enter a valid date'] };
    var validationRule2 = { required: true, number: true };
    var editparams2 = { params: { format: "n" } };
    var editparams3 = { params: { format: 'M/d/yyyy' } };
    var pageSettings = { pageCount: 5 };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("style", null, SAMPLE_CSS),
        React.createElement("div", { className: "control-section" },
            React.createElement(ej2_react_treegrid_1.TreeGridComponent, { dataSource: data_1.sampleData, treeColumnIndex: 1, childMapping: "subtasks", height: "350", allowPaging: true, selectedRowIndex: 2, editSettings: editSettings, pageSettings: pageSettings, toolbar: toolbarOptions, ref: treegridObj },
                React.createElement(ej2_react_treegrid_1.ColumnsDirective, null,
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "taskID", headerText: "Task ID", width: "90", textAlign: "Right", validationRules: validationRule2, isPrimaryKey: true }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "taskName", headerText: "Task Name", width: "220", validationRules: validationRule }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "startDate", headerText: "Start Date", width: "160", textAlign: "Right", editType: "datepickeredit", format: "yMd", edit: editparams3, validationRules: validationRule1 }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "endDate", headerText: "End Date", width: "160", textAlign: "Right", editType: "datepickeredit", format: "yMd", edit: editparams3, validationRules: validationRule1 }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "duration", headerText: "Duration", width: "140", editType: "numericedit", textAlign: "Right", validationRules: validationRule2, edit: editparams2 })),
                React.createElement(ej2_react_treegrid_1.Inject, { services: [ej2_react_treegrid_1.Page, ej2_react_treegrid_1.Edit, ej2_react_treegrid_1.Toolbar, ej2_react_treegrid_1.RowDD] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates CRUD operations in Tree Grid. You can perform CRUD operations as follows,"),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("code", null, "Add"),
                    " - To add new record, click Add toolbar button",
                    " "),
                React.createElement("li", null,
                    React.createElement("code", null, "Edit"),
                    " - To edit record, double click a row or click toolbar Edit button after selected a row",
                    " "),
                React.createElement("li", null,
                    React.createElement("code", null, "Delete"),
                    " - To delete record, click toolbar Delete button after selected a row",
                    " "),
                React.createElement("li", null,
                    React.createElement("code", null, "Update"),
                    ",",
                    React.createElement("code", null, "Cancel"),
                    " - You can save or discard changes by click toolbar Update and cancel button respectively"),
                React.createElement("li", null,
                    React.createElement("code", null, "Indent"),
                    " - Indents the record to one level of hierarchy."),
                React.createElement("li", null,
                    React.createElement("code", null, "Outdent"),
                    " - Outdent the record to one level of hierarchy."))),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "The Tree Grid supports CRUD operations. This CRUD operations can be configured in Tree Grid using editSettings. Also, it has different modes to manipulate the datasource."),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("code", null, "Row")),
                React.createElement("li", null,
                    React.createElement("code", null, "Cell")),
                React.createElement("li", null,
                    React.createElement("code", null, "Batch")),
                React.createElement("li", null,
                    React.createElement("code", null, "Dialog"))),
            React.createElement("p", null, "In this demo, Row mode is enabled for editing. You can start editing any row by double clicking on it or clicking on toolbar\u2019s Edit button, then the currently selected row will be changed to edited state. You can change the row values and save edited data to the datasource."),
            React.createElement("p", null, "Injecting Module:"),
            React.createElement("p", null,
                "Tree Grid features are segregated into individual feature-wise modules. To use editing feature, we need to inject",
                React.createElement("code", null, "Edit"),
                " module into the ",
                React.createElement("code", null, "services"),
                "."),
            React.createElement("p", null,
                "To use indent and outdent feature, we need to inject",
                React.createElement("code", null, "RowDD"),
                " module into the ",
                React.createElement("code", null, "services"),
                "."),
            React.createElement("p", null,
                "More information on the selection configuration can be found in this ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/treegrid/editing/row-editing" }, "documentation section"),
                "."),
            React.createElement("p", null,
                "Looking for the full React Tree Grid component overview, features, pricing, and documentation? Visit our ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-tree-grid" }, "React Tree Grid component"),
                " page."))));
};
exports.default = Editing;
