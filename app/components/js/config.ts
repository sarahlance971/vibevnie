export const COMPANYNAME = "vibeVenue";
export const baseUrl = `${process.env.NEXT_PUBLIC_SERVER_URL}messages/`;

export const newUserUrl = `${baseUrl}new-user/`;
export const DB_NAME = "vibevenue_conversations";
export const sendMessageUrl = `${baseUrl}send/`;
export interface Provider {
  name: string;
  image: string;
  value: string;
  link?: string;
}
export const EMAIL_PROVIDERS: Provider[] = [
  {
    name: "Gmail",
    image: "/providers/gmail.webp",
    value: "gmail.com",
    link: "/venue/id/link",
  },
  {
    name: "Outlook",
    image: "/providers/outlook.png",
    value: "outlook.com",
  },
  {
    name: "Yahoo Mail",
    image: "/providers/yahoo.png",
    value: "yahoo.com",
  },
  {
    name: "iCloud Mail",
    image: "/providers/icloud.jpg",
    value: "icloud.com",
  },
  {
    name: "Proton Mail",
    image: "/providers/protonmail.png",
    value: "proton.me",
  },
  {
    name: "Zoho Mail",
    image: "/providers/zoho.png",
    value: "zoho.com",
  },
  {
    name: "AOL Mail",
    image: "/providers/aol.jpg",
    value: "aol.com",
  },

  {
    name: "Yandex Mail",
    image: "/providers/yandex.png",
    value: "yandex.com ",
  },
  {
    name: "Mail.com",
    image: "/providers/mail.png",
    value: "mail.com",
  },
  {
    name: "Other Mail",
    image: "/providers/email.png",
    value: "others",
  },
];
