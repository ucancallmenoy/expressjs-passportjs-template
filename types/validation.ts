export interface ValidationError {
  msg: string;
  param: string;
  value: any;
  location: string;
}