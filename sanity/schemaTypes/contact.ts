import { defineType, defineField } from "sanity";

export default defineType({
  name: "contactSection",
  title: "Contact Section",
  type: "document",

  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow Text",
      type: "string",
      initialValue: "Get in touch",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "heading",
      title: "Main Heading",
      type: "text",
      rows: 3,
      initialValue: "Let's Create Something Extraordinary Together.",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      initialValue:
        "Currently accepting selected client commissions, full-stack consultant inquiries, and visual design creative collaborations worldwide.",
    }),

    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),

    defineField({
      name: "phone",
      title: "Contact Number",
      type: "string",
    }),

    defineField({
      name: "formHeading",
      title: "Form Heading",
      type: "string",
      initialValue: "Drop Vijay a line",
    }),

    defineField({
      name: "formLabels",
      title: "Form Labels",
      type: "object",
      fields: [
        defineField({
          name: "name",
          title: "Full Name Label",
          type: "string",
          initialValue: "Your Full Name",
        }),
        defineField({
          name: "email",
          title: "Email Label",
          type: "string",
          initialValue: "Your Email Address",
        }),
        defineField({
          name: "phone",
          title: "Phone Label",
          type: "string",
          initialValue: "Contact Number",
        }),
        defineField({
          name: "company",
          title: "Company Label",
          type: "string",
          initialValue: "Company / Organization",
        }),
        defineField({
          name: "service",
          title: "Service Label",
          type: "string",
          initialValue: "Service of Interest",
        }),
        defineField({
          name: "message",
          title: "Project Details Label",
          type: "string",
          initialValue: "Project Details",
        }),
      ],
    }),

    defineField({
      name: "placeholders",
      title: "Input Placeholders",
      type: "object",
      fields: [
        defineField({
          name: "name",
          title: "Name Placeholder",
          type: "string",
          initialValue: "Jane Doe",
        }),
        defineField({
          name: "email",
          title: "Email Placeholder",
          type: "string",
          initialValue: "name@example.com",
        }),
        defineField({
          name: "phone",
          title: "Phone Placeholder",
          type: "string",
          initialValue: "+91 00000 00000",
        }),
        defineField({
          name: "company",
          title: "Company Placeholder",
          type: "string",
          initialValue: "Your Company",
        }),
        defineField({
          name: "message",
          title: "Project Details Placeholder",
          type: "string",
          initialValue:
            "Tell me about your project, goals, pages or features, and your preferred timeline.",
        }),
      ],
    }),

    defineField({
      name: "serviceOptions",
      title: "Available Services",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Web Design",
        "Frontend Development",
        "Full-stack Development",
        "UI/UX Design",
        "Website Redesign",
        "Other",
      ],
      validation: (Rule) => Rule.min(1),
    }),

    defineField({
      name: "submitLabel",
      title: "Submit Button Text",
      type: "string",
      initialValue: "Submit Inquiry",
    }),

    defineField({
      name: "socialLinks",
      title: "Social Media Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Platform Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "url",
            },
          },
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: "heading",
      subtitle: "email",
    },
    prepare({ title, subtitle }) {
      return {
        title: "Contact Section",
        subtitle: subtitle || title,
      };
    },
  },
});
