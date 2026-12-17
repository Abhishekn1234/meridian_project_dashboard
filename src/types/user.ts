export interface User {
  id: string
  name: string
  email: string
  role: string
}

export interface Credentials {
  email: string
  password: string
}

export interface SignUpPayload extends Credentials {
  name: string
}
