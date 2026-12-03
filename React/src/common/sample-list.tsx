import * as React from 'react';
 
import { GridSampleOrder } from '../grid/config';
import { PivotViewSampleOrder } from '../pivot-table/config';
import { TreeGridSampleOrder } from '../treegrid/config';
import { AIGridSampleOrder } from '../ai-grid/config';
import { AITreeGridSampleOrder } from '../ai-tree-grid/config';
import { AIPivotTableSampleOrder } from '../ai-pivot-table/config';


export let samplesList: any = [
    {
        'name': 'Data Grid', 'category': 'Smart AI Solutions', 'type':'update', 'order': '01', 'path': 'ai-grid', 'samples': AIGridSampleOrder
    },
    {
        'name': 'Pivot Table', 'category': 'Smart AI Solutions', 'type':'update', 'order': '01', 'path': 'ai-pivot-table', 'samples': AIPivotTableSampleOrder
    },
    {
        'name': 'Tree Grid', 'category': 'Smart AI Solutions', 'order': '01', 'path': 'ai-tree-grid', 'samples': AITreeGridSampleOrder
    },
    {
        'name': 'Data Grid', 'type':'update', 'category': 'Grids', 'order': '03', 'path': 'grid', 'samples': GridSampleOrder
    },
    {
        'name': 'Pivot Table', 'category': 'Grids', 'type': 'update', 'order': '03', 'path': 'pivot-table', 'samples': PivotViewSampleOrder
    },
    {
        'name': 'Tree Grid', 'type':'update', 'category': 'Grids', 'order': '03', 'path': 'treegrid', 'samples': TreeGridSampleOrder, 'ftName' :'treegrid'
    }
];
