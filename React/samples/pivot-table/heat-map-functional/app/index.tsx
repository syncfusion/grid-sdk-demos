import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { PivotViewComponent, IDataOptions, IDataSet } from '@syncfusion/ej2-react-pivotview';
import { updateSampleSection } from './sample-base';
import { enableRipple } from '@syncfusion/ej2-base';
import * as dataSource from './pivot-data/productData.json';

enableRipple(true)
/**
 * PivotView HeatMap Sample.
 */
let colourScheme: string[] = ['range1', 'range2', 'range3', 'range4', 'range5', 'range6', 'range7', 'range8', 'range9',
   'range10', 'range11', 'range12', 'range13', 'range14'];
let minValue: number = 0;
let maxValue: number = 0;

let data: IDataSet[] = (dataSource as any).data;
let dataSourceSettings: IDataOptions = {
   enableSorting: false,
   columns: [{ name: 'ProductType' }, { name: 'Product' }],
   valueSortSettings: { headerDelimiter: ' - ' },
   values: [{ name: 'SoldAmount', caption: 'Sold Amount' }],
   dataSource: data,
   rows: [{ name: 'Year' }],
   formatSettings: [{ name: 'SoldAmount', format: 'C0' }],
   groupSettings: [{
      name: 'Year',
      type: 'Number',
      rangeInterval: 2
   }],
   expandAll: true,
   filters: [],
   showColumnSubTotals: false
};

function HeatMap() {

   React.useEffect(() => {
      updateSampleSection();
   }, []);

   function cellTemplate(args: any): any {
      if (args != null && args.cellInfo) {
         if (args.cellInfo.axis === 'value') {
            if (args.cellInfo.axis === 'value' && !args.cellInfo.isGrandSum) {
               args.targetCell.classList.add(cellColour(args.cellInfo.value));
            }
            args.targetCell.querySelector('.e-cellvalue').innerText = '$' + (args.cellInfo.value / 1000).toFixed(1) + 'K';
         }
      }
   }

   function aggregateCellInfo(args: any): any {
      if (args.rowCellType !== "grandTotal" && args.columnCellType !== "grandTotal") {
         minValue = (minValue < args.value && minValue !== 0) ? minValue : args.value;
         maxValue = maxValue > args.value ? maxValue : args.value;
      }
   }

   function cellColour(value: any): string {
      let percentage: number = (maxValue - minValue) / colourScheme.length;
      let colourIndex: number = Math.round((value - minValue) / percentage);
      return colourScheme[colourIndex];
   }

   function enginePopulated(): any {
      minValue = minValue - 1000;
      maxValue = maxValue + 1000;
   }

   return (
      <div className='control-pane'>
         <div className='control-section'>
            <PivotViewComponent id='PivotView-Heatmap' dataSourceSettings={dataSourceSettings} width={'100%'} height={'500'} gridSettings={{ rowHeight: 35, columnWidth: 120 }}
               cellTemplate={cellTemplate.bind(this)} enginePopulated={enginePopulated.bind(this)} aggregateCellInfo={aggregateCellInfo.bind(this)}>
            </PivotViewComponent>
         </div>
      </div>
   );
}

export default HeatMap;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<HeatMap />);