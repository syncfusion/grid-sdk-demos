import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { gridData } from './data';
import {
  GridComponent,
  FilterService,
  SortService,
  GridModule,
  FilterSettingsModel,
  InfiniteScrollService,
} from '@syncfusion/ej2-angular-grids';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { UploaderModule, UploaderComponent } from '@syncfusion/ej2-angular-inputs';
import * as XLSX from 'xlsx';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';

@Component({
    selector: 'ej-gridbindexcel',
    templateUrl: 'bind-excel-data.html',
    encapsulation: ViewEncapsulation.None,
    styleUrls: ['bind-excel-data.style.css'],
    providers: [ FilterService, SortService, InfiniteScrollService ],
    standalone: true,
    imports: [ GridModule,UploaderModule,DialogModule, ButtonModule, SBActionDescriptionComponent, SBDescriptionComponent ]
})
export class BindExcelDataComponent {
  public gridData: object[] = gridData;

  @ViewChild('grid')
  public gridObj?: GridComponent;

  @ViewChild('excelUploader')
  public excelUploader?: UploaderComponent;
  public filterOptions: FilterSettingsModel = { type: 'Excel' };
  public pageSettings: any = { pageSize: 50 };
  public isExcelDialogOpen: boolean = false;
  public excelFile: File | null = null;

  public asyncUploadSettings = {
    saveUrl: 'https://services.syncfusion.com/angular/production/api/FileUploader/Save',
    removeUrl: 'https://services.syncfusion.com/angular/production/api/FileUploader/Remove'
  };

   public onBeforeOpen = function(args: any): void {
      // setting maxHeight to the Dialog.
      args.maxHeight = '400px';
    }

  public handleExcelBind(): void {
    const grid = this.gridObj;
    if (!grid) return;

    if (this.excelFile === null) {
      this.gridData = gridData;
      grid.dataSource = gridData;
      this.closeExcelDialog();
      return;
    }

    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
      const result = e.target?.result;
      if (!result) return;
      const workbook = XLSX.read(result, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const xlRowObject : object = XLSX.utils.sheet_to_json(sheet);

      if (Array.isArray(xlRowObject) && xlRowObject.length > 0) {
        // Update the grid data source
        grid.changeDataSource(xlRowObject)
      } 
      this.closeExcelDialog();
    };

    reader.readAsArrayBuffer(this.excelFile);
  }

public openExcelDialog(): void {
  this.excelFile = null;
  this.isExcelDialogOpen = true;
  // Reset uploader
  if (this.excelUploader) {
    this.excelUploader.clearAll();
  }
}

private closeExcelDialog(): void {
  this.excelFile = null;
  this.isExcelDialogOpen = false;
  if (this.excelUploader) {
    this.excelUploader.clearAll();
  }
}

public handleExcelDialogCancel(): void {
  this.closeExcelDialog();
}

public onUploadSuccess(args: any): void {
  // Capture the uploaded file
  if (args.file && args.file.rawFile) {
    this.excelFile = args.file.rawFile;   
  }
}

public onUploadRemove(_args?: any): void {
  this.excelFile = null;
}
}