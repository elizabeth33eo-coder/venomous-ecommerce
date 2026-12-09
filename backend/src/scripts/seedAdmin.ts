import { env } from "../config/env";
import { Email } from "../modules/auth/domain/Email";
import { MongoUserRepository } from "../modules/auth/infrastructure/persistence/MongoUserRepository";
import { BcryptPasswordHasher } from "../modules/auth/infrastructure/security/BcryptPasswordHasher";
import { MongoConnection } from "../shared/infrastructure/mongo/MongoConnection";

async function seedAdmin() {
  if (!env.ADMIN_EMAIL || !env.ADMIN_PASSWORD) {
    throw new Error("Define ADMIN_EMAIL y ADMIN_PASSWORD en el .env");
  }

  const connection = new MongoConnection(env.MONGODB_URI);
  await connection.connect();

  const users = new MongoUserRepository();
  const email = Email.create(env.ADMIN_EMAIL);

  if (await users.findByEmail(email)) {
    console.log("El admin ya existe");
  } else {
    await users.create({
      email,
      passwordHash: await new BcryptPasswordHasher().hash(env.ADMIN_PASSWORD),
      firstName: "Admin",
      lastName: "Sistema",
      role: "admin",
    });
    console.log("Admin creado");
  }

  await connection.disconnect();
}

seedAdmin().catch((error) => {
  console.error(error);
  process.exit(1);
});
