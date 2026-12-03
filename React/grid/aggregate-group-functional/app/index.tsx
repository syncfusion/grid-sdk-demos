import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Sort, Inject, Page, Aggregate, Group, AggregateColumnsDirective, AggregateColumnDirective, AggregateDirective, AggregatesDirective, FilterSettingsModel, Filter } from '@syncfusion/ej2-react-grids';
import { energyData } from '../data';
import { updateSampleSection } from './sample-base';


function AggregateGroup() {
  React.useEffect(() => {
    updateSampleSection();
  }, [])
  const filterSettings: FilterSettingsModel = {type: 'Excel'};
  const groupSettings: Object = { showDropArea: false, columns: ['ConsumptionCategory'], showGroupedColumn:true };
  function groupFooterSum(props):any{
    return(<span>Total Energy Produced: {props.Sum} KWh</span>)
  }
  function footerSum(props):any{
    return(<span>Total Energy Produced: {props.Sum} KWh</span>)
  }
  function footerAverage(props):any{
    return(<span>Average Energy Produced: {props.Average} KWh</span>)
  }
  function groupcFootertMaxMin(props):any{
    return(<div className="e-grid-group-caption-temp"><span className="e-minimum">Min: {props.Min}</span><span>||</span> <span className="e-maximum"> Max : {props.Max}</span></div>)
  }
  function energyHeaderTemplate(props): any{
    return(<div><span className="energy e-icons e-icon"></span>
    <span> Energy (KWh)</span></div>)
  }
  return (
    <div className='control-pane'>
      <div className='control-section'>
      <GridComponent id="group-aggregate-grid" dataSource={energyData} allowSorting={true} gridLines='Vertical' enableHover={false} allowMultiSorting={true} height={300} allowGrouping={true} groupSettings={groupSettings} allowFiltering={true} filterSettings={filterSettings}>
            <ColumnsDirective>             
            <ColumnDirective field='ID' visible={false} isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='Month' headerText='Month' format='yMd' width='120' clipMode='EllipsisWithTooltip' type='date'></ColumnDirective>
              <ColumnDirective field='ConsumptionCategory' headerText='Category' width='130' textAlign='Left' ></ColumnDirective>
              <ColumnDirective  headerTemplate={energyHeaderTemplate} textAlign='Center' columns={[{ field: 'EnergyConsumed', headerText: 'Consumed', width: 150, textAlign: 'Right', clipMode:'EllipsisWithTooltip'},
            { field: 'EnergyProduced', headerText: 'Produced', width: 300, textAlign: 'Right'}]}></ColumnDirective>
              <ColumnDirective field='WeatherCondition' headerText='Weather' clipMode='EllipsisWithTooltip' width='120'></ColumnDirective>
              <ColumnDirective field='EnergyPrice' headerText='Price ($)' clipMode='EllipsisWithTooltip' textAlign='Right' width='130' format='C2'></ColumnDirective>
            </ColumnsDirective>
            <AggregatesDirective>
                <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' format='N2' type='Sum' footerTemplate={footerSum}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                  </AggregateDirective>
                  <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' format='N2' type='Average' footerTemplate={footerAverage}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                  </AggregateDirective>          
                  <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' format='N2' type={["Min","Max"]} groupCaptionTemplate={groupcFootertMaxMin}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                </AggregateDirective>
                <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' format='N2' type='Sum' groupFooterTemplate={groupFooterSum}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                </AggregateDirective>
            </AggregatesDirective>
            <Inject services={[Page,Aggregate, Group, Sort, Filter]} />
          </GridComponent>
      </div>
    </div>
  )
}
export default AggregateGroup;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AggregateGroup />);