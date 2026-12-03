import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  GridComponent,
  ColumnsDirective,
  ColumnDirective,
  Sort,
  Inject,
  FilterSettingsModel,
  Filter,
  DetailRow,
} from '@syncfusion/ej2-react-grids';
import { RatingComponent } from '@syncfusion/ej2-react-inputs';
import { NumericTextBox } from '@syncfusion/ej2-inputs';
import { productDetail } from '../data';
import { updateSampleSection } from './sample-base';


function ProductCard() {
  React.useEffect(() => {
    updateSampleSection();
  }, []);

  const filterSettings: FilterSettingsModel = { type: 'Excel' };

  // ============================================================================
  // FILTER TEMPLATE
  // ============================================================================
  let numElement: HTMLInputElement;
  const templateOptionsNumericTextBox: any = {
    create: () => {
      const container = document.createElement('div');
      const label = document.createElement('div');
      label.classList.add('e-cus-label');
      numElement = document.createElement('input') as HTMLInputElement;
      numElement.classList.add('e-fltrtemp-focus');
      container.append(label);
      container.append(numElement);
      return container;
    },
    write: () => {
      const numericTextBox = new NumericTextBox({ format: 'n' });
      numericTextBox.appendTo(numElement);
    },
  };

  // ============================================================================
  // COLUMN TEMPLATES
  // ============================================================================
  const productColumnTemplate = (props) => (
  <div className="product-cell">
    <img
      src={`https://ej2.syncfusion.com/react/demos/src/grid/images/products/${props.ProductName}.png`}
      alt={props.ProductName}
      className="product-image"
    />
    <div className="product-copy">
      <div className="product-name">{props.ProductName}</div>
      <div className="product-meta">
        <span className="product-description">{props.Description}</span>
        <span className="product-sku">SKU: {props.SKU}</span>
      </div>
    </div>
  </div>
);

const salesColumnTemplate = (props) => {
  const trend =
    ((props.SalesMonth3 - props.SalesMonth2) / Math.max(props.SalesMonth2, 1)) * 100;
  return (
    <div className="sales-cell">
      <div className="sales-number">{props.SalesMonth3}</div>
      <div className={`sales-growth ${trend >= 0 ? 'positive' : 'negative'}`}>
        {trend >= 0 ? '↑' : '↓'} {Math.abs(trend).toFixed(1)}%
      </div>
    </div>
  );
};

const ratingColumnTemplate = (props) => {
  const filledStars = Math.round(props.Rating);
  return (
    <div>
      <RatingComponent value={filledStars} cssClass="custom-rating" readOnly={true} />
      <div className="reviews-text">({props.Reviews} reviews)</div>
    </div>
  );
};

const statusColumnTemplate = (props) => (
  <div className="status-cell">
    <span
      className={`status-badge ${
        props.Status === 'In Stock' ? 'status-badge-success' : 'status-badge-error'
      }`}
    >
      {props.Status}
    </span>
    <div className="status-units">{props.Units} units</div>
  </div>
);

// ============================================================================
// HEADER TEMPLATE
// ============================================================================
const headerIcons = {
  ProductName: 'e-icons e-description',
  Category: 'e-icons e-folder',
  SalesMonth3: 'e-icons e-chart',
  Price: 'e-icons e-money',
};

  // ============================================================================
  // DETAIL (EXPAND ROW) TEMPLATE
  // ============================================================================
  const detailTemplate = (props: any) => {
    const discount = Math.round(
      ((props.OriginalPrice - props.Price) / props.OriginalPrice) * 100
    );

    return (
      <div className="detail-page">
        <div className="detail-top">

          <div className="product-detail-wrapper">
            <div className="detail-grid">
              {/* Product Description */}
              <div className="e-card">
                <div className="e-card-header">
                  <div className="e-card-header-caption">
                    <div className="e-card-title">Product Description</div>
                  </div>
                </div>
                <div className="e-card-content">
                  <div className="product-description-text">{props.ProductDescription}</div>
                  <h4 className="sub-title">Key Highlights</h4>
                  <ul className="highlight-list">
                    {(props.Highlights || []).map((item: any, index: number) => (
                      <li key={index}>
                        <span className="bullet"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="e-card">
                <div className="e-card-header">
                  <div className="e-card-header-caption">
                    <div className="e-card-title">Technical Specifications</div>
                  </div>
                </div>
                <div className="e-card-content">
                  {Object.entries(props.Specifications || {}).map(([key, value]: [string, any]) => (
                    <div className="info-row" key={key}>
                      <span>{key}</span>
                      <strong>{String(value)}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Details */}
              <div className="e-card">
                <div className="e-card-header">
                  <div className="e-card-header-caption">
                    <div className="e-card-title">Pricing Details</div>
                  </div>
                </div>
                <div className="e-card-content">
                  <div className="info-row">
                    <span>Current Price</span>
                    <strong className="current-price">
                      ${props.Price.toLocaleString()}
                    </strong>
                  </div>
                  <div className="info-row">
                    <span>Original Price</span>
                    <strong className="original-price">
                      ${props.OriginalPrice.toLocaleString()}
                    </strong>
                  </div>
                  <div className="info-row">
                    <span>Discount</span>
                    <strong className="discount-price">{discount}%</strong>
                  </div>
                  <div className="info-row">
                    <span>Cost Price</span>
                    <strong className="cost-price">
                      ${props.CostPrice.toLocaleString()}
                    </strong>
                  </div>
                  <div className="info-row">
                    <span>Profit Margin</span>
                    <strong className="profit-price">{props.ProfitMargin}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="control-pane">
      <div className="control-section">
        <GridComponent
          dataSource={productDetail}
          id="Detail-Grid"
          height="400px"
          allowSorting={true}
          allowFiltering={true}
          filterSettings={filterSettings}
          detailTemplate={detailTemplate}
        >
          <ColumnsDirective>
            <ColumnDirective field="ProductID" headerText="ID" width="60" type="number" isPrimaryKey={true} textAlign="Right" filterBarTemplate={templateOptionsNumericTextBox}/>
        <ColumnDirective field= 'ProductName'
                headerText= 'Product'
                width= "230"
                defaultValue= 'MacBook Pro 14'
                template= {productColumnTemplate}
                textAlign= 'Center'
                ></ColumnDirective>
        <ColumnDirective field= 'Category'
                headerText= 'Category'
                width= "110"
                textAlign= 'Center'
                ></ColumnDirective>
            <ColumnDirective headerText="Sales" textAlign="Center" template ={salesColumnTemplate} width="100" />
            <ColumnDirective field="Price" headerText="Price" width="100" textAlign="Right" format="C2"/>
            <ColumnDirective field="Rating" headerText="Rating" width="120" textAlign="Center" template={ratingColumnTemplate}/>
            <ColumnDirective field="Status" headerText="Status" width="120" textAlign="Center" template={statusColumnTemplate}/>
          </ColumnsDirective>
          <Inject services={[Sort, Filter, DetailRow]} />
        </GridComponent>
      </div>


    </div>
  );
}

export default ProductCard;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ProductCard />);