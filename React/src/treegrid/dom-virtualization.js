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
exports.App = void 0;
var React = require("react");
var ej2_react_treegrid_1 = require("@syncfusion/ej2-react-treegrid");
var data_1 = require("./data");
require("./dom-virtualization.css");
var App = /** @class */ (function (_super) {
    __extends(App, _super);
    function App() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.statusTemplate = function (args) {
            var status = (args.StockStatus || '').toLowerCase();
            var cssClass = 'rg-badge-stock-available';
            if (status.indexOf('discontinued') === 0) {
                cssClass = 'rg-badge-stock-discontinued';
            }
            else if (status.indexOf('low stock') === 0) {
                cssClass = 'rg-badge-stock-low';
            }
            else if (status.indexOf('out of stock') === 0) {
                cssClass = 'rg-badge-stock-out';
            }
            return (React.createElement("div", { className: "rg-badge ".concat(cssClass) }, args.StockStatus));
        };
        _this.regionTemplate = function (args) {
            var region = args.Region || '';
            var flagSvg;
            switch (region) {
                case 'United States':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#B22234" }),
                        React.createElement("rect", { y: "0", width: "20", height: "2", fill: "#fff" }),
                        React.createElement("rect", { y: "4", width: "20", height: "2", fill: "#fff" }),
                        React.createElement("rect", { y: "8", width: "20", height: "2", fill: "#fff" }),
                        React.createElement("rect", { y: "12", width: "20", height: "2", fill: "#fff" }),
                        React.createElement("rect", { width: "8", height: "8", fill: "#3C3B6E" })));
                    break;
                case 'Canada':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#fff" }),
                        React.createElement("rect", { width: "5", height: "14", fill: "#D52B1E" }),
                        React.createElement("rect", { x: "15", width: "5", height: "14", fill: "#D52B1E" }),
                        React.createElement("path", { d: "M10,5 L10.5,7 L9,7.5 L10.5,8 L10,10 L11,8.5 L12,10 L11.5,8 L13,7.5 L11.5,7 L12,5 L11,6.5 Z", fill: "#D52B1E" })));
                    break;
                case 'United Kingdom':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#012169" }),
                        React.createElement("path", { d: "M0 0L20 14M20 0L0 14", stroke: "#FFF", strokeWidth: "3" }),
                        React.createElement("path", { d: "M10 0V14M0 7H20", stroke: "#FFF", strokeWidth: "4" }),
                        React.createElement("path", { d: "M10 0V14M0 7H20", stroke: "#C8102E", strokeWidth: "2" })));
                    break;
                case 'France':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "7", height: "14", fill: "#0055A4" }),
                        React.createElement("rect", { x: "7", width: "6", height: "14", fill: "#FFF" }),
                        React.createElement("rect", { x: "13", width: "7", height: "14", fill: "#EF4135" })));
                    break;
                case 'Australia':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#012169" }),
                        React.createElement("rect", { width: "8", height: "6", fill: "#012169" }),
                        React.createElement("path", { d: "M0,0 L8,6 M8,0 L0,6", stroke: "#fff", strokeWidth: "1.2" }),
                        React.createElement("path", { d: "M4,0 L4,6 M0,3 L8,3", stroke: "#fff", strokeWidth: "2" }),
                        React.createElement("path", { d: "M4,0 L4,6 M0,3 L8,3", stroke: "#C8102E", strokeWidth: "1.2" }),
                        React.createElement("circle", { cx: "15", cy: "10", r: "1", fill: "#fff" }),
                        React.createElement("circle", { cx: "13", cy: "8", r: "0.8", fill: "#fff" }),
                        React.createElement("circle", { cx: "17", cy: "8", r: "0.8", fill: "#fff" })));
                    break;
                case 'Japan':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#fff" }),
                        React.createElement("circle", { cx: "10", cy: "7", r: "4", fill: "#BC002D" })));
                    break;
                case 'Germany':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "4.67", fill: "#000" }),
                        React.createElement("rect", { y: "4.67", width: "20", height: "4.67", fill: "#DD0000" }),
                        React.createElement("rect", { y: "9.34", width: "20", height: "4.66", fill: "#FFCE00" })));
                    break;
                case 'Singapore':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "7", fill: "#EF3340" }),
                        React.createElement("rect", { y: "7", width: "20", height: "7", fill: "#FFF" }),
                        React.createElement("circle", { cx: "6", cy: "4", r: "2.2", fill: "#FFF" }),
                        React.createElement("circle", { cx: "7", cy: "4", r: "1.7", fill: "#EF3340" })));
                    break;
                case 'Brazil':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#009B3A" }),
                        React.createElement("polygon", { points: "10,2 17,7 10,12 3,7", fill: "#FFDF00" }),
                        React.createElement("circle", { cx: "10", cy: "7", r: "2.5", fill: "#002776" })));
                    break;
                case 'Netherlands':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "4.67", fill: "#AE1C28" }),
                        React.createElement("rect", { y: "4.67", width: "20", height: "4.67", fill: "#FFFFFF" }),
                        React.createElement("rect", { y: "9.34", width: "20", height: "4.66", fill: "#21468B" })));
                    break;
                case 'South Korea':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#FFFFFF" }),
                        React.createElement("circle", { cx: "10", cy: "6", r: "2.3", fill: "#CD2E3A" }),
                        React.createElement("path", { d: "M10 6a2.3 2.3 0 0 0 0 4.6a1.15 1.15 0 1 1 0-2.3a1.15 1.15 0 1 0 0-2.3", fill: "#0047A0" })));
                    break;
                case 'Switzerland':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#D52B1E" }),
                        React.createElement("rect", { x: "8", y: "3", width: "4", height: "8", fill: "#FFFFFF" }),
                        React.createElement("rect", { x: "6", y: "5", width: "8", height: "4", fill: "#FFFFFF" })));
                    break;
                case 'Sweden':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#006AA7" }),
                        React.createElement("rect", { x: "6", width: "2", height: "14", fill: "#FECC00" }),
                        React.createElement("rect", { y: "6", width: "20", height: "2", fill: "#FECC00" })));
                    break;
                case 'Italy':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "6.67", height: "14", fill: "#009246" }),
                        React.createElement("rect", { x: "6.67", width: "6.66", height: "14", fill: "#FFFFFF" }),
                        React.createElement("rect", { x: "13.33", width: "6.67", height: "14", fill: "#CE2B37" })));
                    break;
                case 'Spain':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#AA151B" }),
                        React.createElement("rect", { y: "3", width: "20", height: "8", fill: "#F1BF00" })));
                    break;
                case 'India':
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "4.67", fill: "#FF9933" }),
                        React.createElement("rect", { y: "4.67", width: "20", height: "4.67", fill: "#FFFFFF" }),
                        React.createElement("rect", { y: "9.34", width: "20", height: "4.66", fill: "#138808" }),
                        React.createElement("circle", { cx: "10", cy: "7", r: "1.2", fill: "none", stroke: "#000080", strokeWidth: "0.4" })));
                    break;
                default:
                    flagSvg = (React.createElement("svg", { width: "20", height: "14", viewBox: "0 0 20 14" },
                        React.createElement("rect", { width: "20", height: "14", fill: "#6b7280" })));
            }
            return (React.createElement("div", { className: "rg-region" },
                React.createElement("span", { className: "rg-region-flag" }, flagSvg),
                React.createElement("span", null, region)));
        };
        return _this;
    }
    App.prototype.render = function () {
        if (data_1.domVirtualizationData.length === 0) {
            (0, data_1.domVirtualizationDataSource)();
        }
        return (React.createElement("div", null,
            React.createElement(ej2_react_treegrid_1.TreeGridComponent, { dataSource: data_1.domVirtualizationData, treeColumnIndex: 1, idMapping: "ItemID", parentIdMapping: "ParentItemID", enableDomVirtualization: true, domVirtualizationSettings: { rowBuffer: 20 }, pageSettings: { pageSize: 100 }, allowSorting: true, enableVirtualization: true, height: "400", rowHeight: 50, clipMode: "EllipsisWithTooltip" },
                React.createElement(ej2_react_treegrid_1.ColumnsDirective, null,
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "ItemID", headerText: "ID", width: "110", textAlign: "Right", isPrimaryKey: true }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "ItemName", headerText: "Inventory Name", width: "320" }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "Category", headerText: "Category", width: "200" }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "Region", headerText: "Location", width: "220", template: this.regionTemplate }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "Supplier", headerText: "Supplier", width: "240" }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "StockStatus", headerText: "Stock Status", width: "180", template: this.statusTemplate }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "Quantity", headerText: "Quantity", width: "120", textAlign: "Right" }),
                    React.createElement(ej2_react_treegrid_1.ColumnDirective, { field: "UnitPrice", headerText: "Unit Price", width: "130", textAlign: "Right", format: { format: 'C2', currency: 'USD' } })),
                React.createElement(ej2_react_treegrid_1.Inject, { services: [ej2_react_treegrid_1.DomVirtualization, ej2_react_treegrid_1.Sort] })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "DOM virtualization is a performance optimization feature that renders only the visible rows within the Tree Grid viewport instead of rendering the entire dataset. This significantly improves performance when working with large volumes of hierarchical data.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "With DOM virtualization enabled, the Tree Grid calculates the content height and renders only the necessary ",
                    React.createElement("code", null, "tr"),
                    " elements for the visible portion of the control. As the user scrolls, previously rendered rows are replaced with newly required rows, ensuring that only a minimal number of DOM elements are maintained at any time.This improves rendering speed and memory usage for large datasets. "),
                React.createElement("p", null,
                    React.createElement("strong", null, "Injecting Module:")),
                React.createElement("p", null,
                    "Tree Grid features are organized into individual feature-specific modules. To use the DomVirtualization functionality, inject ",
                    React.createElement("code", null, " DomVirtualization "),
                    " module into the ",
                    React.createElement("code", null, "services"),
                    "."),
                React.createElement("p", null,
                    " DOM virtualization is enabled by setting the ",
                    React.createElement("code", null, "enableDomVirtualization"),
                    " property to ",
                    React.createElement("code", null, "true"),
                    ". This demo loads 100,000 hierarchical records using DOM virtualization. Row virtualization is enabled using the ",
                    React.createElement("code", null, "enableVirtualization"),
                    " property. "),
                React.createElement("p", null,
                    "More information on the DomVirtualization can be found in ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/treegrid/virtual-scroll", "aria-label": "Navigate to the documentation for virtual-scroll in React TreeGrid control" }, "documentation "),
                    " section."),
                React.createElement("p", null,
                    "Looking for the full React Tree Grid component overview, features, pricing, and documentation? Visit our ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-tree-grid" }, "React Tree Grid component"),
                    " page."))));
    };
    return App;
}(React.Component));
exports.App = App;
exports.default = App;
