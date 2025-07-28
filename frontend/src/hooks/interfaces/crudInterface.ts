export interface AllDataValues {
  data: any;
  error: any;
  loading: boolean;
  refreshData: any;
  setLoading: any;
  setError: any;
}

export interface AllDataByForeignIdValues {
  data: any;
  loading: boolean;
  error: any;
  refreshData: (id: number) => Promise<any>;
  setLoading: any;
  setError: any;
}

export interface DataByIdValues {
  data: any;
  loading: boolean;
  error: any;
  getDataById: (id: number) => Promise<any>;
  setLoading: any;
  setError: any;
}

export interface UpdateDataByIdValues {
  loading: boolean;
  error: any;
  updateData: (id: number, payload: any) => Promise<void>;
}

export interface DeleteDataByIdValues {
  loading: boolean;
  error: any;
  deleteData: (id: number) => Promise<void>;
}

export interface CreateDataValues {
  loading: boolean;
  error: {
    message: string;
    status: boolean;
  };
  createData: (payload: any) => Promise<void>;
}
