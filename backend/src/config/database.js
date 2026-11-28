import { db } from "../prisma/db.js";


export async function Connection(){
    try {
        await db.orm.public.User.where({email: "test@example.com"}).first();
        console.log("Established connection to database via Prisma");
    } catch (error) {
        console.error(`Database connection failed: ${error}`);
        process.exit(1);
    }   
}

const statementSql = Symbol('query-logger.sql');

export function createQueryLogger(){
    return{
        name: 'query-logger',
        familyId: 'sql',

        async beforeEncode(plan, ctx){
            ctx.state(statementSql).sql = plan.sql;
        },

        async activityEnded(activity, result, ctx){
            if(result.kind !== 'statement') return;
            const count = result.returns === 'rows' ? `${result.rowCount} rows` : 'write';
            console.log(ctx.state(statementSql).sql, `${count} in ${Math.round(result.latencyMs)} ms · ${result.outcome}`) 
        }
    }
}