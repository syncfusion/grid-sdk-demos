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
exports.ProductCatalog = void 0;
var React = require("react");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var ej2_inputs_1 = require("@syncfusion/ej2-inputs");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./product-catalog.css");
var ProductCatalog = /** @class */ (function (_super) {
    __extends(ProductCatalog, _super);
    function ProductCatalog() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.filterSettings = { type: 'Excel' };
        _this.templateOptionsNumericTextBox = {
            create: function () {
                var container = document.createElement('div');
                var label = document.createElement('div');
                label.classList.add('e-cus-label');
                _this.numElement = document.createElement('input');
                _this.numElement.classList.add('e-fltrtemp-focus');
                container.append(label);
                container.append(_this.numElement);
                return container;
            },
            write: function () {
                var numericTextBox = new ej2_inputs_1.NumericTextBox({ format: 'n' });
                numericTextBox.appendTo(_this.numElement);
            },
        };
        // ============================================================================
        // COLUMN TEMPLATES
        // ============================================================================
        _this.productColumnTemplate = function (props) { return (React.createElement("div", { className: "product-cell" },
            React.createElement("img", { src: "src/grid/images/products/".concat(props.ProductName, ".png"), alt: props.ProductName, className: "product-image" }),
            React.createElement("div", { className: "product-copy" },
                React.createElement("div", { className: "product-name" }, props.ProductName),
                React.createElement("div", { className: "product-meta" },
                    React.createElement("span", { className: "product-description" }, props.Description),
                    React.createElement("span", { className: "product-sku" },
                        "SKU: ",
                        props.SKU))))); };
        _this.salesColumnTemplate = function (props) {
            var trend = ((props.SalesMonth3 - props.SalesMonth2) / Math.max(props.SalesMonth2, 1)) * 100;
            return (React.createElement("div", { className: "sales-cell" },
                React.createElement("div", { className: "sales-number" }, props.SalesMonth3),
                React.createElement("div", { className: "sales-growth ".concat(trend >= 0 ? 'positive' : 'negative') },
                    trend >= 0 ? '↑' : '↓',
                    " ",
                    Math.abs(trend).toFixed(1),
                    "%")));
        };
        _this.statusColumnTemplate = function (props) { return (React.createElement("div", { className: "status-cell" },
            React.createElement("span", { className: "status-badge ".concat(props.Status === 'In Stock' ? 'status-badge-success' : 'status-badge-error') }, props.Status),
            React.createElement("div", { className: "status-units" },
                props.Units,
                " units"))); };
        // ============================================================================
        // HEADER TEMPLATE
        // ============================================================================
        _this.headerIcons = {
            ProductName: 'e-icons e-description',
            Category: 'e-icons e-folder',
            SalesMonth3: 'e-icons e-chart',
            Price: 'e-icons e-money',
        };
        _this.headerTemplate = function (props) {
            var iconClass = _this.headerIcons[props.field] || 'e-icons e-list';
            return (React.createElement("div", { className: "custom-header" },
                React.createElement("span", { className: iconClass }),
                React.createElement("span", { className: "header-text" }, props.headerText)));
        };
        // ============================================================================
        // DETAIL (EXPAND ROW) TEMPLATE
        // ============================================================================
        _this.detailTemplate = function (props) {
            var discount = Math.round(((props.OriginalPrice - props.Price) / props.OriginalPrice) * 100);
            return (React.createElement("div", { className: "detail-page" },
                React.createElement("div", { className: "detail-top" },
                    React.createElement("div", { className: "product-detail-wrapper" },
                        React.createElement("div", { className: "detail-grid" },
                            React.createElement("div", { className: "e-card" },
                                React.createElement("div", { className: "e-card-header" },
                                    React.createElement("div", { className: "e-card-header-caption" },
                                        React.createElement("div", { className: "e-card-title" }, "Product Description"))),
                                React.createElement("div", { className: "e-card-content" },
                                    React.createElement("div", { className: "product-description-text" }, props.ProductDescription),
                                    React.createElement("h4", { className: "sub-title" }, "Key Highlights"),
                                    React.createElement("ul", { className: "highlight-list" }, (props.Highlights || []).map(function (item, index) { return (React.createElement("li", { key: index },
                                        React.createElement("span", { className: "bullet" }),
                                        item)); })))),
                            React.createElement("div", { className: "e-card" },
                                React.createElement("div", { className: "e-card-header" },
                                    React.createElement("div", { className: "e-card-header-caption" },
                                        React.createElement("div", { className: "e-card-title" }, "Technical Specifications"))),
                                React.createElement("div", { className: "e-card-content" }, Object.entries(props.Specifications || {}).map(function (_a) {
                                    var key = _a[0], value = _a[1];
                                    return (React.createElement("div", { className: "info-row", key: key },
                                        React.createElement("span", null, key),
                                        React.createElement("span", null, String(value))));
                                }))),
                            React.createElement("div", { className: "e-card" },
                                React.createElement("div", { className: "e-card-header" },
                                    React.createElement("div", { className: "e-card-header-caption" },
                                        React.createElement("div", { className: "e-card-title" }, "Pricing Details"))),
                                React.createElement("div", { className: "e-card-content" },
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Current Price"),
                                        React.createElement("span", { className: "current-price" },
                                            "$",
                                            props.Price.toLocaleString())),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Original Price"),
                                        React.createElement("span", { className: "original-price" },
                                            "$",
                                            props.OriginalPrice.toLocaleString())),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Discount"),
                                        React.createElement("span", { className: "discount-price" },
                                            discount,
                                            "%")),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Cost Price"),
                                        React.createElement("span", { className: "cost-price" },
                                            "$",
                                            props.CostPrice.toLocaleString())),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Profit Margin"),
                                        React.createElement("span", { className: "profit-price" }, props.ProfitMargin)))))))));
        };
        return _this;
    }
    ProductCatalog.prototype.render = function () {
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement(ej2_react_grids_1.GridComponent, { dataSource: data_1.productDetail, height: "520px", allowSorting: true, allowFiltering: true, filterSettings: this.filterSettings, detailTemplate: this.detailTemplate },
                    React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: "ProductID", headerText: "ID", width: "90", isPrimaryKey: true, filterBarTemplate: this.templateOptionsNumericTextBox }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductName', headerText: 'Product', width: "150", defaultValue: 'MacBook Pro 14', template: this.productColumnTemplate, textAlign: 'Center' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Category', headerText: 'Category', width: "110", textAlign: 'Center' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { headerText: "Sales", textAlign: "Center", template: this.salesColumnTemplate, width: "90" }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: "Price", headerText: "Price", width: "80", textAlign: "Right", format: "C2" }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: "Status", headerText: "Status", width: "120", textAlign: "Center", template: this.statusColumnTemplate })),
                    React.createElement(ej2_react_grids_1.Inject, { services: [ej2_react_grids_1.Sort, ej2_react_grids_1.Filter, ej2_react_grids_1.DetailRow] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates a product catalog built using the Syncfusion\u00AE React Data Grid with column templates and a detail template. Each row displays product information through customized templates, including product details, sales trends, pricing, and stock status.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Syncfusion\u00AE React Data Grid demonstrates the use of detail and column templates to display product inventory. Custom templates are applied to columns such as \"Product\", \"Sales\", and \"Status\"."),
                React.createElement("p", null, "Rows can be expanded to display a detail section using the Syncfusion\u00AE Card layout. This section presents product information including detailed descriptions, specifications, and pricing details."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Injecting Module:")),
                React.createElement("p", null,
                    "Features of the Grid component are segregated into individual feature-wise modules. To use the detail row feature, inject the ",
                    React.createElement("code", null, "DetailRow"),
                    " module into the ",
                    React.createElement("code", null, "services"),
                    " collection."),
                React.createElement("p", null,
                    "More information on the detail template can be found in this",
                    React.createElement("a", { target: "_blank", "aria-label": "API link for documentation", href: "https://ej2.syncfusion.com/react/documentation/grid/row/detail-template/" }, " documentation section"),
                    "."),
                React.createElement("p", null,
                    "Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-data-grid" }, " React Data Grid component"),
                    " page."))));
    };
    return ProductCatalog;
}(sample_base_1.SampleBase));
exports.ProductCatalog = ProductCatalog;
