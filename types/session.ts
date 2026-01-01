export interface SessionAttributes {
  sid: string;
  expires: Date;
  data: string;
  createdAt?: Date;
  updatedAt?: Date;
}