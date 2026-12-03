"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.samplesList = void 0;
var config_1 = require("../grid/config");
var config_2 = require("../pivot-table/config");
var config_3 = require("../treegrid/config");
var config_4 = require("../ai-grid/config");
var config_5 = require("../ai-tree-grid/config");
var config_6 = require("../ai-pivot-table/config");
exports.samplesList = [
    {
        'name': 'Data Grid', 'category': 'Smart AI Solutions', 'type': 'update', 'order': '01', 'path': 'ai-grid', 'samples': config_4.AIGridSampleOrder
    },
    {
        'name': 'Pivot Table', 'category': 'Smart AI Solutions', 'type': 'update', 'order': '01', 'path': 'ai-pivot-table', 'samples': config_6.AIPivotTableSampleOrder
    },
    {
        'name': 'Tree Grid', 'category': 'Smart AI Solutions', 'order': '01', 'path': 'ai-tree-grid', 'samples': config_5.AITreeGridSampleOrder
    },
    {
        'name': 'Data Grid', 'type': 'update', 'category': 'Grids', 'order': '03', 'path': 'grid', 'samples': config_1.GridSampleOrder
    },
    {
        'name': 'Pivot Table', 'category': 'Grids', 'type': 'update', 'order': '03', 'path': 'pivot-table', 'samples': config_2.PivotViewSampleOrder
    },
    {
        'name': 'Tree Grid', 'type': 'update', 'category': 'Grids', 'order': '03', 'path': 'treegrid', 'samples': config_3.TreeGridSampleOrder, 'ftName': 'treegrid'
    }
];
