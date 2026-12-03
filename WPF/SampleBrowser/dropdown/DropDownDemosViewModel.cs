
using syncfusion.demoscommon.wpf;
using System;
using System.Collections.Generic;
using System.Windows.Media;
using System.Windows.Media.Imaging;

namespace syncfusion.dropdowndemos.wpf
{
    /// <summary>
    /// Class represents the dropdown demo viewmodel
    /// </summary>
    public class DropDownDemosViewModel : DemoBrowserViewModel
    {
        /// <summary>
        /// Maintains the list of products.
        /// </summary>
        /// <returns>Returns the list of products demos.</returns>
        public override List<ProductDemo> GetDemosDetails()
        {
            var productdemos = new List<ProductDemo>(); 
            productdemos.Add(new MultiColumnDropDownProductDemos());
            return productdemos;
        }
    }

    /// <summary>
    /// Class represents the product demos
    /// </summary>
    public class MultiColumnDropDownProductDemos : ProductDemo
    {
        public MultiColumnDropDownProductDemos()
        {
            this.Product = "MultiColumn Dropdown"; 
            this.ProductCategory = "GRIDS";
            this.ListViewImagePathData = new System.Windows.Shapes.Path()
            {
                Data = Geometry.Parse("M13.5 6H2.5C1.12 6 0 4.88 0 3.5C0 2.12 1.12 1 2.5 1H13.5C14.88 1 16 2.12 16 3.5C16 4.88 14.88 6 13.5 6ZM2.5 2C1.67 2 1 2.67 1 3.5C1 4.33 1.67 5 2.5 5H13.5C14.33 5 15 4.33 15 3.5C15 2.67 14.33 2 13.5 2H2.5ZM8.5 4H3.5C3.22 4 3 3.78 3 3.5C3 3.22 3.22 3 3.5 3H8.5C8.78 3 9 3.22 9 3.5C9 3.78 8.78 4 8.5 4ZM12.16 4.10001L13.32 3H11L12.16 4.10001ZM2 9H1.5C1.22386 9 1 9.22386 1 9.5V13.5C1 13.7761 1.22386 14 1.5 14H2V9ZM5 9V14H7V9H5ZM9 9V14H11V9H9ZM14.5 14H14V9H14.5C14.7761 9 15 9.22386 15 9.5V13.5C15 13.7761 14.7761 14 14.5 14ZM1.5 8C0.671573 8 0 8.67157 0 9.5V13.5C0 14.3284 0.671573 15 1.5 15H14.5C15.3284 15 16 14.3284 16 13.5V9.5C16 8.67157 15.3284 8 14.5 8H1.5Z"),
                Width = 16,
                Height = 16,
            };
            this.ControlDescription = "The MultiColumnDropDown control provides a rich lookup selection experience by embedding the SfDataGrid control to display multiple columns in a dropdown.";
            this.GalleryViewImageSource = new BitmapImage(new Uri(@"/syncfusion.demoscommon.wpf;component/Assets/GalleryViewImages/MultiColumn Dropdown.png", UriKind.RelativeOrAbsolute));
            this.Demos = new List<DemoInfo>();

            List<Documentation> multiColumnDropDownDocumentation = new List<Documentation>();
            multiColumnDropDownDocumentation.Add(new Documentation { Content = "MultiColumn DropDown - API Reference", Uri = new Uri("https://help.syncfusion.com/cr/wpf/Syncfusion.UI.Xaml.Grid.SfMultiColumnDropDownControl.html") });
            multiColumnDropDownDocumentation.Add(new Documentation { Content = "MultiColumn DropDown - Getting Started Documentation", Uri = new Uri("https://help.syncfusion.com/wpf/multi-column-dropdown/getting-started") });
            this.Demos.Add(new DemoInfo() { SampleName = "MultiColumn Dropdown", Description = "This sample showcases the features in SfMultiColumnDropDownControl. SfMultiColumnDropDownControl is a selection control with drop down SfDataGrid that can be shown or hidden by clicking the arrow control. It provides textbox to the user. Based on the user input, it shows the possible suggestion to the users. The SfMultiColumnDropDownControl provides features like AllowAutoComplete, AllowIncrementalFiltering, AllowCaseSensitiveFiltering, AllowImmediatePopup and ReadOnly.", GroupName = "MULTICOLUMN DROPDOWN", DemoViewType = typeof(MultiColumnDropDownDemo), ThemeMode = ThemeMode.Inherit, Documentations = multiColumnDropDownDocumentation });

        }
    }
}