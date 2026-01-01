export interface UserAttributes {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserCreationAttributes extends Omit<UserAttributes, 'id'> {}

export interface RegisterData {
  firstName: string;
  lastName: string;
  mobileNumber: string;
  email: string;
  password: string;
}

export interface UserData {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface LoginData {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  email: string;
}

export interface PassportUser extends UserAttributes {}