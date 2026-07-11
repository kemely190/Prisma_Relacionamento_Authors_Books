import prisma from "../database.js";

async function main() {
  const author = await prisma.authors.create({
    data: {
      name: "Machado de Assis",
      email: "machado@email.com",

      books: {
        create: [
          {
            title: "Dom Casmurro",
            description: "Romance clássico da literatura brasileira",
          },
        ],
      },
    },

    include: {
      books: true,
    },
  });

  console.log(author);
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });