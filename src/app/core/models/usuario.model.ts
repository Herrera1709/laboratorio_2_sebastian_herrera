export interface Usuario {
  id?: number;
  username: string;
  rol?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  rol: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
}
