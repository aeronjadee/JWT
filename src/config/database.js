/**
 * Sequelize Database Configuration
 * --------------------------------
 * This file defines database settings for different environments
 * (development, test, and production). It pulls credentials from
 * environment variables defined in `.env`.
 *
 * Sequelize will use these settings when running:
 * - Migrations (db:migrate)
 * - Seeders (db:seed)
 * - Connecting at runtime
 */

require('dotenv').config();

module.exports = {
  /**
   * Development Environment
   * -----------------------
   * - Uses credentials from `.env` file
   * - SQL queries are logged in the console for debugging
   */
  development: {
    username: process.env.DB_USER,     // Database username
    password: process.env.DB_PASS,     // Database password
    database: process.env.DB_NAME,     // Database name
    host: process.env.DB_HOST,         // Database host (usually localhost)
    port: process.env.DB_PORT,         // Database port (default Postgres = 5432)
    dialect: "postgres",               // Database type
    logging: console.log               // Logs SQL queries to console
  },

  /**
   * Test Environment
   * ----------------
   * - Similar to development, but:
   *   * Database name gets "_test" suffix
   *   * SQL logging is disabled for cleaner test output
   */
  test: {
    username: process.env.DB_USER,      
    password: process.env.DB_PASS,      
    database: process.env.DB_NAME + "_test", // Separate DB for testing
    host: process.env.DB_HOST,          
    port: process.env.DB_PORT,          
    dialect: "postgres",                
    logging: false                      // No logs during tests
  },

  /**
   * Production Environment
   * ----------------------
   * - Uses environment variables for live deployment
   * - SQL logging disabled for performance and security
   * - SSL enforced for secure connections (important for cloud DBs like Heroku, AWS RDS)
   */
  production: {
    username: process.env.DB_USER,     
    password: process.env.DB_PASS,     
    database: process.env.DB_NAME,     
    host: process.env.DB_HOST,         
    port: process.env.DB_PORT,         
    dialect: "postgres",               
    logging: false,                     // Never log SQL in production
    dialectOptions: {
      ssl: {
        require: true,                  // Force SSL connection
        rejectUnauthorized: false       // Allow self-signed certs (common in cloud DBs)
      }
    }
  }
};
