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
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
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
