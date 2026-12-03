import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Inject, Filter, Sort, Edit, Toolbar, InfiniteScroll, ColumnChooser } from '@syncfusion/ej2-react-grids';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { createSalesDataSource, salesDataSource } from './data';
import { SampleBase } from '../common/sample-base';
export class ResponsiveLayout extends SampleBase {
    desktopToolbar = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'];
    mobileToolbar = ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Search', 'ColumnChooser'];
    desktopEditSettings = { allowEditing: true, allowAdding: true, allowDeleting: true };
    mobileEditSettings = { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Dialog' };
    renderingMode = 'Vertical';
    productIdRules = { required: true, number: true };
    productNameRules = { required: true, number: true };
    priceRules = { required: true, number: true };
    filterOptions = { type: 'CheckBox', enableInfiniteScrolling: true };
    onChange(e) {
        this.setState({
            isMobileLayout: e.checked
        });
    }
    componentDidMount() {
        createSalesDataSource();
        this.setState({
            salesData: [...salesDataSource]
        });
    }
    load() {
        const mobileContent = document.getElementsByClassName('e-mobile-content')[0];
        if (mobileContent) {
            this.adaptiveDlgTarget = mobileContent;
        }
    }
    render() {
        return (<div className='control-pane'>        
        <div className='control-section'>
          <div id="responsive-layout-container" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <label htmlFor="responsive-layout-checkbox"> Switch To Mobile View </label>
            <CheckBoxComponent id="responsive-layout-checkbox" change={this.onChange.bind(this)} aria-label="Responsive Mobile Layout"/>
          </div>
          <div>
            {!this.state.isMobileLayout && (<GridComponent id="desktopgrid" dataSource={this.state.salesData} height="600" allowFiltering={true} allowSorting={true} showColumnChooser={true} enableInfiniteScrolling={true} filterSettings={this.filterOptions} toolbar={this.desktopToolbar} pageSettings={{ pageSize: 50 }} editSettings={this.desktopEditSettings}>
                <ColumnsDirective>
                  <ColumnDirective field='ProductId' headerText='Product ID' isPrimaryKey={true} validationRules={this.productIdRules} width='130' textAlign='Right'></ColumnDirective>
                  <ColumnDirective field='ProductName' headerText='Product Name' validationRules={this.productNameRules} width='200'></ColumnDirective>
                  <ColumnDirective field='GrossAmount' headerText='Gross Amount' width='180' format='C2' textAlign='Right'></ColumnDirective>
                  <ColumnDirective field='NetAmount' headerText='Net Amount' width='180' format='C2' textAlign='Right'></ColumnDirective>
                  <ColumnDirective field='ProfitMargin' headerText='Profit (%)' width='180' textAlign='Right'></ColumnDirective>
                  <ColumnDirective field='AchievementPercent' headerText='Achievement (%)' width='190' textAlign='Right'></ColumnDirective>
                  <ColumnDirective field='SalesQty' headerText='Sales Quantity' width='150' textAlign='Right'></ColumnDirective>
                  <ColumnDirective field='UnitPrice' headerText='Price' width='120' validationRules={this.priceRules} format='C2' textAlign='Right'></ColumnDirective>
                  <ColumnDirective field='Month' headerText='Month' editType="dropdownedit" width='120'></ColumnDirective>
                  <ColumnDirective field='Category' headerText='Category' width='130'></ColumnDirective>
                  <ColumnDirective field='SubCategory' headerText='Sub Category' width='150' visible={false}></ColumnDirective>
                  <ColumnDirective field='Brand' headerText='Brand' width='120'></ColumnDirective>
                  <ColumnDirective field='City' headerText='City' width='130'></ColumnDirective>
                  <ColumnDirective field='State' headerText='State' width='120'></ColumnDirective>
                  <ColumnDirective field='Country' headerText='Country' editType="dropdownedit" width='160'></ColumnDirective>
                  <ColumnDirective field='Region' headerText='Region' width='120'></ColumnDirective>
                </ColumnsDirective>
                <Inject services={[Filter, Sort, Edit, Toolbar, InfiniteScroll, ColumnChooser]}/>
            </GridComponent>)}
            {this.state.isMobileLayout && (<div>
                <style>
                {SAMPLE_CSS}
                </style>         
                <div className="e-adaptive-demo e-bigger">
                  <div className="e-mobile-layout">
                    <div className="e-mobile-content">
                      <GridComponent id="mobilegrid" dataSource={this.state.salesData} height="460" enableAdaptiveUI={true} rowRenderingMode={this.renderingMode} allowFiltering={true} allowSorting={true} showColumnChooser={true} enableInfiniteScrolling={true} filterSettings={this.filterOptions} toolbar={this.mobileToolbar} editSettings={this.mobileEditSettings} pageSettings={{ pageSize: 50 }} load={this.load.bind(this)}>
                        <ColumnsDirective>                          
                          <ColumnDirective field='ProductId' headerText='Product ID' isPrimaryKey={true} validationRules={this.productIdRules} width='130'></ColumnDirective>
                          <ColumnDirective field='ProductName' headerText='Product Name' validationRules={this.productNameRules} width='200'></ColumnDirective>
                          <ColumnDirective field='GrossAmount' headerText='Gross Amount' width='180' visible={false} format='C2'></ColumnDirective>
                          <ColumnDirective field='NetAmount' headerText='Net Amount' width='180' visible={false} format='C2'></ColumnDirective>
                          <ColumnDirective field='ProfitMargin' headerText='Profit (%)' width='180' visible={false}></ColumnDirective>
                          <ColumnDirective field='AchievementPercent' headerText='Achievement (%)' visible={false} width='190'></ColumnDirective>
                          <ColumnDirective field='SalesQty' headerText='Sales Quantity' width='150' visible={false}></ColumnDirective>
                          <ColumnDirective field='UnitPrice' headerText='Price' width='120' validationRules={this.priceRules} format='C2'></ColumnDirective>
                          <ColumnDirective field='Month' headerText='Month' editType="dropdownedit" visible={false} width='120'></ColumnDirective>
                          <ColumnDirective field='Category' headerText='Category' width='130'></ColumnDirective>
                          <ColumnDirective field='SubCategory' headerText='Sub Category' width='150' visible={false}></ColumnDirective>
                          <ColumnDirective field='Brand' headerText='Brand' width='120'></ColumnDirective>
                          <ColumnDirective field='City' headerText='City' visible={false} width='130'></ColumnDirective>
                          <ColumnDirective field='State' headerText='State' visible={false} width='120'></ColumnDirective>
                          <ColumnDirective field='Country' headerText='Country' editType="dropdownedit" visible={false} width='160'></ColumnDirective>
                          <ColumnDirective field='Region' headerText='Region' visible={false} width='120'></ColumnDirective>
                        </ColumnsDirective>
                        <Inject services={[Filter, Sort, Edit, Toolbar, InfiniteScroll, ColumnChooser]}/>
                      </GridComponent>
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
          <div id="action-description">
            <p>This sample demonstrates how to render the Grid in desktop and mobile views, with the desktop displaying more columns and the mobile showing priority columns.</p>
          </div>
          <div id='description'>
             <p>
              In this demo, the Grid initially renders in desktop view with all columns visible. Selecting <strong>Switch To Mobile View</strong> displays the Grid inside a simulated mobile device frame, showing only priority columns controlled by the <code>visible</code> property, with <code>enableAdaptiveUI</code> enabled and <code>rowRenderingMode</code> set to <code>Vertical</code>. Clearing the checkbox restores the standard desktop Grid layout.
            </p>
            <p>
              Both layouts support sorting, filtering, and infinite scrolling, editing, and column chooser, through the Grid toolbar.
            </p>
            <p>
              <strong>Injecting Module:</strong>
            </p>
            <p>
              Grid features are provided through individual modules. To enable filtering, sorting, editing, column chooser, and infinite scrolling, inject the <code>Filter</code>, <code>Sort</code>, <code>Edit</code>, <code>Toolbar</code>, <code>ColumnChooser</code>, and <code>InfiniteScroll</code>, modules into the component providers.
            </p>
            <p>Looking for the full React Data Grid component overview, features, pricing, and documentation? Visit our
            <a target="_blank" href="https://www.syncfusion.com/react-components/react-data-grid"> React Data Grid component</a> page.</p>
          </div>
        </div>
      </div>);
    }
}
