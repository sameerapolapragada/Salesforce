export type ConfirmationPayload = {
  kind: "subscription_confirmation";
  to: string;
  firstName: string;
  token: string;
};

export type WelcomePayload = {
  kind: "subscriber_welcome";
  to: string;
  firstName: string;
  unsubscribeToken: string;
};

export type InquiryNotificationPayload = {
  kind: "consulting_inquiry_notification";
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
};

export type InquiryAcknowledgmentPayload = {
  kind: "consulting_inquiry_acknowledgment";
  to: string;
  name: string;
  service: string;
};

export type EmailPayload =
  | ConfirmationPayload
  | WelcomePayload
  | InquiryNotificationPayload
  | InquiryAcknowledgmentPayload;

export function serializePayload(payload: EmailPayload) {
  return JSON.stringify(payload);
}
