import { useState, useCallback } from 'react';
import { EmailData, FormStatus, SendEmailResponse } from "@/app/types/email";

const API_ENDPOINT = `${import.meta.env.VITE_API_URL}/mail/send`;

export const useEmail = () => {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const sendEmail = useCallback(async (
    formContent: Omit<EmailData, 'to'>,
  ): Promise<SendEmailResponse> => {
    
    const fullData: EmailData = {
      name: formContent.name,
      contact: formContent.contact,
      message: formContent.message,
      hcaptcha_token: formContent.hcaptcha_token,
    };

    setStatus('sending');
    setError(null);
    
    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fullData),
      });

      if (!response.ok) {
        let errorMessage = `Erro HTTP: ${response.status} ${response.statusText}`;
        try {
          const errorBody = await response.json();
          errorMessage = errorBody.message || errorMessage;
        } catch (e) { }
        
        throw new Error(errorMessage);
      }

      const data: SendEmailResponse = await response.json();

      if (data.success) {
        setStatus('success');
      } else {
        throw new Error(data.message || 'Falha no envio do email (Resposta da API).');
      }
      
      return data;

    } catch (err) {
      const errorMessage = (err instanceof Error) ? err.message : 'Erro desconhecido ao enviar email.';
      
      setError(errorMessage);
      setStatus('error');
      
      return { success: false, message: errorMessage };
    }
  }, []);

  return {
    status,
    error,
    sendEmail,
    resetStatus: useCallback(() => setStatus('idle'), []),
  };
};

export type { FormStatus };