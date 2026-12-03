import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { GridComponent, ColumnsDirective, ColumnDirective, Sort, Inject, Page, Aggregate, Group, AggregateColumnsDirective, AggregateColumnDirective, AggregateDirective, AggregatesDirective, FilterSettingsModel, Filter} from '@syncfusion/ej2-react-grids';
import { energyData } from '../data';
import { SampleBase } from './sample-base';


export class AggregateGroup extends SampleBase<{}, {}> {  
  public filterSettings: FilterSettingsModel = {type: 'Excel'};
  public groupSettings: Object = {showDropArea:false, columns:['ConsumptionCategory'], showGroupedColumn:true};
  public groupFooterSum(props):any{
    return(<span>Total Energy Produced: {props.Sum} KWh</span>)
  }
  public footerSum(props):any{
    return(<span>Total Energy Produced: {props.Sum} KWh</span>)
  }
  public footerAverage(props):any{
    return(<span>Average Energy Produced: {props.Average} KWh</span>)
  }
  public groupcFootertMaxMin(props):any{
    return(<div className="e-grid-group-caption-temp"><span className="e-minimum">Min: {props.Min}</span><span>||</span> <span className="e-maximum"> Max : {props.Max}</span></div>)
  }
  public energyHeaderTemplate(props): any{
    return(<div><span className="energy e-icons e-icon"></span>
    <span> Energy (KWh)</span></div>)
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
        <GridComponent id="group-aggregate-grid" dataSource={energyData} gridLines='Vertical' enableHover={false} allowSorting={true} allowMultiSorting={true} height={300} allowGrouping={true} groupSettings={this.groupSettings} allowFiltering={true} filterSettings={this.filterSettings}>
            <ColumnsDirective>             
            <ColumnDirective field='ID' visible={false} isPrimaryKey={true}></ColumnDirective>
              <ColumnDirective field='Month' headerText='Month' format='yMd' width='120' type='date'></ColumnDirective>
              <ColumnDirective field='ConsumptionCategory' headerText='Category' width='130' textAlign='Left' ></ColumnDirective>
              <ColumnDirective  headerTemplate={this.energyHeaderTemplate} width='130' textAlign='Center' columns={[{ field: 'EnergyConsumed', headerText: 'Consumed', width: 150, textAlign: 'Right'},
            { field: 'EnergyProduced', headerText: 'Produced', width: 300, textAlign: 'Right'}]}></ColumnDirective>
              <ColumnDirective field='WeatherCondition' headerText='Weather' width='120'></ColumnDirective>
              <ColumnDirective field='EnergyPrice' headerText='Price ($)' width='130' format='C2'></ColumnDirective>
            </ColumnsDirective>
            <AggregatesDirective>
                <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' type='Sum' format='N2' footerTemplate={this.footerSum}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                  </AggregateDirective>
                  <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' type='Average' format='N2' footerTemplate={this.footerAverage}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                  </AggregateDirective>            
                  <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' type='Max' format='N2' groupCaptionTemplate={this.groupcFootertMaxMin}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                </AggregateDirective>
                <AggregateDirective>
                  <AggregateColumnsDirective>
                    <AggregateColumnDirective field='EnergyProduced' type='Sum' format='N2' groupFooterTemplate={this.groupFooterSum}> </AggregateColumnDirective>
                  </AggregateColumnsDirective>
                </AggregateDirective>
            </AggregatesDirective>
            <Inject services={[Page,Aggregate, Group, Sort, Filter]} />
          </GridComponent>   
      </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AggregateGroup />);