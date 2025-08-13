import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const survey = await prisma.survey.create({
    data: {
      title: "Waterlily Demo Survey",
      description: "A short demo survey for the take-home.",
      questions: {
        create: [
          {
            title: "Full name",
            description: "Your preferred full name.",
            type: "text",
            required: true,
            order: 1
          },
          {
            title: "Age",
            description: "Your age in years",
            type: "number",
            required: true,
            order: 2
          },
          {
            title: "Gender",
            description: "Select your gender",
            type: "radio",
            options: JSON.stringify(["Male", "Female", "Prefer not to say", "Other"]),
            required: false,
            order: 3
          },
          {
            title: "Health Conditions",
            description: "Select any that apply",
            type: "checkbox",
            options: JSON.stringify(["Diabetes","Hypertension","None"]),
            required: false,
            order: 4
          },
          {
            title: "Do you have financial support?",
            description: "Choose one",
            type: "select",
            options: JSON.stringify(["Yes","No","Prefer not to say"]),
            required: false,
            order: 5
          }
        ]
      }
    }
  });

  console.log("Created survey", survey.id);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });