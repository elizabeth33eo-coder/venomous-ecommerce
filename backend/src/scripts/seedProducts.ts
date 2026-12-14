import { env } from "../config/env";
import { CreateCategory } from "../modules/catalog/application/CreateCategory";
import { CreateProduct } from "../modules/catalog/application/CreateProduct";
import { CategoryModel } from "../modules/catalog/infrastructure/persistence/CategoryModel";
import { MongoCategoryRepository } from "../modules/catalog/infrastructure/persistence/MongoCategoryRepository";
import { MongoProductRepository } from "../modules/catalog/infrastructure/persistence/MongoProductRepository";
import { ProductModel } from "../modules/catalog/infrastructure/persistence/ProductModel";
import { slugify } from "../shared/domain/slugify";
import { MongoConnection } from "../shared/infrastructure/mongo/MongoConnection";

interface SeedProduct {
  name: string;
  description: string;
  price: number; // en pesos; el script lo pasa a centavos
  category: string;
  stock: number;
  imageUrl: string;
}

const PRODUCTS: SeedProduct[] = [
  {
    name: "Faja Corset de Cuerina con Hebillas",
    description:
      "Corset de cuerina reforzada con ballenas, cierre delantero con hebillas metálicas.",
    price: 25000,
    category: "Corsets",
    stock: 12,
    imageUrl:  "/images/corset-hebillas.jpg",
  },
  {
    name: "Choker O ring simple",
    description:
      "Gargantilla de cuerina negra con argolla en el centro y hebilla regulable.",
    price: 10000,
    category: "Chokers",
    stock: 30,
    imageUrl: "/images/choker-oring-01.jpg",
  },
  {
    name: "Arnés de Pecho Pentagrama",
    description:
      "Arnés ajustable con tiras de cuerina de 2 cm de ancho y herrajes plateados.",
    price: 28000,
    category: "Arneses",
    stock: 8,
    imageUrl: "/images/arnes-pentagrama-01.webp",
  },
  {
    name: "Muñequera con cuatro argollas",
    description:
      "Muñequera ancha de cuerina con cuádruple ajuste de hebillas y cuatro argollas metálicas.",
    price: 9800,
    category: "Muñequeras",
    stock: 20,
    imageUrl: "/images/muñequera-cuadruple-01.webp",
  },
  {
    name: "Muñequera acordonada",
    description: "Muñequera ancha de cuerina con ajuste de cordones.",
    price: 9800,
    category: "Muñequeras",
    stock: 20,
    imageUrl: "/images/muñequera-cordones.png",
  },
  {
    name: "Arnés de pecho simple",
    description:
      "Arnés de pecho simple, de cuerina doble reforzada con costuras.",
    price: 28000,
    category: "Arneses",
    stock: 10,
    imageUrl: "/images/arnes-simple.jpg",
  },
  {
    name: "Choker Corazón",
    description:
      "Choker de cuerina simple con argolla de corazón en el centro, cierre con hebilla regulable.",
    price: 9800,
    category: "Chokers",
    stock: 10,
    imageUrl: "/images/choker-corazon.jpg",
  },
  {
    name: "Faja corset acordonada",
    description:
      "Faja corset de cuerina acordonada, con elástico de 10 cm de ancho, incluye ballenas.",
    price: 18000,
    category: "Corsets",
    stock: 8,
    imageUrl: "/images/faja-cordones-01.jpg",
  },
  {
    name: "Cinto de cuerina con argollas y cadenas",
    description:
      "Cinto de cuerina doble reforzada, con argollas y cadenas colgantes, regulable con hebilla.",
    price: 15000,
    category: "Cintos",
    stock: 20,
    imageUrl: "/images/cinto-cadenas.jpg",
  },
  {
    name: "Cinto de tachas",
    description: "Cinto de cuerina reforzada con tachas cuadradas, regulable.",
    price: 14000,
    category: "Cintos",
    stock: 10,
    imageUrl: "/images/cinto-tachas-01.jpg",
  },
  {
    name: "Arnés cadenas",
    description: "Arnés de pecho, de cuerina con cadenas colgantes.",
    price: 16000,
    category: "Arneses",
    stock: 20,
    imageUrl: "/images/arnes-cadenas.webp",
  },
  {
    name: "Arnés liguero",
    description:
      "Arnés de piernas, de cuerina reforzada, regulable en cintura y muslos.",
    price: 20000,
    category: "Arneses",
    stock: 5,
    imageUrl: "/images/arnes-piernas.jpg",
  },
];

async function seedProducts() {
  const connection = new MongoConnection(env.MONGODB_URI);
  await connection.connect();

  // Con --reset se borran TODOS los productos y categorías antes de cargar
  if (process.argv.includes("--reset")) {
    await ProductModel.deleteMany({});
    await CategoryModel.deleteMany({});
    console.log("Productos y categorías anteriores eliminados");
  }

  const categories = new MongoCategoryRepository();
  const products = new MongoProductRepository();
  const createCategory = new CreateCategory(categories);
  const createProduct = new CreateProduct(products, categories);

  const categoryIds = new Map<string, string>();

  for (const item of PRODUCTS) {
    const categorySlug = slugify(item.category);

    // si la categoría ya existe se reutiliza; si no, se crea
    if (!categoryIds.has(categorySlug)) {
      const existing = (await categories.findAll()).find(
        (c) => c.slug === categorySlug,
      );
      const id = existing
        ? existing.id
        : (await createCategory.execute({ name: item.category })).id;
      categoryIds.set(categorySlug, id);
      console.log(
        `${existing ? "Categoría existente" : "Categoría creada"}: ${item.category}`,
      );
    }

    const existingProduct = await products.findBySlug(slugify(item.name));
    if (existingProduct) {
      if (process.argv.includes("--update-images")) {
        await ProductModel.updateOne(
          { _id: existingProduct.id },
          { $set: { images: [item.imageUrl] } },
        );
        console.log(`  Imágenes actualizadas: ${item.name}`);
      }
      console.log(`  Ya existe: ${item.name}`);
      continue;
    }

    await createProduct.execute({
      name: item.name,
      description: item.description,
      priceInCents: item.price * 100,
      stock: item.stock,
      categoryId: categoryIds.get(categorySlug)!,
      images: [item.imageUrl],
    });
    console.log(`  Creado: ${item.name}`);
  }

  await connection.disconnect();
}

seedProducts().catch((error) => {
  console.error(error);
  process.exit(1);
});
