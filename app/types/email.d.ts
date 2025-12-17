export type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export interface EmailData {
  name: string;
  contact: string;
  message: string;
  hcaptcha_token: string;
}

export interface SendEmailResponse {
  success: boolean;
  message: string;
}