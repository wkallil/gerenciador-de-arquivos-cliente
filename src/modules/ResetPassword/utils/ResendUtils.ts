import { Resend } from 'resend';

class SendResetPasswordEmail {
  resend = new Resend(process.env.RESEND_API_KEY);

  public async sendEmail(email: string, code: number) {
    await this.resend.emails.send({
      from: 'Sistema de reset de senha <onboarding@resend.dev>',
      to: email,
      subject: 'Código para redefinir sua senha',
      html: `
    <h1>Redefinição de senha</h1>
    <p>Seu código é:</p>
    <h2>${code}</h2>
  `,
    });
  }
}

export const sendResetPasswordEmail = new SendResetPasswordEmail();
