"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
function AdvancedFiltering() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var gridInstance;
    var initialAdvancedFilterRule = {
        condition: 'and',
        rules: [{
                field: 'Status',
                label: 'Status',
                type: 'string',
                operator: 'notequal',
                value: 'done'
            }]
    };
    var advancedFilterSettings = {
        queryBuilderSettings: {
            rule: initialAdvancedFilterRule
        }
    };
    var actionBegin = function (args) {
        if (!gridInstance) {
            return;
        }
        var hideColumns = function (visible) {
            var fields = ['Title', 'TypeofRequest', 'CreatedDate'];
            fields.forEach(function (field) {
                var column = gridInstance.getColumnByField(field);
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
    function load(args) {
        if (args) {
            args.enableSeamlessScrolling = true;
        }
    }
    var toolbarOptions = ['Edit', 'Delete', 'AdvancedFilter'];
    var editSettings = { allowEditing: true, allowDeleting: true, mode: 'Dialog' };
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section row' },
            React.createElement(ej2_react_grids_1.GridComponent, { ref: function (grid) { return (gridInstance = grid); }, dataSource: data_1.ticketdata, enableVirtualization: true, allowSorting: true, load: load.bind(this), allowAdvancedFiltering: true, toolbar: toolbarOptions, rowHeight: 45, editSettings: editSettings, pageSettings: { pageSize: 50 }, height: 400, advancedFilterSettings: advancedFilterSettings, actionBegin: actionBegin },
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
}
exports.default = AdvancedFiltering;
