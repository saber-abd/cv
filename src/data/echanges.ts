import type { Lang } from '../lib/path';

// Échanges montrés par Echange.astro : une commande du client, la réponse du serveur, ce que l'étape veut dire.
// Les réponses viennent de la session réelle du projet (terminaux/messagerie-python.ts).
export interface Etape {
  client?: string;
  serveur: string;
  sens: Record<Lang, string>;
}
export const ECHANGES: Record<string, Etape[]> = {
  smtp: [
    { serveur: '220 Service Ready', sens: { fr: 'La connexion est ouverte, le serveur se présente.', en: 'The connection is open, the server introduces itself.', it: 'La connessione è aperta, il server si presenta.' } },
    { client: 'HELO localhost', serveur: '250 Ok', sens: { fr: 'Le client se présente à son tour.', en: 'The client introduces itself in turn.', it: 'Il client si presenta a sua volta.' } },
    { client: 'MAIL FROM:<saber@exemple.fr>', serveur: '250 Sender OK', sens: { fr: 'Qui écrit.', en: 'Who is writing.', it: 'Chi scrive.' } },
    { client: 'RCPT TO:<recruteur@exemple.fr>', serveur: '250 Recipient OK', sens: { fr: 'À qui. Le serveur vérifie l’adresse.', en: 'To whom. The server checks the address.', it: 'A chi. Il server verifica l’indirizzo.' } },
    { client: 'DATA', serveur: '354 Envoyez votre mail.', sens: { fr: 'Le serveur attend le texte du message.', en: 'The server waits for the message text.', it: 'Il server aspetta il testo del messaggio.' } },
    { client: 'Bonjour […] .', serveur: '250 OK', sens: { fr: 'Une ligne avec un point seul termine le message, rangé dans la boîte.', en: 'A line with a single dot ends the message, stored in the mailbox.', it: 'Una riga con un solo punto chiude il messaggio, salvato nella casella.' } },
    { client: 'QUIT', serveur: '221 Fermeture connexion', sens: { fr: 'On se quitte proprement.', en: 'Both sides close cleanly.', it: 'Ci si saluta correttamente.' } },
  ],
};
