const API_MESSAGES_EN: Record<string, string> = {
  "O cadastro ainda não está configurado neste ambiente.":
    "Sign-up is not set up in this environment yet.",
  "Este e-mail já tem conta. Use a opção Entrar.":
    "This email already has an account. Use the Sign in option.",
  "Informe um e-mail válido e uma senha com pelo menos 10 caracteres.":
    "Enter a valid email and a password with at least 10 characters.",
  "Não foi possível criar a conta agora.": "Could not create the account right now.",
  "O login ainda não está configurado neste ambiente.":
    "Sign-in is not set up in this environment yet.",
  "E-mail ou senha em formato inválido.": "Email or password in an invalid format.",
  "E-mail ou senha incorretos.": "Incorrect email or password.",
  "Não foi possível entrar agora.": "Could not sign in right now.",
  "Corpo inválido.": "Invalid body.",
  "Muitas tentativas. Tente daqui a pouco.": "Too many attempts. Try again in a little while.",
  "Origem não permitida.": "Origin not allowed.",
  "A assinatura por e-mail ainda não está configurada. Escreva para kodaros01@gmail.com.":
    "Email subscription is not set up yet. Write to kodaros01@gmail.com.",
  "Informe um e-mail válido.": "Enter a valid email.",
  "Endereço registrado na lista de aviso. A edição sai no site aos sábados.":
    "Address registered on the alert list. The edition comes out on the site on Saturdays.",
  "Não foi possível registrar agora.": "Could not register right now.",
  "A conta ainda não está configurada neste ambiente.":
    "The account is not set up in this environment yet.",
  "Entre na sua conta para baixar.": "Sign in to your account to download.",
  "Skill inválida.": "Invalid skill.",
  "Sua conta ainda não tem acesso a esta skill.":
    "Your account does not have access to this skill yet.",
  "O checkout da Hotmart ainda não está configurado para esta skill.":
    "Hotmart checkout is not set up for this skill yet.",
  "Informe um e-mail válido para liberar o acesso.":
    "Enter a valid email to unlock access.",
  "Dados do cartão inválidos. Confira número, validade e código.":
    "Invalid card details. Check number, expiration, and security code.",
  "Pagamento confirmado. Seu pacote está pronto para download.":
    "Payment confirmed. Your package is ready for download.",
};

export function apiMessage(
  message: string | undefined | null,
  lang: "pt" | "en",
): string | undefined {
  if (message === undefined || message === null) return undefined;
  if (lang === "en") return API_MESSAGES_EN[message] ?? message;
  return message;
}
