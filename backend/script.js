import { db } from "./src/prisma/db.ts";

async function main(){
    const created = await db.orm.public.User.create({
        email: "test@example.com",
        name: "test"
    });
    console.log(`Created: ${created.name}, ${created.email}`);

    const users = await db.orm.public.User.all();
    console.log(`All users: ${users}`);

    await db.close();
}
main().catch((error)=>{
    console.error(error);
    process.exit(1);
})