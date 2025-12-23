# Database Setup Instructions

## Create the Users Table in Supabase

The `users` table needs to be created in your Supabase database. Follow these steps:

### Option 1: Using Supabase SQL Editor (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the contents of `supabase-migration.sql`
5. Click **Run** (or press `Ctrl+Enter` / `Cmd+Enter`)

### Option 2: Using Supabase CLI

If you have Supabase CLI installed:

```bash
supabase db push
```

### Required Table Structure

The `users` table should have the following columns:

- `id` - SERIAL PRIMARY KEY (auto-incrementing integer)
- `name` - VARCHAR(255) NOT NULL
- `email` - VARCHAR(255) NOT NULL UNIQUE
- `password` - VARCHAR(255) NOT NULL (stores bcrypt hashed passwords)
- `role` - VARCHAR(50) NOT NULL DEFAULT 'user'
- `created_at` - TIMESTAMP WITH TIME ZONE (auto-set on creation)
- `updated_at` - TIMESTAMP WITH TIME ZONE (auto-updated on modification)

### Verify Table Creation

After running the migration, verify the table was created:

1. Go to **Table Editor** in Supabase dashboard
2. You should see the `users` table listed
3. Click on it to verify all columns are present

### Troubleshooting

If you get an error that the table already exists:

- The table might have a different structure
- You can drop and recreate it (⚠️ **WARNING**: This will delete all data):
  ```sql
  DROP TABLE IF EXISTS users CASCADE;
  ```
  Then run the migration SQL again.

### Next Steps

After creating the table:

1. Restart your Next.js development server
2. Try signing up a new user
3. The signup should now work correctly
