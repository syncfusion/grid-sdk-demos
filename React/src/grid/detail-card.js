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
exports.ProductCard = void 0;
var React = require("react");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_inputs_1 = require("@syncfusion/ej2-inputs");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./detail-card.css");
var ProductCard = /** @class */ (function (_super) {
    __extends(ProductCard, _super);
    function ProductCard() {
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
        _this.ratingColumnTemplate = function (props) {
            var filledStars = Math.round(props.Rating);
            return (React.createElement("div", null,
                React.createElement(ej2_react_inputs_1.RatingComponent, { value: filledStars, cssClass: "custom-rating", readOnly: true }),
                React.createElement("div", { className: "reviews-text" },
                    "(",
                    props.Reviews,
                    " reviews)")));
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
                                        React.createElement("strong", null, String(value))));
                                }))),
                            React.createElement("div", { className: "e-card" },
                                React.createElement("div", { className: "e-card-header" },
                                    React.createElement("div", { className: "e-card-header-caption" },
                                        React.createElement("div", { className: "e-card-title" }, "Pricing Details"))),
                                React.createElement("div", { className: "e-card-content" },
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Current Price"),
                                        React.createElement("strong", { className: "current-price" },
                                            "$",
                                            props.Price.toLocaleString())),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Original Price"),
                                        React.createElement("strong", { className: "original-price" },
                                            "$",
                                            props.OriginalPrice.toLocaleString())),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Discount"),
                                        React.createElement("strong", { className: "discount-price" },
                                            discount,
                                            "%")),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Cost Price"),
                                        React.createElement("strong", { className: "cost-price" },
                                            "$",
                                            props.CostPrice.toLocaleString())),
                                    React.createElement("div", { className: "info-row" },
                                        React.createElement("span", null, "Profit Margin"),
                                        React.createElement("strong", { className: "profit-price" }, props.ProfitMargin)))))))));
        };
        return _this;
    }
    ProductCard.prototype.render = function () {
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement(ej2_react_grids_1.GridComponent, { dataSource: data_1.productDetail, height: "400px", allowSorting: true, allowFiltering: true, filterSettings: this.filterSettings, detailTemplate: this.detailTemplate },
                    React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: "ProductID", headerText: "ID", width: "60", type: "number", isPrimaryKey: true, textAlign: "Right", filterBarTemplate: this.templateOptionsNumericTextBox }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'ProductName', headerText: 'Product', width: "230", defaultValue: 'MacBook Pro 14', template: this.productColumnTemplate, textAlign: 'Center' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: 'Category', headerText: 'Category', width: "110", textAlign: 'Center' }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { headerText: "Sales", textAlign: "Center", template: this.salesColumnTemplate, width: "100" }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: "Price", headerText: "Price", width: "100", textAlign: "Right", format: "C2" }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: "Rating", headerText: "Rating", width: "120", textAlign: "Center", template: this.ratingColumnTemplate }),
                        React.createElement(ej2_react_grids_1.ColumnDirective, { field: "Status", headerText: "Status", width: "120", textAlign: "Center", template: this.statusColumnTemplate })),
                    React.createElement(ej2_react_grids_1.Inject, { services: [ej2_react_grids_1.Sort, ej2_react_grids_1.Filter, ej2_react_grids_1.DetailRow] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "Product dashboard with expandable detail rows. Click the expand icon to view detailed information in card layout.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "This sample showcases the Grid's ",
                    React.createElement("strong", null, "Detail Row Template"),
                    " feature, which allows displaying additional information in an expandable row below each grid record. When you click the expand icon, three Syncfusion Card components are revealed:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Product Description Card:"),
                        " Shows detailed product information and key highlights"),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Technical Specifications Card:"),
                        " Displays product specifications in a key-value format"),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Pricing Details Card:"),
                        " Shows pricing information including current price, original price, discount, cost, and profit margin")),
                React.createElement("p", null,
                    "The detail template uses Syncfusion's native Card structure (",
                    React.createElement("code", null, "e-card"),
                    ", ",
                    React.createElement("code", null, "e-card-header"),
                    ", ",
                    React.createElement("code", null, "e-card-content"),
                    ") which automatically adapts to the current theme, providing consistent styling in both light and dark modes."),
                React.createElement("p", { style: { fontWeight: 500 } }, "Injecting Module:"),
                React.createElement("p", null,
                    "To use detail row feature, inject the DetailRow module: ",
                    React.createElement("code", null, "Grid.Inject(DetailRow)"),
                    "."),
                React.createElement("p", null,
                    "More information: ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/grid/row/detail-template/" }, "Detail Template Documentation")))));
    };
    return ProductCard;
}(sample_base_1.SampleBase));
exports.ProductCard = ProductCard;
