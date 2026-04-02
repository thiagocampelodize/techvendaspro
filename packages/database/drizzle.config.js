import { defineConfig } from 'drizzle-kit';
export default defineConfig({
    dialect: 'postgresql',
    schema: './src/schema/*.ts',
    out: './drizzle',
    dbCredentials: {
        url: process.env.DATABASE_URL ?? 'postgresql://dev:devpass@localhost:5432/tech_vendas_pro'
    }
});
//# sourceMappingURL=drizzle.config.js.map