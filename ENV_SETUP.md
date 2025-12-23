# Environment Variables Setup

This project requires the following environment variables to be set in a `.env.local` file in the root directory.

## Required Variables

### 1. SUPABASE_DATABASE_URL

Your Supabase database connection string. To get it:

1. Go to your Supabase project dashboard
2. Navigate to **Settings** > **Database**
3. Scroll down to **Connection string**
4. Select **Connection pooling** mode
5. Copy the connection string (it should look like):
   ```
   postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```

**Example:**

```
SUPABASE_DATABASE_URL=postgresql://postgres.abcdefghijklmnop:your-password@aws-0-us-east-1.pooler.supabase.com:6543/postgres
```

### 2. SESSION_SECRET

A secret key used for JWT encryption. Generate a secure random string:

**On Windows (PowerShell):**

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**On Mac/Linux:**

```bash
openssl rand -base64 32
```

**Example:**

```
SESSION_SECRET=your-generated-secret-key-here
```

## Setup Steps

1. Create a `.env.local` file in the root directory of your project
2. Add both variables:
   ```
   SUPABASE_DATABASE_URL=your-connection-string-here
   SESSION_SECRET=your-secret-key-here
   ```
3. Restart your development server (`npm run dev` or `yarn dev`)

## Important Notes

- Never commit `.env.local` to version control (it's already in `.gitignore`)
- The `.env.local` file should be in the root directory, same level as `package.json`
- Make sure there are no spaces around the `=` sign
- Don't use quotes around the values unless they're part of the actual value
