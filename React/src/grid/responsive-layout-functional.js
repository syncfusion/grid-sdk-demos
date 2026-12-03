"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
// custom code end
function Responsive() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    // custom code start
    var SAMPLE_CSS = "\n  .e-bigger.e-responsive-dialog .e-dlg-content {\n    padding: 16px;\n  }\n\n  /* The device with borders */\n  .e-mobile-layout {\n    position: relative;\n    width: 360px;\n    height: 640px;\n    margin: auto;\n    border: 16px #f4f4f4 solid;\n    border-top-width: 60px;\n    border-bottom-width: 60px;\n    border-radius: 36px;\n    box-shadow: 0 0px 2px rgb(144 144 144), 0 0px 10px rgb(0 0 0 / 16%);\n  }\n\n  .tailwind-dark .e-mobile-layout,\n  .material-dark .e-mobile-layout,\n  .fabric-dark .e-mobile-layout,\n  .bootstrap-dark .e-mobile-layout,\n  .bootstrap5-dark .e-mobile-layout {\n    border: 16px rgb(255 255 255 / 10%) solid;\n    border-top-width: 60px;\n    border-bottom-width: 60px;\n  }\n\n  /* The horizontal line on the top of the device */\n  .e-mobile-layout:before {\n    content: '';\n    display: block;\n    width: 60px;\n    height: 5px;\n    position: absolute;\n    top: -30px;\n    left: 50%;\n    transform: translate(-50%, -50%);\n    background: #ebebeb;\n    border-radius: 10px;\n  }\n\n  .tailwind-dark .e-mobile-layout::before,\n  .tailwind-dark .e-mobile-layout::after,\n  .material-dark .e-mobile-layout::before,\n  .material-dark .e-mobile-layout::after,\n  .fabric-dark .e-mobile-layout::before,\n  .fabric-dark .e-mobile-layout::after,\n  .bootstrap-dark .e-mobile-layout::before,\n  .bootstrap-dark .e-mobile-layout::after,\n  .bootstrap5-dark .e-mobile-layout::before,\n  .bootstrap5-dark .e-mobile-layout::after {\n    background: rgb(255 255 255  / 20%);\n  }\n\n  /* The circle on the bottom of the device */\n  .e-mobile-layout:after {\n    content: '';\n    display: block;\n    width: 35px;\n    height: 35px;\n    position: absolute;\n    left: 50%;\n    bottom: -65px;\n    transform: translate(-50%, -50%);\n    background: #e8e8e8;\n    border-radius: 50%;\n  }\n\n  /* The screen (or content) of the device */\n  .e-mobile-layout .e-mobile-content {\n    overflow: hidden;\n    width: 328px;\n    height: 100%;\n    background: transparent;\n    border: 0px solid #dddddd;\n  }\n\n  .highcontrast .e-mobile-layout {\n      border: 16px #000000 solid;\n      border-top-width: 60px;\n      border-bottom-width: 60px;\n      box-shadow: -1px 2px white, -2px -2px white, 2px -2px white, 2px 1px white;\n  }";
    var desktopToolbar = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'];
    var mobileToolbar = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Search', 'ColumnChooser'];
    var desktopEditSettings = { allowEditing: true, allowAdding: true, allowDeleting: true };
    var mobileEditSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Dialog' };
    var productIdRules = { required: true, number: true };
    var productNameRules = { required: true };
    var priceRules = { required: true, number: true };
    var renderingMode = 'Vertical';
    var filterOptions = { type: 'CheckBox', enableInfiniteScrolling: true };
    var _a = React.useState(false), isMobileLayout = _a[0], setIsMobileLayout = _a[1];
    var _b = React.useState([]), salesData = _b[0], setSalesData = _b[1];
    function onChange(e) {
        setIsMobileLayout(e.checked);
    }
    ;
    React.useEffect(function () {
        (0, data_1.createSalesDataSource)();
        setSalesData(__spreadArray([], data_1.salesDataSource, true));
    }, []);
    function load() {
        var mobileContent = document.getElementsByClassName('e-mobile-content')[0];
        if (mobileContent) {
            this.adaptiveDlgTarget = mobileContent;
        }
    }
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement("div", { id: "responsive-layout-container", style: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' } },
                React.createElement("label", { htmlFor: "responsive-layout-checkbox" }, " Switch To Mobile View "),
                React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "responsive-layout-checkbox", change: onChange, "aria-label": "Responsive Mobile Layout" })),
            React.createElement("div", null,
                !isMobileLayout && (React.createElement(ej2_react_grids_1.GridComponent, { id: "desktopgrid", dataSource: salesData, height: "600", allowFiltering: true, allowSorting: true, showColumnChooser: true, enableInfiniteScrolling: true, filterSettings: filterOptions, toolbar: desktopToolbar, editSettings: desktopEditSettings, pageSettings: { pageSize: 50 } },
                    React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductId', headerText: 'Product ID', isPrimaryKey: true, validationRules: productIdRules, width: '130', textAlign: 'Right' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductName', headerText: 'Product Name', validationRules: productNameRules, width: '200' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'GrossAmount', headerText: 'Gross Amount', width: '180', format: 'C2', textAlign: 'Right' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'NetAmount', headerText: 'Net Amount', width: '180', format: 'C2', textAlign: 'Right' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProfitMargin', headerText: 'Profit (%)', width: '180', textAlign: 'Right' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'AchievementPercent', headerText: 'Achievement (%)', width: '190', textAlign: 'Right' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'SalesQty', headerText: 'Sales Quantity', width: '150', textAlign: 'Right' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'UnitPrice', headerText: 'Price', width: '120', validationRules: priceRules, format: 'C2', textAlign: 'Right' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Month', headerText: 'Month', editType: "dropdownedit", width: '120' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Category', headerText: 'Category', width: '130' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'SubCategory', headerText: 'Sub Category', width: '150', visible: false }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Brand', headerText: 'Brand', width: '120' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'City', headerText: 'City', width: '130' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'State', headerText: 'State', width: '120' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Country', headerText: 'Country', editType: "dropdownedit", width: '160' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Region', headerText: 'Region', width: '120' })),
                    React.createElement(ej2_react_grids_1.Inject, { services: [ej2_react_grids_1.Filter, ej2_react_grids_1.Sort, ej2_react_grids_1.Edit, ej2_react_grids_1.Toolbar, ej2_react_grids_1.InfiniteScroll, ej2_react_grids_1.ColumnChooser] }))),
                isMobileLayout && (React.createElement("div", null,
                    React.createElement("style", null, SAMPLE_CSS),
                    React.createElement("div", { className: "e-adaptive-demo e-bigger" },
                        React.createElement("div", { className: "e-mobile-layout" },
                            React.createElement("div", { className: "e-mobile-content" },
                                React.createElement(ej2_react_grids_1.GridComponent, { id: "mobilegrid", dataSource: salesData, height: "460", enableAdaptiveUI: true, rowRenderingMode: renderingMode, allowFiltering: true, allowSorting: true, showColumnChooser: true, enableInfiniteScrolling: true, filterSettings: filterOptions, toolbar: mobileToolbar, editSettings: mobileEditSettings, pageSettings: { pageSize: 50 }, load: load },
                                    React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductId', headerText: 'Product ID', isPrimaryKey: true, validationRules: productIdRules, width: '130' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductName', headerText: 'Product Name', validationRules: productNameRules, width: '200' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'GrossAmount', headerText: 'Gross Amount', width: '180', visible: false, format: 'C2' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'NetAmount', headerText: 'Net Amount', width: '180', visible: false, format: 'C2' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProfitMargin', headerText: 'Profit (%)', width: '180', visible: false }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'AchievementPercent', headerText: 'Achievement (%)', visible: false, width: '190' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'SalesQty', headerText: 'Sales Quantity', width: '150', visible: false }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'UnitPrice', headerText: 'Price', width: '120', validationRules: priceRules, format: 'C2' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Month', headerText: 'Month', editType: "dropdownedit", visible: false, width: '120' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Category', headerText: 'Category', width: '130' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'SubCategory', headerText: 'Sub Category', width: '150', visible: false }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Brand', headerText: 'Brand', width: '120' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'City', headerText: 'City', visible: false, width: '130' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'State', headerText: 'State', visible: false, width: '120' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Country', headerText: 'Country', editType: "dropdownedit", visible: false, width: '160' }),
                                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Region', headerText: 'Region', visible: false, width: '120' })),
                                    React.createElement(ej2_react_grids_1.Inject, { services: [ej2_react_grids_1.Filter, ej2_react_grids_1.Sort, ej2_react_grids_1.Edit, ej2_react_grids_1.Toolbar, ej2_react_grids_1.InfiniteScroll, ej2_react_grids_1.ColumnChooser] })))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to render the Grid in desktop and mobile views, with the desktop displaying more columns and the mobile showing priority columns.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null,
                    "In this demo, the Grid initially renders in desktop view with all columns visible. Selecting ",
                    React.createElement("strong", null, "Switch To Mobile View"),
                    " displays the Grid inside a simulated mobile device frame, showing only priority columns controlled by the ",
                    React.createElement("code", null, "visible"),
                    " property, with ",
                    React.createElement("code", null, "enableAdaptiveUI"),
                    " enabled and ",
                    React.createElement("code", null, "rowRenderingMode"),
                    " set to ",
                    React.createElement("code", null, "Vertical"),
                    ". Clearing the checkbox restores the standard desktop Grid layout."),
                React.createElement("p", null, "Both layouts support sorting, filtering, and infinite scrolling, editing, and column chooser, through the Grid toolbar."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Injecting Module:")),
                React.createElement("p", null,
                    "Grid features are provided through individual modules. To enable filtering, sorting, editing, column chooser, and infinite scrolling, inject the ",
                    React.createElement("code", null, "Filter"),
                    ", ",
                    React.createElement("code", null, "Sort"),
                    ", ",
                    React.createElement("code", null, "Edit"),
                    ", ",
                    React.createElement("code", null, "Toolbar"),
                    ", ",
                    React.createElement("code", null, "ColumnChooser"),
                    ", and ",
                    React.createElement("code", null, "InfiniteScroll"),
                    ", modules into the component providers."),
                React.createElement("p", null,
                    "Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-data-grid" }, " React Data Grid component"),
                    " page.")))));
}
exports.default = Responsive;
