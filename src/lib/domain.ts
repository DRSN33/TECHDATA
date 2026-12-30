export const SOURCE_STATUS=["internal-authored","OEM-link-only","licensed-display","public-open-license","pending-review","blocked"] as const;
export type SourceStatus=(typeof SOURCE_STATUS)[number];
export type ProcedureRisk="standard"|"safety-critical"|"high-voltage"|"fuel-system"|"srs";
export interface VehicleRecord{id:string;make:string;model:string;generation?:string;engineCode:string;fuel?:string;displacementCc?:number;powerKw?:number;yearFrom?:number;yearTo?:number;}
export interface ProcedureRecord{id:string;title:string;category:string;vehicleIds:string[];sourceId:string;steps:string[];tools:string[];oemTimeMinutes?:number;risk:ProcedureRisk;verification:"verified"|"unverified"|"needs-review";}
export interface SourceRecord{id:string;name:string;url?:string;status:SourceStatus;rightsReviewedAt?:string;mayDisplay:boolean;mayCopy:boolean;mayRedistribute:boolean;}
export function isAiUsableSource(source:SourceRecord):boolean{return source.status==="internal-authored"||source.status==="licensed-display"||source.status==="public-open-license";}
export function canShowAttachment(source:SourceRecord):boolean{return source.mayDisplay&&isAiUsableSource(source);}
