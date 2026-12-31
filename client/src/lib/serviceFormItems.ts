export type ServiceFormField = {
  name: string;
  label: string;
  type: "text" | "email" | "url";
  placeholder: string;
  autoComplete: string;
  required?: boolean;
};

export const serviceFormItems = {
  title: "Get a Custom Roadmap",
  description: "Tell us about your site and get a free audit in 24 hours.",
  submit: "Analyze My Website",
  success: "Thanks! We will send your audit soon.",
  note: "Privacy Guaranteed. 100% Free Consultation.",
  fields: [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      placeholder: "John Doe",
      autoComplete: "name",
      required: true,
    },
    {
      name: "workEmail",
      label: "Work Email",
      type: "email",
      placeholder: "john@company.com",
      autoComplete: "email",
      required: true,
    },
    {
      name: "website",
      label: "Website URL",
      type: "url",
      placeholder: "https://yoursite.com",
      autoComplete: "url",
    },
  ] satisfies ServiceFormField[],
};