export interface MachineData {
    MachineID: string;
    Temperature: number;
    Pressure: number;
    Voltage: number;
    MotorSpeed: number;
    ProductionRate: number;
    AnomalyDescription?: string;
}
export declare let machineDataList: MachineData[];
export interface MonthlyData {
    Month: string;
    Sales: number;
    MarketingSpend: number;
    NewCustomers: number;
    ReturningCustomers: number;
    WebsiteTraffic: number;
    ConversionRate: number;
    TrendColumn?: string;
}
export declare let OverallData: MonthlyData[];
export interface predictive {
    StudentID: number;
    StudentName: string;
    FirstYearGPA: number;
    SecondYearGPA: number;
    ThirdYearGPA: number;
    FinalYearGPA?: number;
    TotalGPA?: number;
    TotalGrade?: string;
}
export declare let predictiveData: predictive[];
export interface MedicalRecord {
    RecordID: number;
    PatientID: number;
    Symptoms: string;
    Diagnosis: string;
    DoctorDetails: string;
}
export declare let MedicalRecords: MedicalRecord[];
