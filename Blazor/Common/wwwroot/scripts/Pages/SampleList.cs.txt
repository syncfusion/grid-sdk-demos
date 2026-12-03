namespace BlazorDemos
{
    internal partial class SampleConfig
    {
        internal SampleConfig()
        {
#if SERVER
#endif
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "DataGrid",
                Category = "Data Management",
                Type = SampleType.Updated,
                Directory = "Grid",
                Samples = DataGrid,
                ControllerName = "DataGrid",
                DemoPath = "datagrid/overview"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Pivot Table",
                Category = "Data Management",
                Directory = "PivotView/PivotTable",
                Samples = PivotTable,
                ControllerName = "PivotTable",
                DemoPath = "pivot-table/overview"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Tree Grid",
                Category = "Data Management",
                Directory = "TreeGrid/TreeGrid",
                Samples = TreeGrid,
                ControllerName = "TreeGrid",
                DemoPath = "tree-grid/overview"
            });
#if SERVER
#endif
        }
    }
}

